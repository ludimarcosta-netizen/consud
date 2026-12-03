import Link from "next/link";
import { ArrowUpRight, CheckCircle2, XCircle } from "lucide-react";
import { runPntpAudit } from "@/lib/pntp-audit";
import { formatDateTime } from "@/lib/format";

export const metadata = {
  title: "Matriz PNTP / ATRICON / TCM-GO",
};

export const dynamic = "force-dynamic";

export default async function PntpCriteriosPage() {
  const audit = await runPntpAudit();

  return (
    <main id="conteudo" className="container pb-14">
      <div className="breadcrumb">
        <Link href="/">Início</Link> / <Link href="/transparencia">Transparência</Link> /{" "}
        <span>Matriz PNTP / TCM-GO</span>
      </div>

      <span className="eyebrow">PROGRAMA NACIONAL DE TRANSPARÊNCIA PÚBLICA</span>
      <h1>Matriz de Conformidade PNTP / ATRICON / TCM-GO</h1>
      <p className="max-w-3xl text-base">
        Verificação automática em tempo real sobre os dados publicados no banco do portal,
        considerando os requisitos específicos da Lei nº 11.107/2005 (Consórcios Públicos), LRF,
        LAI, Lei nº 14.133/2021, LGPD e Dimensão Saúde do PNTP.
      </p>

      <div className="kpi-grid my-6">
        <div className="kpi-card">
          <small>Índice Geral Calculado</small>
          <strong className="tabular">{audit.overallPercent}%</strong>
          <span>
            {audit.compliantCriteria} de {audit.totalCriteria} itens atendidos
          </span>
        </div>
        <div className="kpi-card">
          <small>Classificação Estimada</small>
          <strong>{audit.sealEstimate}</strong>
          <span>Critério Radar da Transparência</span>
        </div>
        <div className="kpi-card">
          <small>Critérios Essenciais</small>
          <strong className="tabular">
            {audit.essentialCompliant}/{audit.essentialTotal}
          </strong>
          <span>100% exigido para certificação</span>
        </div>
        <div className="kpi-card">
          <small>Obrigatórios e Recomendados</small>
          <strong className="tabular">
            {audit.mandatoryCompliant + audit.recommendedCompliant}/
            {audit.mandatoryTotal + audit.recommendedTotal}
          </strong>
          <span>Atualizado em {formatDateTime(audit.checkedAt)}</span>
        </div>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Código</th>
              <th>Dimensão</th>
              <th>Nível PNTP</th>
              <th>Critério Avaliado e Evidência</th>
              <th>Status</th>
              <th>Acesso</th>
            </tr>
          </thead>
          <tbody>
            {audit.criteria.map((item) => (
              <tr key={item.id}>
                <td className="tabular whitespace-nowrap font-bold">{item.id}</td>
                <td className="font-semibold text-slate-900">{item.dimension}</td>
                <td>
                  <span
                    className={`badge ${
                      item.level === "Essencial"
                        ? "danger"
                        : item.level === "Obrigatório"
                          ? "blue"
                          : "neutral"
                    }`}
                  >
                    {item.level}
                  </span>
                </td>
                <td>
                  <strong className="block text-slate-900">{item.title}</strong>
                  <small className="block text-xs text-slate-600">{item.legalBasis}</small>
                  <small className="mt-1 block text-xs text-emerald-900">{item.evidence}</small>
                </td>
                <td>
                  {item.compliant ? (
                    <span className="inline-flex items-center gap-1 font-bold text-emerald-800">
                      <CheckCircle2 size={16} aria-hidden /> Atendido
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-bold text-red-700">
                      <XCircle size={16} aria-hidden /> Pendente
                    </span>
                  )}
                </td>
                <td>
                  <Link href={item.href} className="text-link">
                    Abrir <ArrowUpRight size={14} aria-hidden />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
