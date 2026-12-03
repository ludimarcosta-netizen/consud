"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Clock,
  Lock,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Search,
  X,
} from "lucide-react";
import { AccessibilityTools } from "./accessibility";

const navLinks = [
  { href: "/", label: "Início" },
  { href: "/transparencia", label: "Transparência" },
  { href: "/municipios", label: "Municípios" },
  { href: "/institucional", label: "Institucional" },
  { href: "/noticias", label: "Notícias" },
  { href: "/dados-abertos", label: "Dados Abertos" },
];

const footerLinks = [
  {
    title: "Consórcio e Gestão",
    links: [
      { href: "/institucional", label: "Estrutura e Quem é Quem" },
      { href: "/municipios", label: "Municípios Consorciados" },
      { href: "/transparencia/atos", label: "Estatuto e Protocolo de Intenções" },
      { href: "/noticias", label: "Notícias e Comunicados" },
      { href: "/perguntas-frequentes", label: "Perguntas Frequentes (FAQ)" },
    ],
  },
  {
    title: "Transparência e Controle",
    links: [
      { href: "/transparencia", label: "Portal da Transparência" },
      { href: "/transparencia/criterios", label: "Conformidade PNTP / TCM-GO" },
      { href: "/atendimento/e-sic", label: "e-SIC — Acesso à Informação" },
      { href: "/atendimento/ouvidoria", label: "Ouvidoria Regional" },
      { href: "/institucional/lgpd", label: "LGPD e Encarregado (DPO)" },
    ],
  },
];

export function ConsudBrand({ compact = false, admin = false }: { compact?: boolean; admin?: boolean }) {
  return (
    <Link
      href={admin ? "/admin" : "/"}
      className="brand"
      aria-label={admin ? "Início do painel administrativo" : "CONSUD GOIÁS — página inicial"}
    >
      <img
        src="/brand/logo-consud.svg"
        alt="CONSUD GOIÁS — Consórcio Intermunicipal de Saúde do Sudoeste de Goiás"
        width={compact ? 140 : 172}
        height={compact ? 46 : 56}
        className="brand-logo"
      />
      {!compact && (
        <span className="civic-brand-title">
          <span>Consórcio Intermunicipal de Saúde</span>
          <strong>CONSUD GOIÁS</strong>
        </span>
      )}
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  function isCurrent(href: string) {
    return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo principal
      </a>
      <div className="utility">
        <div className="container utility-inner">
          <div>
            <span className="utility-mobile-title">CONSUD GOIÁS · Sudoeste Goiano</span>
            <span className="utility-desktop-title">
              <strong>Consórcio Intermunicipal de Saúde do Sudoeste de Goiás</strong>
              <span>CNPJ 58.072.373/0001-58 · Sede em Jataí – GO</span>
            </span>
          </div>
          <div className="utility-links">
            <AccessibilityTools />
            <Link href="/atendimento/e-sic">e-SIC</Link>
            <Link href="/mapa-do-site">Mapa do site</Link>
            <Link href="/admin">
              <Lock size={13} aria-hidden /> Área Administrativa
            </Link>
          </div>
        </div>
      </div>

      <header className="civic-header">
        <div className="container civic-navigation">
          <ConsudBrand />

          <nav className="desktop-navigation" aria-label="Navegação principal">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isCurrent(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/atendimento" className="desktop-contact">
              <MessageCircle size={18} aria-hidden />
              Ouvidoria e e-SIC
            </Link>
          </nav>

          <div className="mobile-navigation">
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
            >
              {mobileOpen ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
              Menu
            </button>
            {mobileOpen && (
              <nav id="mobile-nav-menu" aria-label="Navegação móvel">
                {navLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isCurrent(item.href) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link href="/atendimento" onClick={() => setMobileOpen(false)}>
                  Ouvidoria e e-SIC
                </Link>
                <Link href="/admin" onClick={() => setMobileOpen(false)}>
                  Área Administrativa
                </Link>
              </nav>
            )}
          </div>
        </div>

        <div className="container civic-search-bar">
          <form action="/busca" role="search">
            <label className="sr-only" htmlFor="portal-global-search">
              Pesquisar no portal do CONSUD GOIÁS
            </label>
            <input
              id="portal-global-search"
              type="search"
              name="q"
              placeholder="Buscar licitações, rateio, receitas, notícias..."
              maxLength={100}
              required
            />
            <button type="submit" aria-label="Pesquisar no portal">
              <Search size={20} aria-hidden />
            </button>
          </form>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <ConsudBrand compact />
          <p className="mt-4 text-sm leading-relaxed">
            Associação Pública Interfederativa de Direito Público dedicada à gestão regionalizada da
            saúde e às compras públicas compartilhadas no Sudoeste de Goiás.
          </p>
          <p className="mt-2 text-xs text-slate-600">CNPJ: 58.072.373/0001-58</p>
        </div>

        <section className="footer-column" aria-labelledby="footer-sede">
          <h2 id="footer-sede">Sede Administrativa e Atendimento</h2>
          <ul className="footer-contact">
            <li>
              <MapPin size={17} aria-hidden />
              <span>
                Rua das Palmeiras, nº 460, Setor Sítios de Recreio Alvorada
                <br />
                Jataí – GO · CEP 75.806-385
              </span>
            </li>
            <li>
              <Clock size={17} aria-hidden />
              <span>Segunda a sexta, 8h às 12h e 13h30 às 17h30</span>
            </li>
            <li>
              <Phone size={17} aria-hidden />
              <a href="tel:+556436364100">(64) 3636-4100</a>
            </li>
            <li>
              <Mail size={17} aria-hidden />
              <a href="mailto:ouvidoria@consud.go.gov.br">ouvidoria@consud.go.gov.br</a>
            </li>
          </ul>
        </section>

        {footerLinks.map((group) => (
          <nav className="footer-column" key={group.title} aria-label={group.title}>
            <h2>{group.title}</h2>
            <ul className="footer-links">
              {group.links.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="footer-bottom">
        <div className="container">
          <span>
            CONSUD GOIÁS — Consórcio Intermunicipal de Saúde do Sudoeste de Goiás (Dados de
            demonstração)
          </span>
          <Link href="/transparencia/criterios" className="inline-flex items-center gap-1 underline">
            Conformidade PNTP / ATRICON / TCM-GO <ArrowUpRight size={14} aria-hidden />
          </Link>
        </div>
      </div>
    </footer>
  );
}
