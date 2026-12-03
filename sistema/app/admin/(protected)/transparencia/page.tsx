import Link from "next/link";
import { ArrowUpRight, FileSpreadsheet } from "lucide-react";
import { db } from "@/lib/db";
import { transparencyCatalog, type TransparencyModuleConfig } from "@/lib/transparency-catalog";

export const dynamic = "force-dynamic";

export default async function AdminTransparenciaIndexPage() {
  const counts = await db()
    .prepare(
      "SELECT module, COUNT(*) AS total, SUM(CASE WHEN publish_status='publicado' THEN 1 ELSE 0 END) AS published FROM transparency_records GROUP BY module",
    )
    .all();

  const map = new Map<string, { total: number; published: number }>();
  for (const row of counts) {
    map.set(String(row.module), {
      total: Number(row.total ?? 0),
      published: Number(row.published ?? 0),
    });
  }

  const modules = Object.values(transparencyCatalog) as TransparencyModuleConfig[];

  return (
    <div className="space-y-6">
      <div>
        <span className="eyebrow">PORTAL DA TRANSPARÊNCIA · 12 MÓDULOS</span>
        <h1 className="m-0">Gestão dos Dados da Transparência</h1>
        <p className="mt-1 mb-0 text-sm">
          Escolha um módulo para cadastrar novos lançamentos, editar registros ou publicar rascunhos.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {modules.map((mod) => {
          const stats = map.get(mod.slug) ?? { total: 0, published: 0 };
          return (
            <article key={mod.slug} className="admin-card flex flex-col justify-between gap-4">
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="badge blue">{mod.pntpDimension}</span>
                  <span className="tabular text-xs font-bold text-emerald-900">
                    {stats.published}/{stats.total} publicados
                  </span>
                </div>
                <h2 className="text-lg">{mod.label}</h2>
                <p className="text-sm">{mod.description}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href={`/admin/transparencia/${mod.slug}`} className="button small">
                  <FileSpreadsheet size={14} aria-hidden /> Gerenciar registros
                </Link>
                <Link
                  href={`/transparencia/${mod.slug}`}
                  target="_blank"
                  className="button secondary small"
                >
                  Público <ArrowUpRight size={14} aria-hidden />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
