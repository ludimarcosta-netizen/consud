import { DatabaseSync, type SQLInputValue } from "node:sqlite";
import { existsSync, mkdirSync, readFileSync, readdirSync } from "node:fs";
import { AsyncLocalStorage } from "node:async_hooks";
import path from "node:path";
import { Pool, type PoolClient } from "pg";
import { AppError } from "./errors";

export type DbRow = Record<string, unknown>;

let sqlite: DatabaseSync | undefined;
let sqlitePathCurrent: string | undefined;
let pool: Pool | undefined;
let ready: Promise<void> | undefined;
const context = new AsyncLocalStorage<PoolClient>();

function isPostgresEnabled() {
  const url = process.env.DATABASE_URL?.trim() || "";
  return url.startsWith("postgres://") || url.startsWith("postgresql://");
}

function resolveSqlitePath() {
  const envPath = process.env.SQLITE_PATH?.trim();
  if (envPath) return path.resolve(envPath);
  const parentDb = path.resolve(process.cwd(), "..", "database", "consud.db");
  if (existsSync(path.dirname(parentDb))) return parentDb;
  return path.resolve(process.cwd(), "database", "consud.db");
}

function normalizeSqliteValues(values: unknown[]): SQLInputValue[] {
  return values.map((value) => {
    if (value === undefined || value === null) return null;
    if (typeof value === "boolean") return value ? 1 : 0;
    if (
      typeof value === "string" ||
      typeof value === "number" ||
      typeof value === "bigint" ||
      value instanceof Uint8Array
    ) {
      return value;
    }
    return JSON.stringify(value);
  });
}

export function postgresSql(sql: string) {
  let index = 0;
  let quoted = false;
  let result = "";
  for (let i = 0; i < sql.length; i++) {
    const ch = sql[i];
    if (ch === "'") {
      if (quoted && sql[i + 1] === "'") {
        result += "''";
        i++;
        continue;
      }
      quoted = !quoted;
    }
    result += ch === "?" && !quoted ? `$${++index}` : ch;
  }
  return result;
}

function migrationFiles(driver: "sqlite" | "postgres") {
  const directory = path.join(process.cwd(), "migrations", driver);
  return readdirSync(directory)
    .filter((file) => /^\d+-.+\.sql$/.test(file))
    .sort()
    .map((file) => ({
      version: Number(file.split("-")[0]),
      sql: readFileSync(path.join(directory, file), "utf8"),
    }));
}

function ensureSqlite() {
  const filename = resolveSqlitePath();
  if (sqlite && sqlitePathCurrent === filename) return sqlite;
  if (sqlite) {
    sqlite.close();
    sqlite = undefined;
  }
  mkdirSync(path.dirname(filename), { recursive: true });
  sqlite = new DatabaseSync(filename);
  sqlitePathCurrent = filename;
  const requestedMode = (process.env.SQLITE_JOURNAL_MODE || "WAL").toUpperCase();
  const journalMode = ["WAL", "DELETE", "TRUNCATE", "MEMORY"].includes(requestedMode)
    ? requestedMode
    : "WAL";
  sqlite.exec(
    `PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000; PRAGMA journal_mode=${journalMode}; CREATE TABLE IF NOT EXISTS migrations(version INTEGER PRIMARY KEY)`,
  );
  for (const migration of migrationFiles("sqlite")) {
    const applied = sqlite
      .prepare("SELECT version FROM migrations WHERE version=?")
      .get(migration.version);
    if (applied) continue;
    sqlite.exec("BEGIN IMMEDIATE");
    try {
      sqlite.exec(migration.sql);
      sqlite.prepare("INSERT OR IGNORE INTO migrations VALUES(?)").run(migration.version);
      sqlite.exec("COMMIT");
    } catch (error) {
      sqlite.exec("ROLLBACK");
      throw error;
    }
  }
  return sqlite;
}

async function initializePostgres() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL do PostgreSQL não configurada.");
  pool ||= new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 10,
    idleTimeoutMillis: 10000,
    connectionTimeoutMillis: 5000,
    statement_timeout: 15000,
  });
  const client = await pool.connect();
  try {
    await client.query("SELECT pg_advisory_lock(820261202)");
    await client.query("CREATE TABLE IF NOT EXISTS migrations(version INTEGER PRIMARY KEY)");
    for (const migration of migrationFiles("postgres")) {
      const applied = await client.query("SELECT version FROM migrations WHERE version=$1", [
        migration.version,
      ]);
      if (applied.rowCount) continue;
      await client.query("BEGIN");
      try {
        await client.query(migration.sql);
        await client.query("INSERT INTO migrations VALUES($1) ON CONFLICT DO NOTHING", [
          migration.version,
        ]);
        await client.query("COMMIT");
      } catch (error) {
        await client.query("ROLLBACK");
        throw error;
      }
    }
  } finally {
    await client.query("SELECT pg_advisory_unlock(820261202)");
    client.release();
  }
}

async function initializedPostgres() {
  ready ||= initializePostgres().catch((error) => {
    ready = undefined;
    throw error;
  });
  await ready;
}

function databaseError(error: unknown): never {
  if (error && typeof error === "object" && "code" in error) {
    if (error.code === "40001" || error.code === "40P01") {
      throw new AppError(
        409,
        "Os dados mudaram durante a operação. Atualize a página e tente novamente.",
      );
    }
    if (error.code === "23505" || error.code === "ERR_SQLITE_ERROR") {
      const message = error instanceof Error ? error.message : "";
      if (error.code === "23505" || /UNIQUE constraint failed/i.test(message)) {
        throw new AppError(409, "Já existe um registro com estes dados.");
      }
    }
  }
  throw error;
}

export function db() {
  return {
    prepare(sql: string) {
      return {
        async all(...values: unknown[]): Promise<DbRow[]> {
          if (!isPostgresEnabled()) {
            try {
              return ensureSqlite()
                .prepare(sql)
                .all(...normalizeSqliteValues(values)) as DbRow[];
            } catch (error) {
              return databaseError(error);
            }
          }
          await initializedPostgres();
          try {
            const res = await (context.getStore() || pool!).query(postgresSql(sql), values);
            return res.rows as DbRow[];
          } catch (error) {
            return databaseError(error);
          }
        },
        async get(...values: unknown[]): Promise<DbRow | undefined> {
          if (!isPostgresEnabled()) {
            try {
              return ensureSqlite()
                .prepare(sql)
                .get(...normalizeSqliteValues(values)) as DbRow | undefined;
            } catch (error) {
              return databaseError(error);
            }
          }
          await initializedPostgres();
          try {
            const res = await (context.getStore() || pool!).query(postgresSql(sql), values);
            return (res.rows[0] as DbRow | undefined) ?? undefined;
          } catch (error) {
            return databaseError(error);
          }
        },
        async run(...values: unknown[]): Promise<{ changes: number }> {
          if (!isPostgresEnabled()) {
            try {
              const info = ensureSqlite()
                .prepare(sql)
                .run(...normalizeSqliteValues(values));
              return { changes: Number(info.changes) };
            } catch (error) {
              return databaseError(error);
            }
          }
          await initializedPostgres();
          try {
            const res = await (context.getStore() || pool!).query(postgresSql(sql), values);
            return { changes: res.rowCount || 0 };
          } catch (error) {
            return databaseError(error);
          }
        },
      };
    },
  };
}

export async function transaction<T>(work: () => T | Promise<T>): Promise<T> {
  if (!isPostgresEnabled()) {
    const conn = ensureSqlite();
    conn.exec("BEGIN IMMEDIATE");
    try {
      const result = await work();
      conn.exec("COMMIT");
      return result;
    } catch (error) {
      conn.exec("ROLLBACK");
      throw error;
    }
  }
  await initializedPostgres();
  const client = await pool!.connect();
  try {
    await client.query("BEGIN ISOLATION LEVEL SERIALIZABLE");
    const result = await context.run(client, work);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK");
    return databaseError(error);
  } finally {
    client.release();
  }
}

export function getDatabaseEngine() {
  return isPostgresEnabled() ? "postgresql" : "sqlite";
}

export async function closeDatabase() {
  sqlite?.close();
  sqlite = undefined;
  sqlitePathCurrent = undefined;
  await pool?.end();
  pool = undefined;
  ready = undefined;
}
