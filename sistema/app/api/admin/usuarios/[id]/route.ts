import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auditLog, checkOrigin, hashPassword, requireRole } from "@/lib/auth";
import { userUpdateSchema } from "@/lib/domain";
import { AppError, jsonError } from "@/lib/errors";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    checkOrigin(request);
    const actor = await requireRole(["admin"]);
    const { id } = await context.params;
    const existing = await db().prepare("SELECT * FROM users WHERE id = ?").get(id);
    if (!existing) throw new AppError(404, "Usuário não encontrado.");

    const input = userUpdateSchema.parse(await request.json());
    if (id === actor.id && input.active === false) {
      throw new AppError(400, "Você não pode desativar a sua própria conta em uso.");
    }

    const name = input.name ?? String(existing.name);
    const role = input.role ?? String(existing.role);
    const active = input.active !== undefined ? (input.active ? 1 : 0) : Number(existing.active);
    const passwordHash = input.password
      ? hashPassword(input.password)
      : String(existing.password_hash);

    await db()
      .prepare("UPDATE users SET name = ?, role = ?, active = ?, password_hash = ? WHERE id = ?")
      .run(name, role, active, passwordHash, id);

    await auditLog(actor.id, actor.name, "user.update", "user", id, {
      role,
      active,
      passwordChanged: Boolean(input.password),
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    return jsonError(error);
  }
}
