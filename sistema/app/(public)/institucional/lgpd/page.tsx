import Link from "next/link";
import { Mail, Phone, ShieldCheck, UserCheck } from "lucide-react";
import { listInstitutionalItems } from "@/lib/queries";

export const metadata = {
  title: "LGPD e Privacidade de Dados",
};

export const dynamic = "force-dynamic";

export default async function LgpdPage() {
  const items = await listInstitutionalItems("lgpd");

  return (
    <main id="conteudo" className="container pb-14">
      <div className="breadcrumb">
        <Link href="/">Início</Link> / <Link href="/institucional">Institucional</Link> /{" "}
        <span>LGPD e Privacidade</span>
      </div>

      <span className="eyebrow">LEI FEDERAL Nº 13.709/2018 (LGPD) · LEI Nº 14.129/2021</span>
      <h1>Proteção de Dados Pessoais (LGPD) e Encarregado</h1>
      <p className="max-w-3xl text-base">
        Informações oficiais sobre o Encarregado pelo Tratamento de Dados Pessoais (DPO), canal de
        atendimento aos titulares e diretrizes de privacidade do CONSUD GOIÁS.
      </p>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {items.map((item) => (
          <article key={item.id} className="admin-card space-y-3">
            <div className="flex items-center gap-2 text-emerald-800">
              <ShieldCheck size={20} aria-hidden />
              <span className="text-xs font-bold uppercase tracking-wider">{item.subtitle}</span>
            </div>
            <h2 className="m-0 text-xl">{item.title}</h2>
            <p className="text-sm leading-relaxed">{item.content}</p>
            {(item.contactName || item.contactEmail || item.contactPhone) && (
              <div className="space-y-2 border-t border-slate-200 pt-3 text-sm">
                {item.contactName && (
                  <div className="flex items-center gap-2 font-semibold text-slate-900">
                    <UserCheck size={16} aria-hidden /> {item.contactName}
                  </div>
                )}
                {item.contactEmail && (
                  <div className="flex items-center gap-2">
                    <Mail size={15} aria-hidden />{" "}
                    <a href={`mailto:${item.contactEmail}`} className="underline">
                      {item.contactEmail}
                    </a>
                  </div>
                )}
                {item.contactPhone && (
                  <div className="flex items-center gap-2">
                    <Phone size={15} aria-hidden /> {item.contactPhone}
                  </div>
                )}
                {item.schedule && <div className="text-xs text-slate-600">{item.schedule}</div>}
              </div>
            )}
          </article>
        ))}
      </div>
    </main>
  );
}
