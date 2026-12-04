import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { listNewsArticles } from "@/lib/queries";
import { formatDate } from "@/lib/format";

export const metadata = {
  title: "Notícias e Comunicados",
};

export const dynamic = "force-dynamic";

export default async function NoticiasPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; categoria?: string }>;
}) {
  const { q, categoria } = await searchParams;
  const { items } = await listNewsArticles({
    q: q?.trim() || undefined,
    category: categoria?.trim() || undefined,
    limit: 60,
  });

  const categories = [
    "Assembleia Geral",
    "Compras Compartilhadas",
    "Governança e Transparência",
    "Estruturação",
    "Institucional",
    "Saúde Regional",
  ];

  return (
    <main id="conteudo" className="container pb-14">
      <div className="breadcrumb">
        <Link href="/">Início</Link> / <span>Notícias</span>
      </div>

      <span className="eyebrow">COMUNICAÇÃO INSTITUCIONAL</span>
      <h1>Notícias e Comunicados do CONSUD GOIÁS</h1>
      <p className="max-w-3xl text-base">
        Acompanhe assembleias gerais, pregões compartilhados, novos credenciamentos de saúde e
        ações regionais no Sudoeste Goiano.
      </p>

      <form
        method="get"
        className="admin-card my-6 grid gap-4 sm:grid-cols-[1fr_240px_auto] sm:items-end"
      >
        <label className="field">
          Buscar notícia
          <input
            type="search"
            name="q"
            defaultValue={q || ""}
            placeholder="Palavra-chave..."
            maxLength={100}
          />
        </label>
        <label className="field">
          Categoria
          <select name="categoria" defaultValue={categoria || ""}>
            <option value="">Todas as categorias</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>
        <div className="flex gap-2">
          <button type="submit" className="button">
            Filtrar
          </button>
          <Link href="/noticias" className="button secondary">
            Limpar
          </Link>
        </div>
      </form>

      {items.length === 0 ? (
        <div className="admin-card text-center">
          <h2>Nenhuma notícia localizada</h2>
          <p className="mb-0 text-sm">Altere os filtros para visualizar outras publicações.</p>
        </div>
      ) : (
        <div className="news-grid">
          {items.map((item) => (
            <Link key={item.id} href={`/noticias/${item.slug}`} className="news-card">
              <div className="news-visual">
                <img
                  src={item.imageUrl || "/images/noticia-assembleia.jpg"}
                  alt={item.imageAlt || item.title}
                />
              </div>
              <div className="news-body">
                <div className="flex items-center justify-between gap-2">
                  <span className="badge">{item.category}</span>
                  <small className="tabular text-xs text-slate-500">
                    {formatDate(item.publishedAt)}
                  </small>
                </div>
                <h2>{item.title}</h2>
                <p>{item.summary}</p>
                <span className="text-link">
                  Ler matéria <ArrowUpRight size={15} aria-hidden />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
