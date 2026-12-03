"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  ClipboardCheck,
  FileSpreadsheet,
  FileText,
  Gavel,
  HeartPulse,
  Landmark,
  MessageCircle,
  Scale,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";

const profiles = {
  Municípios: [
    ["Contratos de Rateio", "/transparencia/rateio#consulta", Scale],
    ["Municípios Consorciados", "/municipios", Building2],
    ["Compras Compartilhadas", "/transparencia/licitacoes#consulta", Gavel],
    ["Atas de Assembleia", "/transparencia/atos#consulta", FileText],
    ["Prestação de Contas", "/transparencia/planejamento#consulta", FileSpreadsheet],
    ["Estrutura e Contatos", "/institucional", Landmark],
  ],
  Cidadão: [
    ["Saúde Regional (Rede)", "/transparencia/saude#consulta", HeartPulse],
    ["e-SIC (Acesso à Informação)", "/atendimento/e-sic", FileText],
    ["Ouvidoria Regional", "/atendimento/ouvidoria", MessageCircle],
    ["Consultar Protocolo", "/atendimento/consulta", ClipboardCheck],
    ["Perguntas Frequentes", "/perguntas-frequentes", Landmark],
    ["LGPD e Privacidade", "/institucional/lgpd", ShieldCheck],
  ],
  Fornecedores: [
    ["Licitações e Pregões SRP", "/transparencia/licitacoes#consulta", Gavel],
    ["Credenciamentos de Saúde", "/transparencia/saude#consulta", HeartPulse],
    ["Contratos e Atas SRP", "/transparencia/contratos#consulta", FileText],
    ["Pagamentos / Ordem", "/transparencia/despesas#consulta", Wallet],
    ["Plano de Contratações", "/transparencia/planejamento#consulta", FileSpreadsheet],
    ["Dados Abertos API", "/dados-abertos", Landmark],
  ],
  Controle: [
    ["Matriz PNTP / TCM-GO", "/transparencia/criterios", ClipboardCheck],
    ["Receitas e Repasses", "/transparencia/receitas#consulta", Wallet],
    ["Despesas e Empenhos", "/transparencia/despesas#consulta", FileSpreadsheet],
    ["Pessoal e Folha", "/transparencia/servidores#consulta", Users],
    ["Diárias e Passagens", "/transparencia/diarias#consulta", FileText],
    ["Estatísticas e-SIC", "/atendimento/estatisticas", ShieldCheck],
  ],
} as const;

export function AudienceServices() {
  const [profile, setProfile] = useState<keyof typeof profiles>("Municípios");

  return (
    <div className="audience-services">
      <div className="civic-shortcuts">
        <Link href="/transparencia">
          <ShieldCheck size={24} aria-hidden />
          <span>Transparência</span>
        </Link>
        <Link href="/transparencia/rateio#consulta">
          <Scale size={24} aria-hidden />
          <span>Rateio</span>
        </Link>
        <Link href="/transparencia/licitacoes#consulta">
          <Gavel size={24} aria-hidden />
          <span>Licitações</span>
        </Link>
        <Link href="/atendimento">
          <MessageCircle size={24} aria-hidden />
          <span>Ouvidoria e e-SIC</span>
        </Link>
      </div>

      <div className="audience-tabs" role="tablist" aria-label="Acessos por perfil de público">
        {(Object.keys(profiles) as (keyof typeof profiles)[]).map((label) => (
          <button
            key={label}
            type="button"
            role="tab"
            id={`tab-${label}`}
            aria-selected={profile === label}
            onClick={() => setProfile(label)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="audience-links" role="tabpanel" aria-labelledby={`tab-${profile}`}>
        {profiles[profile].map(([label, href, Icon]) => (
          <Link key={label} href={href}>
            <Icon size={22} aria-hidden />
            <span>{label}</span>
          </Link>
        ))}
      </div>

      <Link className="audience-all" href="/transparencia">
        Explorar todos os módulos da Transparência <ArrowUpRight size={16} aria-hidden />
      </Link>
    </div>
  );
}
