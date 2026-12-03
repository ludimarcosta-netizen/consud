import Link from "next/link";
import { AtendimentoForm } from "@/components/atendimento-form";

export const metadata = {
  title: "Ouvidoria Regional",
};

export default function OuvidoriaPage() {
  return (
    <main id="conteudo" className="container pb-14">
      <div className="breadcrumb">
        <Link href="/">Início</Link> / <Link href="/atendimento">Atendimento</Link> /{" "}
        <span>Ouvidoria</span>
      </div>

      <span className="eyebrow">LEI FEDERAL Nº 13.460/2017 · PARTICIPAÇÃO CIDADÃ</span>
      <h1>Ouvidoria Regional do CONSUD GOIÁS</h1>
      <p className="mb-6 max-w-3xl text-base">
        Envie solicitações, reclamações, denúncias, sugestões ou elogios. É possível optar pelo
        registro anônimo quando desejar sigilo total de identificação.
      </p>

      <AtendimentoForm
        channel="ouvidoria"
        types={["Solicitação", "Sugestão", "Elogio", "Reclamação", "Denúncia"]}
      />
    </main>
  );
}
