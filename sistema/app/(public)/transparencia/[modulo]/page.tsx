import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { transparencyModuleSchema } from "@/lib/domain";
import { transparencyCatalog, type TransparencyModuleConfig } from "@/lib/transparency-catalog";
import { queryTransparencyRecords } from "@/lib/queries";
import { TransparencyTable } from "@/components/transparency-table";
import { formatCurrency } from "@/lib/format";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ modulo: string }>;
}): Promise<Metadata> {
  const { modulo } = await params;
  const parsed = transparencyModuleSchema.safeParse(modulo);
  if (!parsed.success) return {};
  return { title: transparencyCatalog[parsed.data].label };
}

export default async function TransparencyModulePage({
  params,
  searchParams,
}: {
  params: Promise<{ modulo: string }>;
  searchParams: Promise<{ year?: string; category?: string; status?: string; q?: string }>;
}) {
  const { modulo } = await params;
  const parsed = transparencyModuleSchema.safeParse(modulo);
  if (!parsed.success) notFound();

  const config = transparencyCatalog[parsed.data];
  const rawSearch = await searchParams;
  const year =
    rawSearch.year && /^\d{4}$/.test(rawSearch.year) ? Number(rawSearch.year) : undefined;
  const category = rawSearch.category?.trim() || "";
  const statusLabel = rawSearch.status?.trim() || "";
  const q = rawSearch.q?.trim() || "";

  const data = await queryTransparencyRecords({
    module: parsed.data,
    year,
    category: category || undefined,
    statusLabel: statusLabel || undefined,
    q: q || undefined,
    limit: 200,
  });

  const allModules = Object.values(transparencyCatalog) as TransparencyModuleConfig[];
  const showCurrencyTotals =
    parsed.data !== "atos" && parsed.data !== "saude" && parsed.data !== "diarias";

  return (
    <main id="conteudo" className="container pb-14">
      <div className="breadcrumb">
        <Link href="/">Início</Link> / <Link href="/transparencia">Transparência</Link> /{" "}
        <span>{config.shortLabel}</span>
      </div>

      <span className="eyebrow">
        <ShieldCheck size={15} aria-hidden /> {config.pntpDimension} · {config.legalBasis}
      </span>
      <h1>{config.label}</h1>
      <p className="max-w-3xl text-base">{config.description}</p>

      <nav className="my-5 flex flex-wrap gap-2" aria-label="Módulos da transparência">
        {allModules.map((mod) => (
          <Link
            key={mod.slug}
            href={`/transparencia/${mod.slug}#consulta`}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
              mod.slug === config.slug
                ? "border-emerald-800 bg-emerald-800 text-white"
                : "border-slate-300 bg-white text-slate-800 hover:border-sky-700 hover:bg-sky-50"
            }`}
          >
            {mod.shortLabel}
          </Link>
        ))}
      </nav>

      <form
        id="consulta"
        method="get"
        action="#consulta"
        className="admin-card mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-[140px_1fr_1fr_1.3fr_auto]"
      >
        <label className="field">
          Exercício
          <select name="year" defaultValue={year ? String(year) : ""}>
            <option value="">Todos (2024–2026)</option>
            {(data.availableYears.length ? data.availableYears : [2026, 2025, 2024]).map((y) => (
              <option key={y} value={String(y)}>
                {y}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          {config.categoryLabel}
          <select name="category" defaultValue={category}>
            <option value="">Todas</option>
            {config.categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          Situação
          <select name="status" defaultValue={statusLabel}>
            <option value="">Todas</option>
            {config.statuses.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          Pesquisar por código, objeto ou credor
          <input
            type="search"
            name="q"
            defaultValue={q}
            placeholder="Digite para filtrar..."
            maxLength={100}
          />
        </label>

        <div className="flex items-end gap-2">
          <button type="submit" className="button">
            Consultar
          </button>
          <Link href={`/transparencia/${config.slug}#consulta`} className="button secondary">
            Limpar
          </Link>
        </div>
      </form>

      {showCurrencyTotals && (
        <div className="kpi-grid mb-6">
          <div className="kpi-card">
            <small>Registros na consulta</small>
            <strong className="tabular">{data.total}</strong>
            <span>Publicações ativas</span>
          </div>
          <div className="kpi-card">
            <small>{config.plannedLabel}</small>
            <strong className="tabular">{formatCurrency(data.totalPlanned)}</strong>
            <span>Somatório dos itens filtrados</span>
          </div>
          <div className="kpi-card">
            <small>{config.executedLabel}</small>
            <strong className="tabular">{formatCurrency(data.totalExecuted)}</strong>
            <span>Total realizado / liquidado / pago</span>
          </div>
          <div className="kpi-card">
            <small>Série histórica</small>
            <strong className="tabular">
              {data.availableYears.length ? data.availableYears.join(", ") : "2026"}
            </strong>
            <span>Base SQLite / PostgreSQL CONSUD</span>
          </div>
        </div>
      )}

      <TransparencyTable
        config={config}
        items={data.items}
        yearFilter={year ? String(year) : undefined}
        queryFilter={q || undefined}
        categoryFilter={category || undefined}
        statusFilter={statusLabel || undefined}
      />

      <p className="mt-6 text-xs text-slate-600">
        Nota: Dados exibidos neste ambiente contêm registros fictícios de demonstração para
        validação das funcionalidades do Portal da Transparência do CONSUD GOIÁS.
      </p>
    </main>
  );
}
