import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar } from "lucide-react";
import { getNewsBySlug, listNewsArticles } from "@/lib/queries";
import { formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);
  if (!article) return {};
  return { title: article.title, description: article.summary };
}

export default async function NoticiaDetalhePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);
  if (!article) notFound();

  const related = (await listNewsArticles({ limit: 4 })).items.filter(
    (item) => item.id !== article.id,
  );

  return (
    <main id="conteudo" className="container pb-14">
      <div className="breadcrumb">
        <Link href="/">Início</Link> / <Link href="/noticias">Notícias</Link> /{" "}
        <span>{article.category}</span>
      </div>

      <article className="mx-auto max-w-4xl">
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <span className="badge">{article.category}</span>
          <span className="inline-flex items-center gap-1.5 text-sm text-slate-600">
            <Calendar size={15} aria-hidden />
            Publicado em {formatDate(article.publishedAt)}
          </span>
        </div>

        <h1>{article.title}</h1>
        <p className="text-lg leading-relaxed text-slate-700">{article.summary}</p>

        {article.imageUrl && (
          <figure className="my-6 overflow-hidden rounded-xl border border-slate-200 bg-white">
            <img
              src={article.imageUrl}
              alt={article.imageAlt || article.title}
              className="aspect-video w-full object-cover"
            />
            {article.imageAlt && (
              <figcaption className="px-4 py-2 text-xs text-slate-600">
                {article.imageAlt}
              </figcaption>
            )}
          </figure>
        )}

        <div className="admin-card space-y-4 text-base leading-relaxed text-slate-800">
          {article.content.split(/\n{2,}/).map((paragraph, idx) => (
            <p key={idx} className="m-0 whitespace-pre-line text-slate-800">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-6">
          <Link href="/noticias" className="button secondary">
            <ArrowLeft size={16} aria-hidden /> Voltar para todas as notícias
          </Link>
        </div>
      </article>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4">Outras notícias</h2>
          <div className="news-grid">
            {related.slice(0, 3).map((item) => (
              <Link key={item.id} href={`/noticias/${item.slug}`} className="news-card">
                <div className="news-visual">
                  <img
                    src={item.imageUrl || "/images/noticia-assembleia.jpg"}
                    alt={item.imageAlt || item.title}
                  />
                </div>
                <div className="news-body">
                  <span className="badge">{item.category}</span>
                  <h3>{item.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
