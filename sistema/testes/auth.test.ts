import { after, before, describe, it } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const tempDir = mkdtempSync(path.join(os.tmpdir(), "consud-auth-"));
process.env.SQLITE_PATH = path.join(tempDir, "test.db");

import { closeDatabase, db } from "../lib/db";
import { checkOrigin, hashPassword, rateLimit, verifyPassword } from "../lib/auth";
import { runSeed } from "../scripts/seed";

describe("Autenticação, segurança e rate limiting", () => {
  before(async () => {
    await runSeed();
  });

  after(async () => {
    await closeDatabase();
    rmSync(tempDir, { recursive: true, force: true });
  });

  it("gera hash scrypt seguro e verifica senhas corretamente", () => {
    const hash = hashPassword("SenhaForte#2026");
    assert.ok(hash.includes(":"));
    assert.equal(verifyPassword("SenhaForte#2026", hash), true);
    assert.equal(verifyPassword("SenhaErrada", hash), false);
  });

  it("seed cria os 3 perfis RBAC sem duplicar na reexecução", async () => {
    await runSeed();
    const users = await db().prepare("SELECT email, role FROM users ORDER BY email").all();
    assert.equal(users.length, 3);
    assert.deepEqual(
      users.map((u) => u.role),
      ["admin", "editor", "revisor"],
    );
  });

  it("bloqueia origem divergente no checkOrigin", () => {
    const validReq = new Request("http://localhost:3000/api/auth/login", {
      headers: { host: "localhost:3000", origin: "http://localhost:3000" },
    });
    assert.doesNotThrow(() => checkOrigin(validReq));

    const evilReq = new Request("http://localhost:3000/api/auth/login", {
      headers: { host: "localhost:3000", origin: "https://atacante.exemplo" },
    });
    assert.throws(() => checkOrigin(evilReq), /não autorizada/i);
  });

  it("aplica rateLimit após exceder o limite configurado", async () => {
    const key = "teste-rate-limit-key";
    await rateLimit(key, 2, 60_000);
    await rateLimit(key, 2, 60_000);
    await assert.rejects(() => rateLimit(key, 2, 60_000), /Muitas solicitações/i);
  });
});
