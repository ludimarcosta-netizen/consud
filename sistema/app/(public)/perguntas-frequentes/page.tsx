import Link from "next/link";
import { listInstitutionalItems } from "@/lib/queries";

export const metadata = {
  title: "Perguntas Frequentes (FAQ)",
};

export const dynamic = "force-dynamic";

export default async function FaqPage() {
  const items = await listInstitutionalItems("faq");

  return (
    <main id="conteudo" className="container pb-14">
      <div className="breadcrumb">
        <Link href="/">Início</Link> / <span>Perguntas Frequentes</span>
      </div>

      <span className="eyebrow">LAI ART. 8º §1º VI · DÚVIDAS COMUNS</span>
      <h1>Perguntas Frequentes (FAQ)</h1>
      <p className="mb-6 max-w-3xl text-base">
        Esclarecimentos sobre o funcionamento do CONSUD GOIÁS, regulação de atendimentos pelo SUS,
        licitações compartilhadas e acesso às contas públicas.
      </p>

      <div className="max-w-4xl space-y-3">
        {items.map((faq) => (
          <details
            key={faq.id}
            className="rounded-xl border border-slate-200 bg-white p-5 open:border-sky-700"
          >
            <summary className="cursor-pointer font-bold text-slate-900">
              {faq.title}
            </summary>
            <p className="mt-3 mb-0 text-sm leading-relaxed text-slate-700">{faq.content}</p>
          </details>
        ))}
      </div>
    </main>
  );
}
