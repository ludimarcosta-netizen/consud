import Link from "next/link";
import { transparencyCatalog, type TransparencyModuleConfig } from "@/lib/transparency-catalog";

export const metadata = {
  title: "Mapa do Site",
};

export default function MapaDoSitePage() {
  const modules = Object.values(transparencyCatalog) as TransparencyModuleConfig[];

  return (
    <main id="conteudo" className="container pb-14">
      <div className="breadcrumb">
        <Link href="/">Início</Link> / <span>Mapa do Site</span>
      </div>

      <h1>Mapa do Portal CONSUD GOIÁS</h1>

      <div className="grid gap-6 md:grid-cols-3">
        <section className="admin-card">
          <h2>Institucional e Notícias</h2>
          <ul className="footer-links mt-3">
            <li>
              <Link href="/">Página Inicial</Link>
            </li>
            <li>
              <Link href="/institucional">Estrutura Organizacional (Quem é Quem)</Link>
            </li>
            <li>
              <Link href="/institucional/lgpd">LGPD e Encarregado de Dados (DPO)</Link>
            </li>
            <li>
              <Link href="/municipios">Municípios Consorciados</Link>
            </li>
            <li>
              <Link href="/noticias">Notícias e Comunicados</Link>
            </li>
            <li>
              <Link href="/perguntas-frequentes">Perguntas Frequentes (FAQ)</Link>
            </li>
          </ul>
        </section>

        <section className="admin-card">
          <h2>Portal da Transparência (12 Módulos)</h2>
          <ul className="footer-links mt-3">
            <li>
              <Link href="/transparencia">Hub da Transparência</Link>
            </li>
            <li>
              <Link href="/transparencia/criterios">Matriz PNTP / ATRICON / TCM-GO</Link>
            </li>
            <li>
              <Link href="/dados-abertos">Dados Abertos (CSV e JSON)</Link>
            </li>
            {modules.map((m) => (
              <li key={m.slug}>
                <Link href={`/transparencia/${m.slug}`}>{m.label}</Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="admin-card">
          <h2>Participação e Gestão</h2>
          <ul className="footer-links mt-3">
            <li>
              <Link href="/atendimento">Central de Atendimento</Link>
            </li>
            <li>
              <Link href="/atendimento/e-sic">e-SIC — Acesso à Informação</Link>
            </li>
            <li>
              <Link href="/atendimento/ouvidoria">Ouvidoria Regional</Link>
            </li>
            <li>
              <Link href="/atendimento/consulta">Consultar Protocolo</Link>
            </li>
            <li>
              <Link href="/atendimento/estatisticas">Relatório Estatístico</Link>
            </li>
            <li>
              <Link href="/admin">Painel Administrativo</Link>
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
