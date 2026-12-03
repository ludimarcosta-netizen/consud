import Link from "next/link";
import { ArrowUpRight, ClipboardCheck, FileSpreadsheet, MessageCircle, Newspaper } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { transparencyCatalog, type TransparencyModuleConfig } from "@/lib/transparency-catalog";
import { runPntpAudit } from "@/lib/pntp-audit";
import { getAtendimentoStats } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [user, pntp, atendimento, countsRow, newsCountRow, muniCountRow] = await Promise.all([
    requireUser(),
    runPntpAudit(),
    getAtendimentoStats(),
    db().prepare("SELECT COUNT(*) AS total FROM transparency_records").get(),
    db().prepare("SELECT COUNT(*) AS total FROM news_articles").get(),
    db().prepare("SELECT COUNT(*) AS total FROM municipalities").get(),
  ]);

  const pendingRequests = atendimento.byChannel.reduce((acc, c) => acc + c.pending, 0);
  const totalRequests = atendimento.byChannel.reduce((acc, c) => acc + c.total, 0);
  const modules = Object.values(transparencyCatalog) as TransparencyModuleConfig[];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="eyebrow">PAINEL DE GESTÃO · CONSUD GOIÁS</span>
          <h1 className="m-0">Olá, {user.name.split(" ")[0]}</h1>
          <p className="mt-1 mb-0 text-sm">
            Gerencie publicações da transparência, notícias, municípios consorciados e protocolos do
            e-SIC e Ouvidoria.
          </p>
        </div>
        <Link href="/admin/conferencia" className="button">
          <ClipboardCheck size={17} aria-hidden />
          Conferência PNTP ({pntp.overallPercent}% · {pntp.sealEstimate})
        </Link>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card">
          <small>Registros na Transparência</small>
          <strong className="tabular">{Number(countsRow?.total ?? 0)}</strong>
          <span>Distribuídos nos 12 módulos legais</span>
        </div>
        <div className="kpi-card">
          <small>e-SIC e Ouvidoria Pendentes</small>
          <strong className="tabular">{pendingRequests}</strong>
          <span>De {totalRequests} protocolos registrados</span>
        </div>
        <div className="kpi-card">
          <small>Notícias Publicadas / Base</small>
          <strong className="tabular">{Number(newsCountRow?.total ?? 0)}</strong>
          <span>Comunicação oficial do consórcio</span>
        </div>
        <div className="kpi-card">
          <small>Municípios Consorciados</small>
          <strong className="tabular">{Number(muniCountRow?.total ?? 0)}</strong>
          <span>Sudoeste Goiano</span>
        </div>
      </div>

      <section className="admin-card">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="m-0">Módulos do Portal da Transparência</h2>
            <p className="m-0 text-sm">
              Selecione qualquer módulo para cadastrar, editar, revisar ou publicar registros.
            </p>
          </div>
          <Link href="/admin/transparencia" className="text-link">
            Ver resumo completo <ArrowUpRight size={15} aria-hidden />
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((mod) => (
            <Link
              key={mod.slug}
              href={`/admin/transparencia/${mod.slug}`}
              className="flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-emerald-700 hover:bg-emerald-50/40"
            >
              <div>
                <span className="block text-xs font-bold uppercase text-emerald-900">
                  {mod.pntpDimension}
                </span>
                <strong className="text-sm text-slate-900">{mod.label}</strong>
              </div>
              <FileSpreadsheet size={18} className="text-sky-700" aria-hidden />
            </Link>
          ))}
        </div>
      </section>

      <div className="grid gap-5 md:grid-cols-2">
        <section className="admin-card space-y-3">
          <div className="flex items-center gap-2 text-sky-800">
            <Newspaper size={20} aria-hidden />
            <h2 className="m-0">Comunicação e Conteúdo</h2>
          </div>
          <p className="text-sm">
            Publique novas matérias institucionais, atualize o destaque da página inicial e gerencie
            itens de Estrutura Organizacional, LGPD e FAQ.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link href="/admin/noticias" className="button small">
              Gerenciar Notícias
            </Link>
            <Link href="/admin/institucional" className="button secondary small">
              Estrutura / LGPD / FAQ
            </Link>
          </div>
        </section>

        <section className="admin-card space-y-3">
          <div className="flex items-center gap-2 text-emerald-800">
            <MessageCircle size={20} aria-hidden />
            <h2 className="m-0">Atendimento ao Cidadão (LAI)</h2>
          </div>
          <p className="text-sm">
            Acompanhe prazos de resposta do e-SIC (20 dias + 10 prorrogáveis) e manifestações da
            Ouvidoria Regional.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link href="/admin/atendimento" className="button small">
              Responder Protocolos ({pendingRequests} pendente{pendingRequests === 1 ? "" : "s"})
            </Link>
            <Link href="/atendimento/estatisticas" className="button secondary small">
              Estatísticas Públicas
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
