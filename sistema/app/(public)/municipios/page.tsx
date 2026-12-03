import Link from "next/link";
import { ArrowUpRight, Building2, CheckCircle2, Clock } from "lucide-react";
import { listMunicipalities } from "@/lib/queries";
import { formatCurrency, formatInteger } from "@/lib/format";

export const metadata = {
  title: "Municípios Consorciados",
};

export const dynamic = "force-dynamic";

export default async function MunicipiosPage() {
  const municipalities = await listMunicipalities();
  const totalPop = municipalities.reduce((sum, m) => sum + m.population, 0);
  const totalRateio = municipalities.reduce((sum, m) => sum + m.annualRateio, 0);

  return (
    <main id="conteudo" className="container pb-14">
      <div className="breadcrumb">
        <Link href="/">Início</Link> / <span>Municípios Consorciados</span>
      </div>

      <span className="eyebrow">LEI FEDERAL Nº 11.107/2005 · SUDOESTE DE GOIÁS</span>
      <h1>Municípios Consorciados e Leis Ratificadoras</h1>
      <p className="max-w-3xl text-base">
        Relação dos municípios integrantes do CONSUD GOIÁS, com identificação dos respectivos chefes
        do Executivo, leis municipais de ratificação do Protocolo de Intenções e valores pactuados
        nos Contratos de Rateio.
      </p>

      <div className="kpi-grid my-6">
        <div className="kpi-card">
          <small>Municípios Listados</small>
          <strong className="tabular">{municipalities.length}</strong>
          <span>Região Sudoeste Goiano</span>
        </div>
        <div className="kpi-card">
          <small>População Abrangida</small>
          <strong className="tabular">{formatInteger(totalPop)}</strong>
          <span>Estimativa regional IBGE</span>
        </div>
        <div className="kpi-card">
          <small>Rateio Anual Consolidado</small>
          <strong className="tabular">{formatCurrency(totalRateio)}</strong>
          <span>Custeio e ações regionais</span>
        </div>
        <div className="kpi-card">
          <small>Contratos de Rateio</small>
          <strong>Publicado</strong>
          <Link href="/transparencia/rateio" className="text-link mt-1 text-xs">
            Consultar execução <ArrowUpRight size={13} aria-hidden />
          </Link>
        </div>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Município</th>
              <th>Código IBGE</th>
              <th>Representação / Prefeitura</th>
              <th>Lei Ratificadora</th>
              <th>População</th>
              <th>Rateio Anual</th>
              <th>Situação</th>
            </tr>
          </thead>
          <tbody>
            {municipalities.map((m) => (
              <tr key={m.id}>
                <td>
                  <div className="flex items-center gap-2 font-bold text-slate-900">
                    <Building2 size={16} className="text-emerald-800" aria-hidden />
                    {m.name}
                  </div>
                </td>
                <td className="tabular">{m.ibgeCode}</td>
                <td>{m.mayorName}</td>
                <td className="font-medium">{m.ratificationLaw}</td>
                <td className="tabular">{formatInteger(m.population)}</td>
                <td className="tabular font-semibold text-emerald-900">
                  {formatCurrency(m.annualRateio)}
                </td>
                <td>
                  {m.status === "ativo" ? (
                    <span className="badge">
                      <CheckCircle2 size={13} aria-hidden /> Consorciado Ativo
                    </span>
                  ) : (
                    <span className="badge warn">
                      <Clock size={13} aria-hidden /> Em Adesão
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
