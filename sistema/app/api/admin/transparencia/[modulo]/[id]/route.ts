import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auditLog, checkOrigin, requireRole, requireUser } from "@/lib/auth";
import { transparencyModuleSchema, transparencyRecordInputSchema } from "@/lib/domain";
import { AppError, jsonError } from "@/lib/errors";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ modulo: string; id: string }> },
) {
  try {
    checkOrigin(request);
    const user = await requireUser();
    const { modulo, id } = await context.params;
    const parsedModule = transparencyModuleSchema.safeParse(modulo);
    if (!parsedModule.success) throw new AppError(404, "Módulo não encontrado.");

    const existing = await db()
      .prepare("SELECT id FROM transparency_records WHERE id = ? AND module = ?")
      .get(id, parsedModule.data);
    if (!existing) throw new AppError(404, "Registro não encontrado.");

    const raw = (await request.json()) as Record<string, unknown>;
    const input = transparencyRecordInputSchema.parse({ ...raw, module: parsedModule.data });
    const publishStatus =
      user.role === "editor" && input.publishStatus === "publicado" ? "revisao" : input.publishStatus;

    await db()
      .prepare(
        `UPDATE transparency_records
         SET exercise_year = ?, reference_date = ?, code = ?, title = ?, subtitle = ?, category = ?, status_label = ?, amount_planned = ?, amount_executed = ?, document_url = ?, metadata_json = ?, publish_status = ?, updated_at = ?
         WHERE id = ? AND module = ?`,
      )
      .run(
        input.exerciseYear,
        input.referenceDate,
        input.code,
        input.title,
        input.subtitle,
        input.category,
        input.statusLabel,
        input.amountPlanned,
        input.amountExecuted,
        input.documentUrl,
        JSON.stringify(input.metadata),
        publishStatus,
        new Date().toISOString(),
        id,
        parsedModule.data,
      );

    await auditLog(user.id, user.name, "transparency.update", parsedModule.data, id, {
      code: input.code,
      publishStatus,
    });

    return NextResponse.json({ ok: true, publishStatus });
  } catch (error) {
    return jsonError(error);
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ modulo: string; id: string }> },
) {
  try {
    checkOrigin(request);
    const user = await requireRole(["admin", "revisor"]);
    const { modulo, id } = await context.params;
    const parsedModule = transparencyModuleSchema.safeParse(modulo);
    if (!parsedModule.success) throw new AppError(404, "Módulo não encontrado.");

    const existing = await db()
      .prepare("SELECT code FROM transparency_records WHERE id = ? AND module = ?")
      .get(id, parsedModule.data);
    if (!existing) throw new AppError(404, "Registro não encontrado.");

    await db()
      .prepare("DELETE FROM transparency_records WHERE id = ? AND module = ?")
      .run(id, parsedModule.data);

    await auditLog(user.id, user.name, "transparency.delete", parsedModule.data, id, {
      code: String(existing.code),
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    return jsonError(error);
  }
}
