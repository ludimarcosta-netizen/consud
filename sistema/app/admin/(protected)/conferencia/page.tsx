import Link from "next/link";
import { ArrowUpRight, CheckCircle2, XCircle } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { runPntpAudit } from "@/lib/pntp-audit";
import { formatDateTime } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AdminConferenciaPntpPage() {
  await requireUser();
  const audit = await runPntpAudit();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="eyebrow">CONTROLE INTERNO · ATRICON / TCM-GO</span>
          <h1 className="m-0">Conferência Automática PNTP</h1>
          <p className="mt-1 mb-0 text-sm">
            Auditoria em tempo real dos requisitos legais e da série histórica publicada no banco.
          </p>
        </div>
        <Link href="/transparencia/criterios" target="_blank" className="button secondary">
          Ver página pública <ArrowUpRight size={15} aria-hidden />
        </Link>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card">
          <small>Pontuação Geral</small>
          <strong className="tabular">{audit.overallPercent}%</strong>
          <span>
            {audit.compliantCriteria}/{audit.totalCriteria} critérios
          </span>
        </div>
        <div className="kpi-card">
          <small>Selo Estimado</small>
          <strong>{audit.sealEstimate}</strong>
          <span>Critério Radar PNTP</span>
        </div>
        <div className="kpi-card">
          <small>Essenciais</small>
          <strong className="tabular">
            {audit.essentialCompliant}/{audit.essentialTotal}
          </strong>
          <span>Condição eliminatória</span>
        </div>
        <div className="kpi-card">
          <small>Última Varredura</small>
          <strong className="text-base">{formatDateTime(audit.checkedAt)}</strong>
          <span>Verificação direta no banco</span>
        </div>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Critério</th>
              <th>Dimensão</th>
              <th>Nível</th>
              <th>Evidência Verificada</th>
              <th>Resultado</th>
              <th>Gerenciar</th>
            </tr>
          </thead>
          <tbody>
            {audit.criteria.map((c) => (
              <tr key={c.id}>
                <td className="tabular font-bold">{c.id}</td>
                <td>{c.dimension}</td>
                <td>
                  <span className="badge blue">{c.level}</span>
                </td>
                <td>
                  <strong className="block text-slate-900">{c.title}</strong>
                  <small className="text-xs text-slate-600">{c.evidence}</small>
                </td>
                <td>
                  {c.compliant ? (
                    <span className="inline-flex items-center gap-1 font-bold text-emerald-800">
                      <CheckCircle2 size={16} aria-hidden /> Conforme
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-bold text-red-700">
                      <XCircle size={16} aria-hidden /> Pendente
                    </span>
                  )}
                </td>
                <td>
                  <Link href={c.href} className="text-link">
                    Conferir <ArrowUpRight size={14} aria-hidden />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
