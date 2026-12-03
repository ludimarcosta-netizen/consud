import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone, UserCheck } from "lucide-react";
import { listInstitutionalItems } from "@/lib/queries";

export const metadata = {
  title: "Institucional e Estrutura Organizacional",
};

export const dynamic = "force-dynamic";

export default async function InstitucionalPage() {
  const items = await listInstitutionalItems("estrutura");

  return (
    <main id="conteudo" className="container pb-14">
      <div className="breadcrumb">
        <Link href="/">Início</Link> / <span>Institucional</span>
      </div>

      <span className="eyebrow">QUEM É QUEM · GOVERNANÇA INTERFEDERATIVA</span>
      <h1>Estrutura Organizacional e Institucional</h1>
      <p className="max-w-3xl text-base">
        O <strong>CONSUD GOIÁS — Consórcio Intermunicipal de Saúde do Sudoeste de Goiás</strong>{" "}
        (CNPJ 58.072.373/0001-58) é constituído sob a forma de associação pública interfederativa
        de direito público, com sede administrativa em Jataí – GO.
      </p>

      <div className="my-6 flex flex-wrap gap-3">
        <Link href="/transparencia/atos" className="button small">
          Estatuto, Protocolo de Intenções e Atas <ArrowUpRight size={15} aria-hidden />
        </Link>
        <Link href="/institucional/lgpd" className="button secondary small">
          Encarregado de Dados (DPO / LGPD)
        </Link>
        <Link href="/municipios" className="button secondary small">
          Municípios Consorciados
        </Link>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {items.map((item) => (
          <article key={item.id} className="admin-card space-y-3">
            <div>
              <span className="badge blue mb-2">{item.subtitle}</span>
              <h2 className="m-0 text-xl">{item.title}</h2>
            </div>
            <p className="text-sm leading-relaxed">{item.content}</p>
            <div className="space-y-2 border-t border-slate-200 pt-3 text-sm">
              {item.contactName && (
                <div className="flex items-center gap-2 font-semibold text-slate-900">
                  <UserCheck size={16} className="text-emerald-800" aria-hidden />
                  <span>
                    {item.contactName}
                    {item.contactRole ? ` · ${item.contactRole}` : ""}
                  </span>
                </div>
              )}
              {item.contactEmail && (
                <div className="flex items-center gap-2 text-slate-700">
                  <Mail size={15} className="text-sky-700" aria-hidden />
                  <a href={`mailto:${item.contactEmail}`} className="underline">
                    {item.contactEmail}
                  </a>
                </div>
              )}
              {item.contactPhone && (
                <div className="flex items-center gap-2 text-slate-700">
                  <Phone size={15} className="text-sky-700" aria-hidden />
                  <span>{item.contactPhone}</span>
                </div>
              )}
              {item.address && (
                <div className="flex items-start gap-2 text-slate-700">
                  <MapPin size={15} className="mt-0.5 text-sky-700" aria-hidden />
                  <span>{item.address}</span>
                </div>
              )}
              {item.schedule && (
                <div className="flex items-center gap-2 text-slate-700">
                  <Clock size={15} className="text-sky-700" aria-hidden />
                  <span>{item.schedule}</span>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
