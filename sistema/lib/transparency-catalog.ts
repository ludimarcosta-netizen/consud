import type { TransparencyModuleKey } from "./domain";

export type TransparencyModuleConfig = {
  slug: TransparencyModuleKey;
  label: string;
  shortLabel: string;
  pntpDimension: string;
  legalBasis: string;
  description: string;
  codeLabel: string;
  titleLabel: string;
  subtitleLabel: string;
  categoryLabel: string;
  plannedLabel: string;
  executedLabel: string;
  categories: string[];
  statuses: string[];
  metadataLabels: Record<string, string>;
};

export const transparencyCatalog: Record<TransparencyModuleKey, TransparencyModuleConfig> = {
  receitas: {
    slug: "receitas",
    label: "Receitas e Repasses",
    shortLabel: "Receitas",
    pntpDimension: "Receitas",
    legalBasis: "LRF Art. 48-A · LC 131/2009 · Lei 11.107/2005",
    description:
      "Previsão e arrecadação detalhada das receitas oriundas de contratos de rateio, transferências SUS e rendimentos financeiros.",
    codeLabel: "Código / Natureza",
    titleLabel: "Descrição da Receita",
    subtitleLabel: "Origem / Ente Pagador",
    categoryLabel: "Fonte de Recurso",
    plannedLabel: "Previsão Anual",
    executedLabel: "Arrecadado",
    categories: ["Rateio Intermunicipal", "Transferências SUS", "Convênios Estaduais", "Rendimentos"],
    statuses: ["Arrecadado", "Parcial", "Previsto"],
    metadataLabels: {
      rubrica: "Rubrica Orçamentária",
      fonte: "Fonte / Destinação",
      competencia: "Competência",
      banco: "Conta Bancária",
    },
  },
  despesas: {
    slug: "despesas",
    label: "Despesas, Empenhos e Pagamentos",
    shortLabel: "Despesas",
    pntpDimension: "Despesas",
    legalBasis: "LRF Art. 48-A · Decreto 10.540/2020 (SIAFIC)",
    description:
      "Execução orçamentária em tempo real com empenho, liquidação, pagamento, credor, elemento de despesa e ordem cronológica.",
    codeLabel: "Nº Empenho",
    titleLabel: "Objeto da Despesa",
    subtitleLabel: "Credor / Fornecedor",
    categoryLabel: "Grupo de Despesa",
    plannedLabel: "Empenhado",
    executedLabel: "Pago",
    categories: ["Serviços Médicos", "Medicamentos e Insumos", "Pessoal e Encargos", "Manutenção e TI"],
    statuses: ["Pago", "Liquidado", "Empenhado"],
    metadataLabels: {
      cnpj: "CNPJ / CPF Credor",
      processo: "Processo / Licitação",
      elemento: "Elemento de Despesa",
      ordemCronologica: "Ordem Cronológica",
    },
  },
  rateio: {
    slug: "rateio",
    label: "Contratos de Rateio e Programa",
    shortLabel: "Rateio",
    pntpDimension: "Consórcios Públicos",
    legalBasis: "Lei Federal nº 11.107/2005 Art. 8º · Decreto 6.017/2007",
    description:
      "Instrumentos financeiros firmados entre os municípios consorciados e o CONSUD GOIÁS para custeio administrativo e ações regionais de saúde.",
    codeLabel: "Nº Contrato Rateio",
    titleLabel: "Objeto do Rateio / Programa",
    subtitleLabel: "Município Consorciado",
    categoryLabel: "Modalidade",
    plannedLabel: "Valor Pactuado",
    executedLabel: "Repassado",
    categories: ["Custeio Administrativo", "Programa Saúde Regional", "Aporte de Investimento"],
    statuses: ["Vigente", "Adimplente", "Encerrado"],
    metadataLabels: {
      leiAutorizativa: "Lei Municipal Autorizativa",
      parcelas: "Parcelas Quitadas",
      vigencia: "Vigência",
      populacaoBase: "Critério de Rateio",
    },
  },
  licitacoes: {
    slug: "licitacoes",
    label: "Licitações e Compras Compartilhadas",
    shortLabel: "Licitações",
    pntpDimension: "Licitações",
    legalBasis: "Lei Federal nº 14.133/2021 · PNCP · TCM-GO",
    description:
      "Pregões eletrônicos de compras compartilhadas (SRP), credenciamentos de saúde, dispensas, inexigibilidades e avisos de edital.",
    codeLabel: "Nº Processo / Edital",
    titleLabel: "Objeto da Licitação",
    subtitleLabel: "Vencedor / Credenciado",
    categoryLabel: "Modalidade",
    plannedLabel: "Valor Estimado",
    executedLabel: "Valor Homologado",
    categories: [
      "Pregão Eletrônico SRP",
      "Credenciamento (Chamamento)",
      "Dispensa de Licitação",
      "Inexigibilidade",
    ],
    statuses: ["Homologado", "Em andamento", "Credenciamento Aberto", "Deserta / Fracassada"],
    metadataLabels: {
      criterioJulgamento: "Critério de Julgamento",
      pncpId: "Identificador PNCP",
      dataSessao: "Data da Sessão",
      pregoeiro: "Agente de Contratação",
    },
  },
  contratos: {
    slug: "contratos",
    label: "Contratos, Atas SRP e Aditivos",
    shortLabel: "Contratos",
    pntpDimension: "Contratos",
    legalBasis: "Lei 14.133/2021 Art. 94 · PNTP",
    description:
      "Contratos administrativos vigentes e encerrados, Atas de Registro de Preços (ARP), termos aditivos e fiscais designados.",
    codeLabel: "Nº Contrato / ARP",
    titleLabel: "Objeto Contratado",
    subtitleLabel: "Contratada",
    categoryLabel: "Instrumento",
    plannedLabel: "Valor Global",
    executedLabel: "Valor Executado",
    categories: ["Contrato Administrativo", "Ata de Registro de Preços", "Termo Aditivo", "Credenciamento"],
    statuses: ["Vigente", "Aditivado", "Encerrado"],
    metadataLabels: {
      cnpj: "CNPJ Contratada",
      fiscal: "Fiscal do Contrato",
      vigencia: "Vigência",
      processoOrigem: "Processo de Origem",
    },
  },
  convenios: {
    slug: "convenios",
    label: "Convênios, Emendas e Transferências",
    shortLabel: "Convênios",
    pntpDimension: "Convênios e Transferências",
    legalBasis: "LRF · LAI Art. 8º · PNTP",
    description:
      "Recursos recebidos da União (FNS/Ministério da Saúde), do Estado de Goiás (SES-GO) e emendas parlamentares destinadas ao consórcio.",
    codeLabel: "Nº Convênio / Emenda",
    titleLabel: "Objeto da Parceria / Recurso",
    subtitleLabel: "Concedente / Autor",
    categoryLabel: "Origem",
    plannedLabel: "Valor Pactuado",
    executedLabel: "Liberado / Aplicado",
    categories: ["Convênio Federal (FNS)", "Convênio Estadual (SES-GO)", "Emenda Parlamentar", "Acordo de Cooperação"],
    statuses: ["Em execução", "Prestação de Contas", "Concluído"],
    metadataLabels: {
      contrapartida: "Contrapartida",
      vigencia: "Vigência",
      planoTrabalho: "Plano de Trabalho",
      municipioBeneficiado: "Abrangência",
    },
  },
  servidores: {
    slug: "servidores",
    label: "Recursos Humanos e Folha de Pagamento",
    shortLabel: "Pessoal / Folha",
    pntpDimension: "Recursos Humanos",
    legalBasis: "LAI Art. 8º · Súmula STF · PNTP",
    description:
      "Quadro de empregados públicos, servidores cedidos pelos municípios consorciados, cargos comissionados e remuneração mensal.",
    codeLabel: "Matrícula",
    titleLabel: "Nome / Cargo",
    subtitleLabel: "Lotação / Vínculo",
    categoryLabel: "Vínculo",
    plannedLabel: "Remuneração Bruta",
    executedLabel: "Líquido Pago",
    categories: ["Emprego Público CLT", "Servidor Cedido", "Cargo em Comissão", "Estagiário"],
    statuses: ["Ativo", "Cedido com Ônus", "Afastado"],
    metadataLabels: {
      cargaHoraria: "Carga Horária",
      admissao: "Data de Admissão",
      atoNomeacao: "Ato / Portaria",
      competencia: "Competência",
    },
  },
  diarias: {
    slug: "diarias",
    label: "Diárias, Passagens e Tabela Oficial",
    shortLabel: "Diárias",
    pntpDimension: "Diárias e Passagens",
    legalBasis: "LAI Art. 8º · Resolução CONSUD · TCM-GO",
    description:
      "Concessão nominal de diárias e passagens a dirigentes e servidores em deslocamento institucional, com destino, motivo e valores.",
    codeLabel: "Nº Portaria / Ordem",
    titleLabel: "Motivo do Deslocamento",
    subtitleLabel: "Beneficiário / Cargo",
    categoryLabel: "Tipo",
    plannedLabel: "Qtd. / Referência",
    executedLabel: "Valor Pago",
    categories: ["Diária Estadual (Goiânia)", "Diária Interestadual (Brasília)", "Diária Regional", "Tabela de Valores"],
    statuses: ["Comprovada", "Paga", "Tabela Vigente"],
    metadataLabels: {
      destino: "Destino",
      periodo: "Período do Afastamento",
      quantidade: "Quantidade de Diárias",
      veiculo: "Meio de Transporte",
    },
  },
  planejamento: {
    slug: "planejamento",
    label: "Planejamento e Prestações de Contas",
    shortLabel: "Planejamento",
    pntpDimension: "Planejamento e Prestação de Contas",
    legalBasis: "LRF Art. 48 · Lei 11.107/2005 · TCM-GO",
    description:
      "PPA, LDO, LOA, Relatórios Resumidos de Execução Orçamentária (RREO), Gestão Fiscal (RGF), Balanço Anual, PCA e Pareceres do TCM-GO.",
    codeLabel: "Instrumento / Período",
    titleLabel: "Título do Relatório ou Peça",
    subtitleLabel: "Órgão Emissor / Responsável",
    categoryLabel: "Tipo de Documento",
    plannedLabel: "Meta / Orçamento",
    executedLabel: "Realizado",
    categories: [
      "LOA / LDO / PPA",
      "RREO e RGF",
      "Prestação de Contas Anual (TCM-GO)",
      "Plano de Contratações Anual (PCA)",
    ],
    statuses: ["Publicado", "Aprovado em Assembleia", "Parecer Emitido"],
    metadataLabels: {
      protocoloTcm: "Protocolo TCM-GO",
      resolucao: "Ato de Aprovação",
      periodicidade: "Periodicidade",
      exercicioRef: "Exercício",
    },
  },
  atos: {
    slug: "atos",
    label: "Atos Constitutivos e Normativos",
    shortLabel: "Atos e Estatuto",
    pntpDimension: "Informações Institucionais",
    legalBasis: "Lei 11.107/2005 · Decreto 6.017/2007 · LAI",
    description:
      "Protocolo de Intenções, Contrato de Consórcio Público, Estatuto Social vigente, Atas das Assembleias Gerais, Resoluções e Portarias.",
    codeLabel: "Nº Ato / Norma",
    titleLabel: "Ementa / Assunto",
    subtitleLabel: "Órgão Expedidor",
    categoryLabel: "Espécie Normativa",
    plannedLabel: "—",
    executedLabel: "—",
    categories: [
      "Estatuto e Protocolo de Intenções",
      "Ata de Assembleia Geral",
      "Resolução Normativa",
      "Portaria Administrativa",
    ],
    statuses: ["Vigente", "Publicado", "Alterado"],
    metadataLabels: {
      publicacaoOficial: "Publicação Oficial",
      signatario: "Autoridade Signatária",
      vigencia: "Vigência",
      abrangencia: "Aplicação",
    },
  },
  saude: {
    slug: "saude",
    label: "Saúde Consorciada, Rede e Regulação",
    shortLabel: "Saúde Regional",
    pntpDimension: "Saúde (PNTP)",
    legalBasis: "PNTP Dimensão Saúde · Lei 8.080/1990 (SUS)",
    description:
      "Rede de clínicas e hospitais credenciados, tabela de consultas e exames especializados, fila de regulação regional e estoque compartilhado.",
    codeLabel: "Código SIGTAP / Edital",
    titleLabel: "Serviço, Especialidade ou Medicamento",
    subtitleLabel: "Prestador / Unidade",
    categoryLabel: "Eixo Assistencial",
    plannedLabel: "Vagas / Cota Mensal",
    executedLabel: "Atendimentos / Valor",
    categories: [
      "Rede Credenciada e Escalas",
      "Tabela de Exames e Consultas",
      "Regulação e Fila Regional",
      "Medicamentos Compartilhados",
    ],
    statuses: ["Disponível", "Credenciado", "Em Estoque", "Regulado"],
    metadataLabels: {
      municipioAtendimento: "Município de Atendimento",
      horario: "Horário / Fluxo",
      tempoMedioEspera: "Tempo Médio de Espera",
      criterioAcesso: "Fluxo de Regulação",
    },
  },
  obras: {
    slug: "obras",
    label: "Obras e Investimentos Regionais",
    shortLabel: "Obras",
    pntpDimension: "Obras Públicas",
    legalBasis: "LAI · Lei 14.133/2021 · PNTP",
    description:
      "Acompanhamento físico-financeiro de adequações e infraestrutura regional de saúde e declaração oficial de inexistência de obras paralisadas.",
    codeLabel: "Contrato / Registro",
    titleLabel: "Objeto da Obra ou Adequação",
    subtitleLabel: "Empresa Executora",
    categoryLabel: "Classificação",
    plannedLabel: "Valor Contratado",
    executedLabel: "Medido / Pago",
    categories: ["Reforma e Adequação", "Equipamento Regional", "Declaração Negativa (Paralisadas)"],
    statuses: ["Concluída", "Em execução", "Sem obras paralisadas"],
    metadataLabels: {
      percentualExecucao: "Execução Física",
      prazoConclusao: "Conclusão / Previsão",
      localidade: "Localização",
      fiscalTecnico: "Engenheiro / Fiscal",
    },
  },
};

export type DirectoryEntry = {
  id: string;
  title: string;
  category: string;
  href: string;
  description: string;
  legalBasis: string;
  isInternalModule?: boolean;
};

export function getTransparencyDirectory(): DirectoryEntry[] {
  const moduleEntries: DirectoryEntry[] = (
    Object.values(transparencyCatalog) as TransparencyModuleConfig[]
  ).map((mod) => ({
    id: `mod-${mod.slug}`,
    title: mod.label,
    category: mod.pntpDimension,
    href: `/transparencia/${mod.slug}#consulta`,
    description: mod.description,
    legalBasis: mod.legalBasis,
    isInternalModule: true,
  }));

  const extraEntries: DirectoryEntry[] = [
    {
      id: "ext-municipios",
      title: "Municípios Consorciados e Leis Ratificadoras",
      category: "Consórcios Públicos",
      href: "/municipios",
      description:
        "Relação dos municípios do Sudoeste Goiano integrantes do CONSUD GOIÁS, leis municipais de ratificação e valores de rateio.",
      legalBasis: "Lei Federal nº 11.107/2005 Art. 5º",
    },
    {
      id: "ext-estrutura",
      title: "Estrutura Organizacional e Quem é Quem",
      category: "Informações Institucionais",
      href: "/institucional",
      description:
        "Assembleia Geral, Conselho Fiscal, Diretoria Executiva, competências, endereços, telefones e horários de atendimento.",
      legalBasis: "LAI Art. 8º §1º · PNTP",
    },
    {
      id: "ext-lgpd",
      title: "LGPD, Encarregado de Dados (DPO) e Privacidade",
      category: "LGPD e Governo Digital",
      href: "/institucional/lgpd",
      description:
        "Identificação do Encarregado pelo Tratamento de Dados Pessoais, canal para titulares e política de privacidade do consórcio.",
      legalBasis: "Lei nº 13.709/2018 (LGPD) Art. 41",
    },
    {
      id: "ext-esic",
      title: "e-SIC — Pedido de Acesso à Informação",
      category: "SIC e Ouvidoria",
      href: "/atendimento/e-sic",
      description:
        "Solicite informações públicas com protocolo eletrônico, acompanhamento de prazos legais (20+10 dias) e respostas digitais.",
      legalBasis: "Lei nº 12.527/2011 (LAI) Art. 10",
    },
    {
      id: "ext-ouvidoria",
      title: "Ouvidoria Regional e Carta de Serviços",
      category: "SIC e Ouvidoria",
      href: "/atendimento/ouvidoria",
      description:
        "Canal oficial para reclamações, denúncias (com opção de anonimato), sugestões, elogios e solicitações de atendimento.",
      legalBasis: "Lei nº 13.460/2017",
    },
    {
      id: "ext-estatisticas",
      title: "Relatório Estatístico de e-SIC e Ouvidoria",
      category: "SIC e Ouvidoria",
      href: "/atendimento/estatisticas",
      description:
        "Indicadores públicos de demandas recebidas, atendidas no prazo, em análise e tempo médio de resposta.",
      legalBasis: "LAI Art. 30 · PNTP",
    },
    {
      id: "ext-dados-abertos",
      title: "Dados Abertos e API Pública (CSV / JSON)",
      category: "LGPD e Governo Digital",
      href: "/dados-abertos",
      description:
        "Download em massa e acesso automatizado em formato aberto e legível por máquina para controle social e auditorias.",
      legalBasis: "Lei nº 14.129/2021 · LAI Art. 8º §3º",
    },
    {
      id: "ext-criterios",
      title: "Matriz de Conformidade PNTP / ATRICON / TCM-GO",
      category: "Informações Institucionais",
      href: "/transparencia/criterios",
      description:
        "Painel transparente de autoavaliação e verificação contínua dos critérios essenciais, obrigatórios e recomendados.",
      legalBasis: "Cartilha PNTP / ATRICON · TCM-GO",
    },
    {
      id: "ext-faq",
      title: "Perguntas Frequentes (FAQ)",
      category: "Informações Institucionais",
      href: "/perguntas-frequentes",
      description:
        "Respostas objetivas sobre o funcionamento do consórcio, encaminhamentos pelo SUS, compras compartilhadas e acesso à informação.",
      legalBasis: "LAI Art. 8º §1º VI",
    },
  ];

  return [...moduleEntries, ...extraEntries];
}
