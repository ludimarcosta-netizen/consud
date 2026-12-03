import Link from "next/link";
import { ArrowRight, ArrowUpRight, Building2, MessageCircle, ShieldCheck } from "lucide-react";
import { AudienceServices } from "@/components/audience-services";
import { listMunicipalities, listNewsArticles } from "@/lib/queries";
import { runPntpAudit } from "@/lib/pntp-audit";
import { formatCurrency, formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [newsResult, municipalities, pntp] = await Promise.all([
    listNewsArticles({ limit: 4 }),
    listMunicipalities(),
    runPntpAudit(),
  ]);

  const featured = newsResult.items[0];
  const recentNews = newsResult.items.slice(1, 4);
  const totalPopulation = municipalities.reduce((acc, m) => acc + m.population, 0);
  const totalRateio = municipalities.reduce((acc, m) => acc + m.annualRateio, 0);

  return (
    <main id="conteudo" className="civic-home">
      <section className="container civic-welcome">
        <div>
          <span className="eyebrow">SUDOESTE GOIANO · SAÚDE REGIONALIZADA</span>
          <h1>
            Cooperação intermunicipal.
            <br />
            Transparência à vista.
          </h1>
          <p>
            O CONSUD GOIÁS integra municípios do Sudoeste de Goiás na contratação de serviços
            especializados de saúde, compras compartilhadas e gestão pública transparente.
          </p>
          <div className="civic-welcome-actions">
            <Link href="/transparencia" className="button hero-cta">
              Portal da Transparência <ArrowUpRight size={18} aria-hidden />
            </Link>
            <Link href="/atendimento/e-sic" className="button hero-secondary">
              e-SIC e Ouvidoria
            </Link>
          </div>
        </div>
        <div className="hero-photo-frame">
          <img
            src="/images/hero-policlinica.jpg"
            alt="Fachada moderna da sede administrativa e policlínica regional do CONSUD GOIÁS"
          />
        </div>
      </section>

      <section className="container civic-overview" aria-label="Destaque e acessos rápidos">
        {featured ? (
          <Link href={`/noticias/${featured.slug}`} className="featured-story">
            <div className="featured-visual">
              <img
                src={featured.imageUrl || "/images/noticia-assembleia.jpg"}
                alt={featured.imageAlt || featured.title}
              />
            </div>
            <div className="featured-copy">
              <span className="eyebrow">
                EM DESTAQUE · {featured.category} · {formatDate(featured.publishedAt)}
              </span>
              <h2>{featured.title}</h2>
              <p>{featured.summary}</p>
              <span className="text-link">
                Ler notícia completa <ArrowUpRight size={16} aria-hidden />
              </span>
            </div>
          </Link>
        ) : (
          <div className="admin-card">
            <h2>CONSUD GOIÁS</h2>
            <p>Nenhuma notícia publicada no momento.</p>
          </div>
        )}

        <AudienceServices />
      </section>

      <section className="transparency-campaign">
        <div className="container campaign-inner">
          <div className="campaign-mark">
            <ShieldCheck size={72} aria-hidden />
            <span>
              CONTROLE
              <br />
              <strong>PNTP · {pntp.overallPercent}%</strong>
            </span>
          </div>
          <div>
            <span className="eyebrow">CONFORMIDADE PNTP / ATRICON / TCM-GO</span>
            <h2>
              Contas abertas.
              <br />
              Acesso livre sem cadastro.
            </h2>
            <p>
              Consulte contratos de rateio, licitações compartilhadas, despesas, receitas, folha de
              pessoal e indicadores de saúde em formato aberto (CSV e JSON).
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/transparencia" className="button">
                Explorar Transparência <ArrowUpRight size={17} aria-hidden />
              </Link>
              <Link
                href="/transparencia/criterios"
                className="button secondary"
              >
                Ver Matriz PNTP ({pntp.sealEstimate})
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-band container" aria-labelledby="home-news-heading">
        <div className="section-title">
          <div>
            <span className="eyebrow">COMUNICAÇÃO OFICIAL</span>
            <h2 id="home-news-heading">Últimas notícias do consórcio</h2>
          </div>
          <Link href="/noticias" className="text-link">
            Todas as notícias <ArrowRight size={16} aria-hidden />
          </Link>
        </div>

        <div className="news-grid">
          {recentNews.map((item) => (
            <Link key={item.id} href={`/noticias/${item.slug}`} className="news-card">
              <div className="news-visual">
                <img
                  src={item.imageUrl || "/images/noticia-compras.jpg"}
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
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <span className="text-link">
                  Ler matéria <ArrowUpRight size={15} aria-hidden />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-band container" aria-labelledby="home-muni-heading">
        <div className="section-title">
          <div>
            <span className="eyebrow">ABRANGÊNCIA REGIONAL</span>
            <h2 id="home-muni-heading">Municípios Consorciados do Sudoeste Goiano</h2>
          </div>
          <Link href="/municipios" className="text-link">
            Ver todos os municípios ({municipalities.length}) <ArrowRight size={16} aria-hidden />
          </Link>
        </div>

        <div className="kpi-grid">
          <div className="kpi-card">
            <small>Entes consorciados</small>
            <strong className="tabular">{municipalities.length}</strong>
            <span>Municípios integrados no Sudoeste</span>
          </div>
          <div className="kpi-card">
            <small>População atendida</small>
            <strong className="tabular">{totalPopulation.toLocaleString("pt-BR")}</strong>
            <span>Habitantes na região de saúde</span>
          </div>
          <div className="kpi-card">
            <small>Rateio anual pactuado</small>
            <strong className="tabular">{formatCurrency(totalRateio)}</strong>
            <span>Contratos de rateio publicados</span>
          </div>
          <div className="kpi-card">
            <small>Módulos de Transparência</small>
            <strong className="tabular">12</strong>
            <span>Série histórica 2024–2026 + CSV/JSON</span>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {municipalities.slice(0, 8).map((m) => (
            <Link
              key={m.id}
              href="/municipios"
              className="admin-card flex items-start gap-3 transition hover:border-sky-600"
            >
              <Building2 size={20} className="mt-0.5 text-emerald-800" aria-hidden />
              <div>
                <strong className="block text-sm text-slate-900">{m.name}</strong>
                <small className="block text-xs text-slate-600">{m.ratificationLaw}</small>
                <small className="tabular text-xs font-semibold text-emerald-900">
                  Rateio: {formatCurrency(m.annualRateio)}
                </small>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="container citizen-banner">
        <div className="citizen-banner-info">
          <MessageCircle size={32} className="text-sky-700" aria-hidden />
          <div>
            <h2 className="mb-1 text-xl">e-SIC, Ouvidoria e Participação Social</h2>
            <p className="m-0 text-sm">
              Solicite informações públicas pela LAI ou registre sugestões, elogios, reclamações e
              denúncias com acompanhamento de protocolo.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/atendimento/e-sic" className="button">
            Abrir pedido no e-SIC <ArrowUpRight size={17} aria-hidden />
          </Link>
          <Link href="/atendimento/consulta" className="button secondary">
            Consultar protocolo
          </Link>
        </div>
      </section>
    </main>
  );
}
