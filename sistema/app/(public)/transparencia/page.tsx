import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { TransparencyBrowser } from "@/components/transparency-browser";
import { getTransparencyDirectory } from "@/lib/transparency-catalog";
import { runPntpAudit } from "@/lib/pntp-audit";

export const metadata = {
  title: "Portal da Transparência",
  description:
    "Portal da Transparência do CONSUD GOIÁS estruturado segundo a Lei nº 11.107/2005, LRF, LAI, Lei nº 14.133/2021 e Matriz PNTP/ATRICON/TCM-GO.",
};

export const dynamic = "force-dynamic";

export default async function TransparenciaHubPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; categoria?: string }>;
}) {
  const [{ q, categoria }, pntp] = await Promise.all([searchParams, runPntpAudit()]);
  const items = getTransparencyDirectory();

  return (
    <main id="conteudo" className="container pb-14">
      <div className="breadcrumb">
        <Link href="/">Início</Link> / <span>Portal da Transparência</span>
      </div>

      <div className="mb-8 border-b border-slate-200 pb-6">
        <span className="eyebrow">CONSUD GOIÁS · ACESSO LIVRE SEM CADASTRO</span>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1>Portal da Transparência</h1>
            <p className="m-0 max-w-3xl text-base">
              Consulte receitas, despesas, contratos de rateio, licitações compartilhadas, folhas de
              pessoal, atos constitutivos e rede de saúde conforme os critérios do PNTP / ATRICON e
              TCM-GO.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/dados-abertos" className="button secondary small">
              Dados Abertos (CSV/JSON) <ArrowUpRight size={15} aria-hidden />
            </Link>
            <Link href="/transparencia/criterios" className="button small">
              Selo Estimado: {pntp.sealEstimate} ({pntp.overallPercent}%)
            </Link>
          </div>
        </div>
      </div>

      <TransparencyBrowser
        items={items}
        initialQuery={(q || "").slice(0, 100)}
        initialCategory={categoria || ""}
      />

      <section className="notice info mt-10">
        <ShieldCheck size={28} className="text-sky-700" aria-hidden />
        <div className="flex-1">
          <strong>Não encontrou a informação desejada na transparência ativa?</strong>
          <p>
            Qualquer cidadão ou entidade pode protocolar um pedido formal pelo Serviço de Informação
            ao Cidadão (e-SIC) sem necessidade de justificativa, com prazo legal de resposta de até
            20 dias (prorrogáveis por mais 10).
          </p>
        </div>
        <Link href="/atendimento/e-sic" className="button small">
          Solicitar via e-SIC <ArrowUpRight size={15} aria-hidden />
        </Link>
      </section>
    </main>
  );
}
