"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  ClipboardCheck,
  FileSpreadsheet,
  FileText,
  Gavel,
  Handshake,
  HeartPulse,
  Landmark,
  MessageCircle,
  Plane,
  Scale,
  Search,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";
import type { DirectoryEntry } from "@/lib/transparency-catalog";

function CategoryIcon({ category }: { category: string }) {
  const normalized = category.toLowerCase();
  if (normalized.includes("receita")) return <Wallet size={24} aria-hidden />;
  if (normalized.includes("despesa")) return <FileSpreadsheet size={24} aria-hidden />;
  if (normalized.includes("consórcio")) return <Scale size={24} aria-hidden />;
  if (normalized.includes("licita")) return <Gavel size={24} aria-hidden />;
  if (normalized.includes("contrato")) return <FileText size={24} aria-hidden />;
  if (normalized.includes("convênio")) return <Handshake size={24} aria-hidden />;
  if (normalized.includes("humanos")) return <Users size={24} aria-hidden />;
  if (normalized.includes("diária")) return <Plane size={24} aria-hidden />;
  if (normalized.includes("planejamento")) return <ClipboardCheck size={24} aria-hidden />;
  if (normalized.includes("saúde")) return <HeartPulse size={24} aria-hidden />;
  if (normalized.includes("obra")) return <Building2 size={24} aria-hidden />;
  if (normalized.includes("sic") || normalized.includes("ouvidoria"))
    return <MessageCircle size={24} aria-hidden />;
  if (normalized.includes("lgpd")) return <ShieldCheck size={24} aria-hidden />;
  return <Landmark size={24} aria-hidden />;
}

export function TransparencyBrowser({
  items,
  initialQuery = "",
  initialCategory = "",
}: {
  items: DirectoryEntry[];
  initialQuery?: string;
  initialCategory?: string;
}) {
  const categories = [...new Set(items.map((item) => item.category))];
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(
    categories.includes(initialCategory) ? initialCategory : "",
  );

  const normalizedQuery = query
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  const filtered = items.filter((item) => {
    if (category && item.category !== category) return false;
    if (!normalizedQuery) return true;
    const text = `${item.title} ${item.category} ${item.description} ${item.legalBasis}`
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
    return text.includes(normalizedQuery);
  });

  return (
    <div className="transparency-browser" id="consultas">
      <aside aria-label="Filtros do Portal da Transparência">
        <Link href="/transparencia/criterios" className="radar-link">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck size={22} aria-hidden />
            Matriz PNTP / TCM-GO
          </span>
          <ArrowUpRight size={18} aria-hidden />
        </Link>

        <div className="transparency-filter-panel">
          <div className="transparency-search">
            <label htmlFor="transp-search-input">Buscar na transparência</label>
            <div className="transparency-search-box">
              <Search size={18} aria-hidden />
              <input
                id="transp-search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ex.: rateio, folha, pregão..."
                maxLength={100}
              />
            </div>
          </div>

          <div className="transparency-categories" aria-label="Dimensões da Transparência">
            <button
              type="button"
              aria-pressed={category === ""}
              onClick={() => setCategory("")}
            >
              <span>Todas as dimensões</span>
              <small>{items.length}</small>
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={category === cat}
                onClick={() => setCategory(cat)}
              >
                <span>{cat}</span>
                <small>{items.filter((i) => i.category === cat).length}</small>
              </button>
            ))}
          </div>
        </div>
      </aside>

      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="mb-1 text-xl font-bold">
              {query.trim() ? "Resultados da busca" : category || "Todas as dimensões obrigatórias"}
            </h2>
            <p className="m-0 text-sm" role="status">
              Exibindo <strong>{filtered.length}</strong>{" "}
              {filtered.length === 1 ? "consulta disponível" : "consultas disponíveis"} sem exigência de
              cadastro.
            </p>
          </div>
          {(query || category) && (
            <button
              type="button"
              className="button secondary small"
              onClick={() => {
                setQuery("");
                setCategory("");
              }}
            >
              Limpar filtros
            </button>
          )}
        </div>

        {filtered.map((item) => (
          <Link className="transparency-result-card" href={item.href} key={item.id}>
            <span className="transparency-result-icon">
              <CategoryIcon category={item.category} />
            </span>
            <div>
              <span className="eyebrow">{item.category}</span>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <small className="text-xs font-medium text-slate-600">{item.legalBasis}</small>
                <span className="text-link">
                  Consultar dados <ArrowUpRight size={15} aria-hidden />
                </span>
              </div>
            </div>
          </Link>
        ))}

        {filtered.length === 0 && (
          <div className="admin-card text-center">
            <h3>Nenhuma consulta encontrada</h3>
            <p className="mb-0 text-sm">
              Tente outro termo de pesquisa ou limpe os filtros selecionados.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
