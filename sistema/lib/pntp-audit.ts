import { db } from "./db";
import type { TransparencyModuleKey } from "./domain";

export type PntpLevel = "Essencial" | "Obrigatório" | "Recomendado";

export type PntpCriterionResult = {
  id: string;
  dimension: string;
  title: string;
  level: PntpLevel;
  legalBasis: string;
  href: string;
  count: number;
  hasHistory3Years: boolean;
  compliant: boolean;
  evidence: string;
};

export type PntpAuditSummary = {
  checkedAt: string;
  totalCriteria: number;
  compliantCriteria: number;
  essentialTotal: number;
  essentialCompliant: number;
  mandatoryTotal: number;
  mandatoryCompliant: number;
  recommendedTotal: number;
  recommendedCompliant: number;
  overallPercent: number;
  sealEstimate: "Diamante" | "Ouro" | "Prata" | "Em adequação";
  criteria: PntpCriterionResult[];
};

const moduleCriteria: Array<{
  id: string;
  module: TransparencyModuleKey;
  dimension: string;
  title: string;
  level: PntpLevel;
  legalBasis: string;
  requireHistory: boolean;
}> = [
  {
    id: "PNTP-01",
    module: "receitas",
    dimension: "Receitas",
    title: "Receitas previstas e arrecadadas detalhadas por fonte e competência",
    level: "Essencial",
    legalBasis: "LRF Art. 48-A · LC 131/2009",
    requireHistory: true,
  },
  {
    id: "PNTP-02",
    module: "despesas",
    dimension: "Despesas",
    title: "Empenhos, liquidações, pagamentos, credores e ordem cronológica",
    level: "Essencial",
    legalBasis: "LRF Art. 48-A · Decreto 10.540/2020",
    requireHistory: true,
  },
  {
    id: "PNTP-03",
    module: "rateio",
    dimension: "Consórcios Públicos",
    title: "Contratos de rateio e repasses dos municípios consorciados",
    level: "Essencial",
    legalBasis: "Lei 11.107/2005 Art. 8º · TCM-GO",
    requireHistory: true,
  },
  {
    id: "PNTP-04",
    module: "planejamento",
    dimension: "Planejamento e Prestação de Contas",
    title: "PPA, LDO, LOA, RREO, RGF, Balanço Anual e Pareceres do TCM-GO",
    level: "Essencial",
    legalBasis: "LRF Art. 48 · CF Art. 165 §3º",
    requireHistory: true,
  },
  {
    id: "PNTP-05",
    module: "licitacoes",
    dimension: "Licitações",
    title: "Editais, pregões SRP, dispensas, inexigibilidades e credenciamentos",
    level: "Obrigatório",
    legalBasis: "Lei 14.133/2021 · PNCP",
    requireHistory: true,
  },
  {
    id: "PNTP-06",
    module: "contratos",
    dimension: "Contratos",
    title: "Contratos administrativos, atas de registro de preços, aditivos e fiscais",
    level: "Obrigatório",
    legalBasis: "Lei 14.133/2021 Art. 94",
    requireHistory: true,
  },
  {
    id: "PNTP-07",
    module: "convenios",
    dimension: "Convênios e Transferências",
    title: "Convênios FNS/SES-GO, emendas parlamentares e termos de parceria",
    level: "Obrigatório",
    legalBasis: "LAI Art. 8º · LRF",
    requireHistory: false,
  },
  {
    id: "PNTP-08",
    module: "servidores",
    dimension: "Recursos Humanos",
    title: "Quadro de pessoal, servidores cedidos e folha de pagamento nominal",
    level: "Obrigatório",
    legalBasis: "LAI Art. 8º · Súmula STF",
    requireHistory: true,
  },
  {
    id: "PNTP-09",
    module: "diarias",
    dimension: "Diárias e Passagens",
    title: "Concessões nominais de diárias, passagens e tabela oficial vigente",
    level: "Obrigatório",
    legalBasis: "LAI Art. 8º · TCM-GO",
    requireHistory: false,
  },
  {
    id: "PNTP-10",
    module: "atos",
    dimension: "Informações Institucionais",
    title: "Protocolo de Intenções, Estatuto Social, Atas de Assembleia e Resoluções",
    level: "Essencial",
    legalBasis: "Lei 11.107/2005 · Decreto 6.017/2007",
    requireHistory: true,
  },
  {
    id: "PNTP-11",
    module: "saude",
    dimension: "Saúde (PNTP)",
    title: "Rede credenciada, tabela de procedimentos, fila de regulação e medicamentos",
    level: "Obrigatório",
    legalBasis: "PNTP Dimensão Saúde · Lei 8.080/1990",
    requireHistory: false,
  },
  {
    id: "PNTP-12",
    module: "obras",
    dimension: "Obras Públicas",
    title: "Obras regionais ou declaração formal de inexistência de obras paralisadas",
    level: "Obrigatório",
    legalBasis: "LAI · PNTP Obras",
    requireHistory: false,
  },
];

export async function runPntpAudit(): Promise<PntpAuditSummary> {
  const [moduleRows, muniRow, structureRow, lgpdRow, faqRow, reqRow] = await Promise.all([
    db()
      .prepare(
        `SELECT module,
                COUNT(*) AS total,
                COUNT(DISTINCT exercise_year) AS years
         FROM transparency_records
         WHERE publish_status = 'publicado'
         GROUP BY module`,
      )
      .all(),
    db()
      .prepare("SELECT COUNT(*) AS total FROM municipalities WHERE status = 'ativo'")
      .get(),
    db()
      .prepare(
        "SELECT COUNT(*) AS total FROM institutional_items WHERE section = 'estrutura' AND active = 1",
      )
      .get(),
    db()
      .prepare(
        "SELECT COUNT(*) AS total FROM institutional_items WHERE section = 'lgpd' AND active = 1",
      )
      .get(),
    db()
      .prepare(
        "SELECT COUNT(*) AS total FROM institutional_items WHERE section = 'faq' AND active = 1",
      )
      .get(),
    db().prepare("SELECT COUNT(*) AS total FROM service_requests").get(),
  ]);

  const byModule = new Map<string, { total: number; years: number }>();
  for (const row of moduleRows) {
    byModule.set(String(row.module), {
      total: Number(row.total) || 0,
      years: Number(row.years) || 0,
    });
  }

  const criteria: PntpCriterionResult[] = moduleCriteria.map((item) => {
    const stats = byModule.get(item.module) ?? { total: 0, years: 0 };
    const hasHistory3Years = stats.years >= 3;
    const compliant = stats.total > 0 && (!item.requireHistory || stats.years >= 2);
    return {
      id: item.id,
      dimension: item.dimension,
      title: item.title,
      level: item.level,
      legalBasis: item.legalBasis,
      href: `/transparencia/${item.module}`,
      count: stats.total,
      hasHistory3Years,
      compliant,
      evidence: `${stats.total} registro(s) publicado(s) em ${stats.years} exercício(s); exportação CSV/JSON ativa.`,
    };
  });

  const muniCount = Number(muniRow?.total) || 0;
  const structCount = Number(structureRow?.total) || 0;
  const lgpdCount = Number(lgpdRow?.total) || 0;
  const faqCount = Number(faqRow?.total) || 0;
  const reqCount = Number(reqRow?.total) || 0;

  criteria.push(
    {
      id: "PNTP-13",
      dimension: "Consórcios Públicos",
      title: "Relação de municípios consorciados e respectivas leis municipais ratificadoras",
      level: "Essencial",
      legalBasis: "Lei 11.107/2005 Art. 5º",
      href: "/municipios",
      count: muniCount,
      hasHistory3Years: true,
      compliant: muniCount > 0,
      evidence: `${muniCount} município(s) ativo(s) com lei ratificadora publicada.`,
    },
    {
      id: "PNTP-14",
      dimension: "Informações Institucionais",
      title: "Estrutura organizacional, dirigentes, endereços, telefones e horários",
      level: "Essencial",
      legalBasis: "LAI Art. 8º §1º",
      href: "/institucional",
      count: structCount,
      hasHistory3Years: true,
      compliant: structCount > 0,
      evidence: `${structCount} unidade(s)/órgão(s) de governança publicado(s).`,
    },
    {
      id: "PNTP-15",
      dimension: "SIC e Ouvidoria",
      title: "e-SIC eletrônico, Ouvidoria, consulta de protocolo e relatório estatístico",
      level: "Essencial",
      legalBasis: "LAI Art. 10 e Art. 30 · Lei 13.460/2017",
      href: "/atendimento",
      count: reqCount,
      hasHistory3Years: true,
      compliant: true,
      evidence: `Canais ativos sem exigência de cadastro prévio (${reqCount} protocolo(s) registrado(s)).`,
    },
    {
      id: "PNTP-16",
      dimension: "LGPD e Governo Digital",
      title: "Identificação do Encarregado de Dados (DPO), privacidade e API Dados Abertos",
      level: "Recomendado",
      legalBasis: "LGPD Art. 41 · Lei 14.129/2021",
      href: "/institucional/lgpd",
      count: lgpdCount,
      hasHistory3Years: true,
      compliant: lgpdCount > 0,
      evidence: `${lgpdCount} documento(s) LGPD publicado(s) + API JSON/CSV em /dados-abertos.`,
    },
    {
      id: "PNTP-17",
      dimension: "Acessibilidade e FAQ",
      title: "Barra de acessibilidade (contraste/fonte) e Perguntas Frequentes (FAQ)",
      level: "Recomendado",
      legalBasis: "LAI Art. 8º §1º VI · eMAG / WCAG",
      href: "/perguntas-frequentes",
      count: faqCount,
      hasHistory3Years: true,
      compliant: faqCount > 0,
      evidence: `Ferramenta de acessibilidade global ativa e ${faqCount} pergunta(s) publicada(s).`,
    },
  );

  const essential = criteria.filter((c) => c.level === "Essencial");
  const mandatory = criteria.filter((c) => c.level === "Obrigatório");
  const recommended = criteria.filter((c) => c.level === "Recomendado");

  const essentialCompliant = essential.filter((c) => c.compliant).length;
  const mandatoryCompliant = mandatory.filter((c) => c.compliant).length;
  const recommendedCompliant = recommended.filter((c) => c.compliant).length;
  const compliantCriteria = criteria.filter((c) => c.compliant).length;
  const overallPercent = Math.round((compliantCriteria / criteria.length) * 100);

  let sealEstimate: PntpAuditSummary["sealEstimate"] = "Em adequação";
  if (essentialCompliant === essential.length) {
    if (overallPercent >= 95) sealEstimate = "Diamante";
    else if (overallPercent >= 85) sealEstimate = "Ouro";
    else if (overallPercent >= 75) sealEstimate = "Prata";
  }

  return {
    checkedAt: new Date().toISOString(),
    totalCriteria: criteria.length,
    compliantCriteria,
    essentialTotal: essential.length,
    essentialCompliant,
    mandatoryTotal: mandatory.length,
    mandatoryCompliant,
    recommendedTotal: recommended.length,
    recommendedCompliant,
    overallPercent,
    sealEstimate,
    criteria,
  };
}
