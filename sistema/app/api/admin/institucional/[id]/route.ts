import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auditLog, checkOrigin, requireRole } from "@/lib/auth";
import { institutionalInputSchema } from "@/lib/domain";
import { AppError, jsonError } from "@/lib/errors";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    checkOrigin(request);
    const user = await requireRole(["admin", "revisor"]);
    const { id } = await context.params;
    const existing = await db().prepare("SELECT id FROM institutional_items WHERE id = ?").get(id);
    if (!existing) throw new AppError(404, "Item institucional não encontrado.");

    const input = institutionalInputSchema.parse(await request.json());
    await db()
      .prepare(
        `UPDATE institutional_items
         SET section = ?, title = ?, subtitle = ?, content = ?, contact_name = ?, contact_role = ?, contact_email = ?, contact_phone = ?, address = ?, schedule = ?, sort_order = ?, active = ?, updated_at = ?
         WHERE id = ?`,
      )
      .run(
        input.section,
        input.title,
        input.subtitle,
        input.content,
        input.contactName,
        input.contactRole,
        input.contactEmail,
        input.contactPhone,
        input.address,
        input.schedule,
        input.sortOrder,
        input.active ? 1 : 0,
        new Date().toISOString(),
        id,
      );

    await auditLog(user.id, user.name, "institutional.update", input.section, id, {
      title: input.title,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    return jsonError(error);
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    checkOrigin(request);
    const user = await requireRole(["admin"]);
    const { id } = await context.params;
    const existing = await db()
      .prepare("SELECT title FROM institutional_items WHERE id = ?")
      .get(id);
    if (!existing) throw new AppError(404, "Item institucional não encontrado.");

    await db().prepare("DELETE FROM institutional_items WHERE id = ?").run(id);
    await auditLog(user.id, user.name, "institutional.delete", "institutional", id, {
      title: String(existing.title),
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    return jsonError(error);
  }
}
