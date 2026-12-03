import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  Clock,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Search,
} from "lucide-react";

export const metadata = {
  title: "e-SIC, Ouvidoria e Carta de Serviços",
};

export default function AtendimentoHubPage() {
  return (
    <main id="conteudo" className="container pb-14">
      <div className="breadcrumb">
        <Link href="/">Início</Link> / <span>Ouvidoria e e-SIC</span>
      </div>

      <span className="eyebrow">LEI Nº 12.527/2011 (LAI) · LEI Nº 13.460/2017</span>
      <h1>Central de Atendimento ao Cidadão (e-SIC e Ouvidoria)</h1>
      <p className="max-w-3xl text-base">
        Canais oficiais para pedidos de acesso à informação, reclamações, denúncias, elogios,
        sugestões e acompanhamento de protocolos junto ao CONSUD GOIÁS.
      </p>

      <div className="my-6 grid gap-5 md:grid-cols-2">
        <article className="admin-card flex flex-col justify-between gap-4">
          <div>
            <span className="badge mb-2">Transparência Passiva · LAI</span>
            <h2>e-SIC — Serviço de Informação ao Cidadão</h2>
            <p className="text-sm">
              Solicite documentos, relatórios ou informações públicas específicas do consórcio. O
              atendimento ocorre em até 20 dias corridos, prorrogáveis por mais 10 mediante
              justificativa.
            </p>
          </div>
          <Link href="/atendimento/e-sic" className="button w-fit">
            Registrar pedido no e-SIC <ArrowUpRight size={16} aria-hidden />
          </Link>
        </article>

        <article className="admin-card flex flex-col justify-between gap-4">
          <div>
            <span className="badge blue mb-2">Participação Social · Lei 13.460/2017</span>
            <h2>Ouvidoria Regional de Saúde</h2>
            <p className="text-sm">
              Envie elogios, sugestões, solicitações, reclamações ou denúncias (inclusive de forma
              anônima) sobre os serviços regionais coordenados pelo consórcio.
            </p>
          </div>
          <Link href="/atendimento/ouvidoria" className="button w-fit">
            Abrir manifestação na Ouvidoria <ArrowUpRight size={16} aria-hidden />
          </Link>
        </article>

        <article className="admin-card flex flex-col justify-between gap-4">
          <div>
            <Search size={24} className="mb-2 text-sky-700" aria-hidden />
            <h2>Consultar Protocolo</h2>
            <p className="text-sm">
              Acompanhe o andamento, prazos e respostas oficiais usando o número do protocolo e o
              código de acompanhamento gerados no registro.
            </p>
          </div>
          <Link href="/atendimento/consulta" className="button secondary w-fit">
            Consultar protocolo <ArrowUpRight size={16} aria-hidden />
          </Link>
        </article>

        <article className="admin-card flex flex-col justify-between gap-4">
          <div>
            <BarChart3 size={24} className="mb-2 text-emerald-800" aria-hidden />
            <h2>Relatório Estatístico Público</h2>
            <p className="text-sm">
              Consulte as estatísticas consolidadas de demandas recebidas, atendidas e pendentes no
              e-SIC e na Ouvidoria conforme exigência do PNTP e da LAI (Art. 30).
            </p>
          </div>
          <Link href="/atendimento/estatisticas" className="button secondary w-fit">
            Ver estatísticas <ArrowUpRight size={16} aria-hidden />
          </Link>
        </article>
      </div>

      <section className="admin-card space-y-3">
        <div className="flex items-center gap-2 text-emerald-900">
          <FileText size={20} aria-hidden />
          <h2 className="m-0">Carta de Serviços e Atendimento Presencial (SIC Físico)</h2>
        </div>
        <div className="grid gap-4 pt-2 text-sm md:grid-cols-3">
          <div className="flex items-start gap-2">
            <MapPin size={17} className="mt-0.5 text-sky-700" aria-hidden />
            <span>
              <strong>Endereço:</strong> Rua das Palmeiras, nº 460, Setor Sítios de Recreio Alvorada,
              Jataí – GO, CEP 75.806-385
            </span>
          </div>
          <div className="flex items-start gap-2">
            <Clock size={17} className="mt-0.5 text-sky-700" aria-hidden />
            <span>
              <strong>Horário:</strong> Segunda a sexta-feira, 8h às 12h e 13h30 às 17h30
            </span>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Phone size={16} className="text-sky-700" aria-hidden />
              <span>(64) 3636-4100</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={16} className="text-sky-700" aria-hidden />
              <span>ouvidoria@consud.go.gov.br</span>
            </div>
            <div className="flex items-center gap-2">
              <MessageCircle size={16} className="text-sky-700" aria-hidden />
              <Link href="/perguntas-frequentes" className="underline">
                Perguntas Frequentes
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
