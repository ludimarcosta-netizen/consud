import { requireRole } from "@/lib/auth";
import { listAuditLogs } from "@/lib/queries";
import { formatDateTime } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AdminAuditoriaPage() {
  await requireRole(["admin", "revisor"]);
  const logs = await listAuditLogs(150);

  return (
    <div className="space-y-6">
      <div>
        <span className="eyebrow">RASTREABILIDADE E SEGURANÇA</span>
        <h1 className="m-0">Trilha de Auditoria Administrativa</h1>
        <p className="mt-1 mb-0 text-sm">
          Registro cronológico das ações autenticadas no painel (logins, publicações, edições e
          respostas de protocolos).
        </p>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Data / Hora</th>
              <th>Responsável</th>
              <th>Ação</th>
              <th>Entidade</th>
              <th>Detalhes</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id}>
                <td className="tabular whitespace-nowrap text-xs">
                  {formatDateTime(log.createdAt)}
                </td>
                <td className="font-semibold text-slate-900">{log.actorName}</td>
                <td>
                  <span className="badge blue">{log.action}</span>
                </td>
                <td className="text-xs">
                  {log.entityType} ({log.entityId.slice(0, 12)})
                </td>
                <td className="text-xs text-slate-600">{log.detailsJson}</td>
              </tr>
            ))}
            {logs.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center text-sm text-slate-500">
                  Nenhum evento registrado até o momento.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
