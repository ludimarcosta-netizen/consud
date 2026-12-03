import Link from "next/link";
import { AtendimentoConsulta } from "@/components/atendimento-consulta";

export const metadata = {
  title: "Consultar Protocolo",
};

export default function ConsultaProtocoloPage() {
  return (
    <main id="conteudo" className="container pb-14">
      <div className="breadcrumb">
        <Link href="/">Início</Link> / <Link href="/atendimento">Atendimento</Link> /{" "}
        <span>Consultar Protocolo</span>
      </div>

      <span className="eyebrow">ACOMPANHAMENTO EM TEMPO REAL</span>
      <h1>Consultar Protocolo (e-SIC e Ouvidoria)</h1>
      <p className="mb-6 max-w-3xl text-base">
        Informe o número do protocolo e o código de 6 dígitos gerados no envio. Para testar com um
        registro de demonstração, utilize <code>CONSUD-2026-0001</code> e código{" "}
        <code>849201</code>.
      </p>

      <AtendimentoConsulta />
    </main>
  );
}
