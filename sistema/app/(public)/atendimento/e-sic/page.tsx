import Link from "next/link";
import { AtendimentoForm } from "@/components/atendimento-form";

export const metadata = {
  title: "e-SIC — Pedido de Acesso à Informação",
};

export default function EsicPage() {
  return (
    <main id="conteudo" className="container pb-14">
      <div className="breadcrumb">
        <Link href="/">Início</Link> / <Link href="/atendimento">Atendimento</Link> /{" "}
        <span>e-SIC</span>
      </div>

      <span className="eyebrow">LEI FEDERAL Nº 12.527/2011 · TRANSPARÊNCIA PASSIVA</span>
      <h1>e-SIC — Solicitar Acesso à Informação</h1>
      <p className="mb-6 max-w-3xl text-base">
        Preencha o formulário abaixo para registrar pedido oficial de acesso à informação. Você
        receberá imediatamente um número de protocolo e código de acompanhamento.
      </p>

      <AtendimentoForm
        channel="esic"
        types={[
          "Pedido de Informação",
          "Cópia de Processo / Contrato",
          "Recurso de 1ª Instância",
        ]}
      />
    </main>
  );
}
