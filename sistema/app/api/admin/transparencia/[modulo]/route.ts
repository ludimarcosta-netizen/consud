import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auditLog, checkOrigin, requireUser } from "@/lib/auth";
import { transparencyModuleSchema, transparencyRecordInputSchema } from "@/lib/domain";
import { queryTransparencyRecords } from "@/lib/queries";
import { AppError, jsonError } from "@/lib/errors";

export const dynamic = "force-dynamic";

export async function GET(
  request: Request,
  context: { params: Promise<{ modulo: string }> },
) {
  try {
    await requireUser();
    const { modulo } = await context.params;
    const parsed = transparencyModuleSchema.safeParse(modulo);
    if (!parsed.success) throw new AppError(404, "Módulo não encontrado.");

    const url = new URL(request.url);
    const yearParam = url.searchParams.get("year");
    const year = yearParam && /^\d{4}$/.test(yearParam) ? Number(yearParam) : undefined;
    const q = url.searchParams.get("q") || undefined;

    const data = await queryTransparencyRecords({
      module: parsed.data,
      year,
      q,
      includeUnpublished: true,
      limit: 200,
    });
    return NextResponse.json(data);
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(
  request: Request,
  context: { params: Promise<{ modulo: string }> },
) {
  try {
    checkOrigin(request);
    const user = await requireUser();
    const { modulo } = await context.params;
    const parsedModule = transparencyModuleSchema.safeParse(modulo);
    if (!parsedModule.success) throw new AppError(404, "Módulo não encontrado.");

    const raw = (await request.json()) as Record<string, unknown>;
    const input = transparencyRecordInputSchema.parse({ ...raw, module: parsedModule.data });
    const publishStatus =
      user.role === "editor" && input.publishStatus === "publicado" ? "revisao" : input.publishStatus;

    const id = randomUUID();
    const now = new Date().toISOString();

    await db()
      .prepare(
        `INSERT INTO transparency_records
         (id, module, exercise_year, reference_date, code, title, subtitle, category, status_label, amount_planned, amount_executed, document_url, metadata_json, publish_status, author_id, created_at, updated_at)
         VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      )
      .run(
        id,
        input.module,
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
        user.id,
        now,
        now,
      );

    await auditLog(user.id, user.name, "transparency.create", input.module, id, {
      code: input.code,
      title: input.title,
      publishStatus,
    });

    return NextResponse.json({ id, publishStatus }, { status: 201 });
  } catch (error) {
    return jsonError(error);
  }
}
