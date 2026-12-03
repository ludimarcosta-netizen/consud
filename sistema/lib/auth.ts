import { createHash, randomBytes, randomUUID, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { db, transaction } from "./db";
import { AppError } from "./errors";

export const sessionCookie = "consud_session";

export type UserRole = "admin" | "revisor" | "editor";

export type StaffUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  active: number;
  createdAt: string;
};

export function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  return `${salt}:${scryptSync(password, salt, 64).toString("hex")}`;
}

export function verifyPassword(password: string, stored: string) {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const actual = scryptSync(password, salt, 64);
  const expected = Buffer.from(hash, "hex");
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

function mapUser(row: Record<string, unknown>): StaffUser {
  return {
    id: String(row.id),
    name: String(row.name),
    email: String(row.email),
    role: row.role as UserRole,
    active: Number(row.active),
    createdAt: String(row.created_at),
  };
}

export async function currentUser(): Promise<StaffUser | null> {
  const token = (await cookies()).get(sessionCookie)?.value;
  if (!token) return null;
  const row = await db()
    .prepare(
      "SELECT u.* FROM users u JOIN sessions s ON s.user_id = u.id WHERE s.token_hash = ? AND s.expires_at > ? AND u.active = 1",
    )
    .get(hashToken(token), Date.now());
  return row ? mapUser(row) : null;
}

export async function startStaffSession(user: StaffUser, action = "auth.login", details: object = {}) {
  const token = randomBytes(32).toString("hex");
  const expires = Date.now() + 8 * 60 * 60 * 1000;
  await transaction(async () => {
    await db().prepare("DELETE FROM sessions WHERE expires_at < ?").run(Date.now());
    await db()
      .prepare("INSERT INTO sessions(token_hash, user_id, expires_at) VALUES(?,?,?)")
      .run(hashToken(token), user.id, expires);
    await auditLog(user.id, user.name, action, "user", user.id, details);
  });
  (await cookies()).set(sessionCookie, token, {
    httpOnly: true,
    secure: process.env.APP_ORIGIN?.startsWith("https://") ?? false,
    sameSite: "strict",
    path: "/",
    expires: new Date(expires),
  });
}

export async function endStaffSession() {
  const jar = await cookies();
  const token = jar.get(sessionCookie)?.value;
  if (token) {
    await db().prepare("DELETE FROM sessions WHERE token_hash = ?").run(hashToken(token));
  }
  jar.delete(sessionCookie);
}

export async function requireUser(): Promise<StaffUser> {
  const user = await currentUser();
  if (!user) throw new AppError(401, "Autenticação necessária para continuar.");
  return user;
}

export async function requireRole(allowed: readonly UserRole[]): Promise<StaffUser> {
  const user = await requireUser();
  if (!allowed.includes(user.role)) {
    throw new AppError(403, "Seu perfil não possui permissão para esta ação.");
  }
  return user;
}

export function checkOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return;
  const configured = process.env.APP_ORIGIN?.trim();
  if (configured) {
    if (origin !== configured) {
      throw new AppError(403, "Origem da solicitação não autorizada.");
    }
    return;
  }
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (!host) {
    throw new AppError(403, "Cabeçalho Host ausente na solicitação.");
  }
  let parsed: URL;
  try {
    parsed = new URL(origin);
  } catch {
    throw new AppError(403, "Origem da solicitação inválida.");
  }
  if (parsed.host !== host) {
    throw new AppError(403, "Origem da solicitação não autorizada.");
  }
}

export function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "local";
  return request.headers.get("x-real-ip") || "local";
}

export async function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  await db().prepare("DELETE FROM rate_limits WHERE reset_at < ?").run(now);
  const hashed = hashToken(key);
  const existing = await db()
    .prepare("SELECT count, reset_at FROM rate_limits WHERE key = ?")
    .get(hashed);
  if (!existing) {
    await db()
      .prepare("INSERT INTO rate_limits(key, count, reset_at) VALUES(?,?,?)")
      .run(hashed, 1, now + windowMs);
    return;
  }
  const nextCount = Number(existing.count) + 1;
  await db().prepare("UPDATE rate_limits SET count = ? WHERE key = ?").run(nextCount, hashed);
  if (nextCount > limit) {
    throw new AppError(429, "Muitas solicitações em sequência. Aguarde instantes e tente novamente.");
  }
}

export async function auditLog(
  actorId: string,
  actorName: string,
  action: string,
  entityType: string,
  entityId: string,
  details: object = {},
) {
  await db()
    .prepare(
      "INSERT INTO audit_logs(id, actor_id, actor_name, action, entity_type, entity_id, details_json, created_at) VALUES(?,?,?,?,?,?,?,?)",
    )
    .run(
      randomUUID(),
      actorId,
      actorName,
      action,
      entityType,
      entityId,
      JSON.stringify(details),
      new Date().toISOString(),
    );
}
