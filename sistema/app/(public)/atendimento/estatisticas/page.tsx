import Link from "next/link";
import { getAtendimentoStats } from "@/lib/queries";
import { requestStatusLabels } from "@/lib/domain";

export const metadata = {
  title: "Relatório Estatístico de e-SIC e Ouvidoria",
};

export const dynamic = "force-dynamic";

export default async function AtendimentoEstatisticasPage() {
  const stats = await getAtendimentoStats();
  const totalRequests = stats.byChannel.reduce((acc, c) => acc + c.total, 0);
  const totalResolved = stats.byChannel.reduce((acc, c) => acc + c.resolved, 0);
  const totalPending = stats.byChannel.reduce((acc, c) => acc + c.pending, 0);

  return (
    <main id="conteudo" className="container pb-14">
      <div className="breadcrumb">
        <Link href="/">Início</Link> / <Link href="/atendimento">Atendimento</Link> /{" "}
        <span>Estatísticas</span>
      </div>

      <span className="eyebrow">LEI Nº 12.527/2011 ART. 30 · PNTP SIC/OUVIDORIA</span>
      <h1>Relatório Estatístico de e-SIC e Ouvidoria</h1>
      <p className="max-w-3xl text-base">
        Consolidado público em tempo real das solicitações recebidas e atendidas pelo CONSUD GOIÁS.
      </p>

      <div className="kpi-grid my-6">
        <div className="kpi-card">
          <small>Total de Protocolos</small>
          <strong className="tabular">{totalRequests}</strong>
          <span>e-SIC + Ouvidoria</span>
        </div>
        <div className="kpi-card">
          <small>Atendidos / Encerrados</small>
          <strong className="tabular">{totalResolved}</strong>
          <span>Com resposta oficial publicada</span>
        </div>
        <div className="kpi-card">
          <small>Em Tramitação</small>
          <strong className="tabular">{totalPending}</strong>
          <span>Dentro do prazo legal</span>
        </div>
        <div className="kpi-card">
          <small>Taxa de Resolução</small>
          <strong className="tabular">
            {totalRequests ? Math.round((totalResolved / totalRequests) * 100) : 100}%
          </strong>
          <span>Indicador de atendimento</span>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="admin-card">
          <h2>Por Canal</h2>
          <div className="table-wrap mt-3">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Canal</th>
                  <th>Recebidos</th>
                  <th>Atendidos</th>
                  <th>Em análise</th>
                </tr>
              </thead>
              <tbody>
                {stats.byChannel.map((row) => (
                  <tr key={row.channel}>
                    <td className="font-bold uppercase">{row.channel}</td>
                    <td className="tabular">{row.total}</td>
                    <td className="tabular">{row.resolved}</td>
                    <td className="tabular">{row.pending}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="admin-card">
          <h2>Por Situação</h2>
          <div className="table-wrap mt-3">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Situação</th>
                  <th>Quantidade</th>
                </tr>
              </thead>
              <tbody>
                {stats.byStatus.map((row) => (
                  <tr key={row.status}>
                    <td>{requestStatusLabels[row.status] || row.status}</td>
                    <td className="tabular font-bold">{row.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
