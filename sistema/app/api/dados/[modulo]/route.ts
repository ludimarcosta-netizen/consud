import { NextResponse } from "next/server";
import { transparencyModuleSchema } from "@/lib/domain";
import { transparencyCatalog } from "@/lib/transparency-catalog";
import { queryTransparencyRecords } from "@/lib/queries";
import { buildCsv } from "@/lib/export";
import { AppError, jsonError } from "@/lib/errors";

export const dynamic = "force-dynamic";

export async function GET(
  request: Request,
  context: { params: Promise<{ modulo: string }> },
) {
  try {
    const { modulo } = await context.params;
    const parsedModule = transparencyModuleSchema.safeParse(modulo);
    if (!parsedModule.success) {
      throw new AppError(404, "Módulo de transparência não encontrado.");
    }

    const url = new URL(request.url);
    const yearParam = url.searchParams.get("year");
    const year = yearParam && /^\d{4}$/.test(yearParam) ? Number(yearParam) : undefined;
    const category = url.searchParams.get("category") || undefined;
    const statusLabel = url.searchParams.get("status") || undefined;
    const q = url.searchParams.get("q") || undefined;
    const format = (url.searchParams.get("format") || "json").toLowerCase();

    const data = await queryTransparencyRecords({
      module: parsedModule.data,
      year,
      category,
      statusLabel,
      q,
      limit: 500,
    });

    const config = transparencyCatalog[parsedModule.data];

    if (format === "csv") {
      const headers = [
        "Exercício",
        "Data Referência",
        config.codeLabel,
        config.titleLabel,
        config.subtitleLabel,
        config.categoryLabel,
        "Situação",
        config.plannedLabel,
        config.executedLabel,
        "Detalhes",
      ];
      const rows = data.items.map((item) => [
        item.exerciseYear,
        item.referenceDate,
        item.code,
        item.title,
        item.subtitle,
        item.category,
        item.statusLabel,
        item.amountPlanned,
        item.amountExecuted,
        Object.entries(item.metadata)
          .map(([k, v]) => `${config.metadataLabels[k] || k}: ${v}`)
          .join(" | "),
      ]);
      const csv = buildCsv(headers, rows);
      return new NextResponse(csv, {
        status: 200,
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="consud-${parsedModule.data}${year ? `-${year}` : ""}.csv"`,
          "Cache-Control": "no-store",
        },
      });
    }

    return NextResponse.json({
      entidade: "CONSUD GOIÁS — Consórcio Intermunicipal de Saúde do Sudoeste de Goiás",
      cnpj: "58.072.373/0001-58",
      modulo: parsedModule.data,
      titulo: config.label,
      baseLegal: config.legalBasis,
      total: data.total,
      totalPrevisto: data.totalPlanned,
      totalExecutado: data.totalExecuted,
      registros: data.items.map((item) => ({
        id: item.id,
        exercicio: item.exerciseYear,
        dataReferencia: item.referenceDate,
        codigo: item.code,
        titulo: item.title,
        entidadeRelacionada: item.subtitle,
        categoria: item.category,
        situacao: item.statusLabel,
        valorPrevisto: item.amountPlanned,
        valorExecutado: item.amountExecuted,
        detalhes: item.metadata,
      })),
    });
  } catch (error) {
    return jsonError(error);
  }
}
