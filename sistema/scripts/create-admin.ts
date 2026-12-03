import { randomUUID } from "node:crypto";
import { closeDatabase, db } from "../lib/db";
import { hashPassword } from "../lib/auth";
import { userCreateSchema } from "../lib/domain";

async function main() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME?.trim() || "Administrador CONSUD GOIÁS";

  if (!email || !password) {
    console.error("Defina ADMIN_EMAIL e ADMIN_PASSWORD para criar a conta administrativa.");
    process.exit(1);
  }

  const parsed = userCreateSchema.parse({
    name,
    email,
    password,
    role: "admin",
    active: true,
  });

  const existing = await db().prepare("SELECT id FROM users WHERE email = ?").get(parsed.email);
  if (existing) {
    console.log(`Usuário ${parsed.email} já existe.`);
    return;
  }

  await db()
    .prepare(
      "INSERT INTO users(id, name, email, password_hash, role, active, created_at) VALUES(?,?,?,?,?,1,?)",
    )
    .run(randomUUID(), parsed.name, parsed.email, hashPassword(parsed.password), "admin", new Date().toISOString());

  console.log(`Administrador ${parsed.email} criado com sucesso.`);
}

main()
  .then(() => closeDatabase())
  .catch(async (error) => {
    console.error(error);
    await closeDatabase();
    process.exit(1);
  });
