import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auditLog, checkOrigin, requireUser } from "@/lib/auth";
import { serviceRequestUpdateSchema } from "@/lib/domain";
import { AppError, jsonError } from "@/lib/errors";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    checkOrigin(request);
    const user = await requireUser();
    const { id } = await context.params;
    const existing = await db().prepare("SELECT * FROM service_requests WHERE id = ?").get(id);
    if (!existing) throw new AppError(404, "Protocolo não encontrado.");

    const input = serviceRequestUpdateSchema.parse(await request.json());
    const now = new Date().toISOString();

    let dueDate = String(existing.due_date);
    if (input.status === "prorrogado" && existing.status !== "prorrogado") {
      const nextDue = new Date(dueDate);
      nextDue.setDate(nextDue.getDate() + 10);
      dueDate = nextDue.toISOString().slice(0, 10);
    }

    const hasResponse = input.responseText.trim().length > 0;
    await db()
      .prepare(
        `UPDATE service_requests
         SET status = ?, due_date = ?, response_text = ?, responded_by = ?, responded_at = ?, updated_at = ?
         WHERE id = ?`,
      )
      .run(
        input.status,
        dueDate,
        input.responseText,
        hasResponse ? user.name : String(existing.responded_by ?? ""),
        hasResponse ? now : existing.responded_at,
        now,
        id,
      );

    await auditLog(user.id, user.name, "atendimento.update", "service_request", id, {
      protocol: String(existing.protocol),
      status: input.status,
    });

    return NextResponse.json({ ok: true, status: input.status, dueDate });
  } catch (error) {
    return jsonError(error);
  }
}
