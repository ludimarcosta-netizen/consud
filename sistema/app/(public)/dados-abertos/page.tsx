import Link from "next/link";
import { Download, FileJson } from "lucide-react";
import { transparencyCatalog, type TransparencyModuleConfig } from "@/lib/transparency-catalog";

export const metadata = {
  title: "Dados Abertos e API Pública",
};

export default function DadosAbertosPage() {
  const modules = Object.values(transparencyCatalog) as TransparencyModuleConfig[];

  return (
    <main id="conteudo" className="container pb-14">
      <div className="breadcrumb">
        <Link href="/">Início</Link> / <Link href="/transparencia">Transparência</Link> /{" "}
        <span>Dados Abertos</span>
      </div>

      <span className="eyebrow">LEI Nº 14.129/2021 (GOVERNO DIGITAL) · LAI ART. 8º §3º</span>
      <h1>Catálogo de Dados Abertos (CSV e JSON)</h1>
      <p className="max-w-3xl text-base">
        Todos os conjuntos de dados publicados no Portal da Transparência do CONSUD GOIÁS estão
        disponíveis gratuitamente em formatos abertos, não proprietários e legíveis por máquina, sem
        exigência de chave ou cadastro prévio.
      </p>

      <div className="notice info my-6">
        <div>
          <strong>Parâmetros suportados na API pública</strong>
          <p>
            <code>GET /api/dados/[modulo]?format=json|csv&amp;year=2026&amp;q=termo</code>
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {modules.map((mod) => (
          <article key={mod.slug} className="admin-card flex flex-col justify-between gap-4">
            <div>
              <span className="badge blue mb-2">{mod.pntpDimension}</span>
              <h2 className="text-lg">{mod.label}</h2>
              <p className="text-sm">{mod.description}</p>
              <small className="block text-xs text-slate-500">
                Endpoint: <code>/api/dados/{mod.slug}</code>
              </small>
            </div>
            <div className="flex flex-wrap gap-2">
              <a href={`/api/dados/${mod.slug}?format=csv`} className="button small">
                <Download size={14} aria-hidden /> Baixar CSV
              </a>
              <a
                href={`/api/dados/${mod.slug}?format=json`}
                target="_blank"
                rel="noopener noreferrer"
                className="button secondary small"
              >
                <FileJson size={14} aria-hidden /> Ver JSON
              </a>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
