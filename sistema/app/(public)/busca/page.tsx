import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { searchGlobalPortal } from "@/lib/queries";
import { transparencyCatalog } from "@/lib/transparency-catalog";
import { formatDate } from "@/lib/format";

export const metadata = {
  title: "Busca no Portal",
};

export const dynamic = "force-dynamic";

export default async function BuscaPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const results = await searchGlobalPortal(query);
  const total =
    results.transparency.length +
    results.news.length +
    results.municipalities.length +
    results.faq.length;

  return (
    <main id="conteudo" className="container pb-14">
      <div className="breadcrumb">
        <Link href="/">Início</Link> / <span>Busca</span>
      </div>

      <h1>Pesquisa no Portal CONSUD GOIÁS</h1>

      <form action="/busca" className="admin-card mb-6 flex gap-3">
        <input
          type="search"
          name="q"
          defaultValue={query}
          placeholder="Digite contrato, pregão, município, despesa, notícia..."
          maxLength={100}
          required
        />
        <button type="submit" className="button">
          <Search size={17} aria-hidden /> Pesquisar
        </button>
      </form>

      {query && (
        <p className="mb-6 text-sm">
          Encontramos <strong>{total}</strong> resultado(s) para <strong>&ldquo;{query}&rdquo;</strong>.
        </p>
      )}

      <div className="space-y-8">
        {results.transparency.length > 0 && (
          <section className="admin-card">
            <h2>Portal da Transparência ({results.transparency.length})</h2>
            <ul className="divide-y divide-slate-200 p-0 list-none m-0">
              {results.transparency.map((item) => (
                <li key={item.id} className="py-3">
                  <Link
                    href={`/transparencia/${item.module}?q=${encodeURIComponent(item.code)}#consulta`}
                    className="flex items-center justify-between gap-4 hover:underline"
                  >
                    <div>
                      <span className="badge blue mr-2">
                        {transparencyCatalog[item.module]?.shortLabel || item.module}
                      </span>
                      <strong className="text-slate-900">
                        {item.code} — {item.title}
                      </strong>
                      <small className="block text-xs text-slate-600">{item.subtitle}</small>
                    </div>
                    <ArrowUpRight size={16} aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {results.news.length > 0 && (
          <section className="admin-card">
            <h2>Notícias ({results.news.length})</h2>
            <ul className="divide-y divide-slate-200 p-0 list-none m-0">
              {results.news.map((item) => (
                <li key={item.id} className="py-3">
                  <Link href={`/noticias/${item.slug}`} className="block hover:underline">
                    <small className="text-xs text-slate-500">
                      {item.category} · {formatDate(item.publishedAt)}
                    </small>
                    <strong className="block text-slate-900">{item.title}</strong>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {results.municipalities.length > 0 && (
          <section className="admin-card">
            <h2>Municípios Consorciados ({results.municipalities.length})</h2>
            <ul className="divide-y divide-slate-200 p-0 list-none m-0">
              {results.municipalities.map((m) => (
                <li key={m.id} className="py-3">
                  <Link href="/municipios" className="block hover:underline">
                    <strong className="text-slate-900">{m.name}</strong>
                    <small className="block text-xs text-slate-600">
                      {m.ratificationLaw} · {m.mayorName}
                    </small>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {results.faq.length > 0 && (
          <section className="admin-card">
            <h2>Perguntas Frequentes ({results.faq.length})</h2>
            <ul className="divide-y divide-slate-200 p-0 list-none m-0">
              {results.faq.map((f) => (
                <li key={f.id} className="py-3">
                  <Link href="/perguntas-frequentes" className="block hover:underline">
                    <strong className="text-slate-900">{f.title}</strong>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  );
}
