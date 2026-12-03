import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auditLog, checkOrigin, requireRole } from "@/lib/auth";
import { municipalityInputSchema } from "@/lib/domain";
import { AppError, jsonError } from "@/lib/errors";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    checkOrigin(request);
    const user = await requireRole(["admin", "revisor"]);
    const { id } = await context.params;
    const existing = await db().prepare("SELECT id FROM municipalities WHERE id = ?").get(id);
    if (!existing) throw new AppError(404, "Município não encontrado.");

    const input = municipalityInputSchema.parse(await request.json());
    await db()
      .prepare(
        `UPDATE municipalities
         SET name = ?, ibge_code = ?, mayor_name = ?, ratification_law = ?, population = ?, health_region = ?, annual_rateio = ?, status = ?, website = ?, updated_at = ?
         WHERE id = ?`,
      )
      .run(
        input.name,
        input.ibgeCode,
        input.mayorName,
        input.ratificationLaw,
        input.population,
        input.healthRegion,
        input.annualRateio,
        input.status,
        input.website,
        new Date().toISOString(),
        id,
      );

    await auditLog(user.id, user.name, "municipality.update", "municipality", id, {
      name: input.name,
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
    const existing = await db().prepare("SELECT name FROM municipalities WHERE id = ?").get(id);
    if (!existing) throw new AppError(404, "Município não encontrado.");

    await db().prepare("DELETE FROM municipalities WHERE id = ?").run(id);
    await auditLog(user.id, user.name, "municipality.delete", "municipality", id, {
      name: String(existing.name),
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    return jsonError(error);
  }
}
