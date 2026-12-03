"use client";
import { useState } from "react";
import { ChevronDown, ChevronUp, Download, FileJson } from "lucide-react";
import type { TransparencyRecord } from "@/lib/queries";
import type { TransparencyModuleConfig } from "@/lib/transparency-catalog";
import { formatCurrency, formatDate } from "@/lib/format";

export function TransparencyTable({
  config,
  items,
  yearFilter,
  queryFilter,
  categoryFilter,
  statusFilter,
}: {
  config: TransparencyModuleConfig;
  items: TransparencyRecord[];
  yearFilter?: string;
  queryFilter?: string;
  categoryFilter?: string;
  statusFilter?: string;
}) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const exportParams = new URLSearchParams();
  if (yearFilter) exportParams.set("year", yearFilter);
  if (queryFilter) exportParams.set("q", queryFilter);
  if (categoryFilter) exportParams.set("category", categoryFilter);
  if (statusFilter) exportParams.set("status", statusFilter);
  const qs = exportParams.toString();

  const isMonetary = config.slug !== "atos" && config.slug !== "saude";

  function formatMetric(value: number, label: string) {
    if (label === "—") return "—";
    if (!isMonetary || label.toLowerCase().includes("qtd") || label.toLowerCase().includes("vagas")) {
      return value ? value.toLocaleString("pt-BR") : "—";
    }
    return formatCurrency(value);
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="m-0 text-sm">
          <strong>{items.length}</strong>{" "}
          {items.length === 1 ? "registro localizado" : "registros localizados"}
        </p>
        <div className="flex flex-wrap gap-2">
          <a
            href={`/api/dados/${config.slug}?${qs ? `${qs}&` : ""}format=csv`}
            className="button secondary small"
          >
            <Download size={15} aria-hidden /> Exportar CSV
          </a>
          <a
            href={`/api/dados/${config.slug}?${qs ? `${qs}&` : ""}format=json`}
            target="_blank"
            rel="noopener noreferrer"
            className="button secondary small"
          >
            <FileJson size={15} aria-hidden /> Dados Abertos JSON
          </a>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="admin-card text-center">
          <h3>Nenhum registro encontrado para os filtros informados</h3>
          <p className="mb-0 text-sm">
            Ajuste o exercício, a categoria ou o termo de busca acima.
          </p>
        </div>
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Exercício / Data</th>
                <th>{config.codeLabel}</th>
                <th>{config.titleLabel}</th>
                <th>{config.categoryLabel}</th>
                <th>Situação</th>
                {config.plannedLabel !== "—" && <th>{config.plannedLabel}</th>}
                {config.executedLabel !== "—" && <th>{config.executedLabel}</th>}
                <th>Detalhes</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => {
                const isOpen = expandedId === item.id;
                return (
                  <FragmentRow
                    key={item.id}
                    item={item}
                    config={config}
                    isOpen={isOpen}
                    onToggle={() => setExpandedId(isOpen ? null : item.id)}
                    formatMetric={formatMetric}
                  />
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function FragmentRow({
  item,
  config,
  isOpen,
  onToggle,
  formatMetric,
}: {
  item: TransparencyRecord;
  config: TransparencyModuleConfig;
  isOpen: boolean;
  onToggle: () => void;
  formatMetric: (value: number, label: string) => string;
}) {
  const colSpan =
    6 + (config.plannedLabel !== "—" ? 1 : 0) + (config.executedLabel !== "—" ? 1 : 0);

  return (
    <>
      <tr>
        <td className="tabular whitespace-nowrap">
          <strong className="block text-slate-900">{item.exerciseYear}</strong>
          <small className="text-xs text-slate-600">{formatDate(item.referenceDate)}</small>
        </td>
        <td className="tabular whitespace-nowrap font-semibold text-slate-900">{item.code}</td>
        <td>
          <strong className="block font-semibold text-slate-900">{item.title}</strong>
          {item.subtitle && <small className="text-xs text-slate-600">{item.subtitle}</small>}
        </td>
        <td>
          <span className="badge blue">{item.category}</span>
        </td>
        <td>
          <span className="badge">{item.statusLabel}</span>
        </td>
        {config.plannedLabel !== "—" && (
          <td className="tabular whitespace-nowrap font-medium">
            {formatMetric(item.amountPlanned, config.plannedLabel)}
          </td>
        )}
        {config.executedLabel !== "—" && (
          <td className="tabular whitespace-nowrap font-semibold text-emerald-900">
            {formatMetric(item.amountExecuted, config.executedLabel)}
          </td>
        )}
        <td>
          <button
            type="button"
            className="button secondary small"
            onClick={onToggle}
            aria-expanded={isOpen}
          >
            {isOpen ? (
              <>
                Fechar <ChevronUp size={14} aria-hidden />
              </>
            ) : (
              <>
                Ver <ChevronDown size={14} aria-hidden />
              </>
            )}
          </button>
        </td>
      </tr>
      {isOpen && (
        <tr>
          <td colSpan={colSpan} className="bg-slate-50">
            <div className="grid gap-4 p-2 sm:grid-cols-2 lg:grid-cols-4">
              {Object.entries(item.metadata).map(([key, val]) => (
                <div key={key}>
                  <span className="block text-xs font-bold uppercase tracking-wide text-slate-500">
                    {config.metadataLabels[key] || key}
                  </span>
                  <span className="text-sm font-semibold text-slate-900">{val || "—"}</span>
                </div>
              ))}
              {Object.keys(item.metadata).length === 0 && (
                <span className="text-sm text-slate-600">
                  Registro publicado diretamente no Portal da Transparência do CONSUD GOIÁS.
                </span>
              )}
            </div>
          </td>
        </tr>
      )}
    </>
  );
}
