import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auditLog, checkOrigin, hashPassword, requireRole } from "@/lib/auth";
import { userCreateSchema } from "@/lib/domain";
import { listStaffUsers } from "@/lib/queries";
import { AppError, jsonError } from "@/lib/errors";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await requireRole(["admin"]);
    const items = await listStaffUsers();
    return NextResponse.json({ items });
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request: Request) {
  try {
    checkOrigin(request);
    const actor = await requireRole(["admin"]);
    const input = userCreateSchema.parse(await request.json());

    const existing = await db().prepare("SELECT id FROM users WHERE email = ?").get(input.email);
    if (existing) throw new AppError(409, "Já existe um usuário cadastrado com este e-mail.");

    const id = randomUUID();
    const now = new Date().toISOString();

    await db()
      .prepare(
        "INSERT INTO users(id, name, email, password_hash, role, active, created_at) VALUES(?,?,?,?,?,?,?)",
      )
      .run(id, input.name, input.email, hashPassword(input.password), input.role, input.active ? 1 : 0, now);

    await auditLog(actor.id, actor.name, "user.create", "user", id, {
      email: input.email,
      role: input.role,
    });

    return NextResponse.json({ id }, { status: 201 });
  } catch (error) {
    return jsonError(error);
  }
}
