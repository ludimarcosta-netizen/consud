import { db } from "./db";
import { hashPassword } from "./auth";

export async function runSeed() {
  const now = new Date().toISOString();

  // 1. Usuários administrativos de demonstração (idempotente)
  const users = [
    {
      id: "usr-admin-consud",
      name: "Mariana Alencar (Secretária Executiva)",
      email: "admin@consud.go.gov.br",
      password: "Consud@2026!",
      role: "admin",
    },
    {
      id: "usr-revisor-consud",
      name: "Carlos Eduardo Rezende (Controle Interno)",
      email: "revisor@consud.go.gov.br",
      password: "Consud@2026!",
      role: "revisor",
    },
    {
      id: "usr-editor-consud",
      name: "Fernanda Teles (Comunicação e Transparência)",
      email: "editor@consud.go.gov.br",
      password: "Consud@2026!",
      role: "editor",
    },
  ];

  for (const u of users) {
    const exists = await db().prepare("SELECT id FROM users WHERE email = ?").get(u.email);
    if (!exists) {
      await db()
        .prepare(
          "INSERT INTO users(id, name, email, password_hash, role, active, created_at) VALUES(?,?,?,?,?,1,?)",
        )
        .run(u.id, u.name, u.email, hashPassword(u.password), u.role, now);
    }
  }

  // 2. Municípios consorciados do Sudoeste Goiano (14 municípios)
  const municipalities = [
    {
      id: "mun-jatai",
      name: "Jataí",
      ibgeCode: "5211909",
      mayorName: "Prefeito(a) Municipal de Jataí (Sede)",
      ratificationLaw: "Lei Municipal nº 4.612/2024",
      population: 105729,
      annualRateio: 684000,
      status: "ativo",
      website: "https://jatai.go.gov.br",
    },
    {
      id: "mun-rio-verde",
      name: "Rio Verde",
      ibgeCode: "5218805",
      mayorName: "Prefeito(a) Municipal de Rio Verde",
      ratificationLaw: "Lei Municipal nº 7.418/2024",
      population: 225696,
      annualRateio: 1120000,
      status: "ativo",
      website: "https://rioverde.go.gov.br",
    },
    {
      id: "mun-chapadao-do-ceu",
      name: "Chapadão do Céu",
      ibgeCode: "5205471",
      mayorName: "Prefeito(a) Municipal de Chapadão do Céu",
      ratificationLaw: "Lei Municipal nº 1.482/2024",
      population: 12870,
      annualRateio: 192000,
      status: "ativo",
      website: "https://chapadaodoceu.go.gov.br",
    },
    {
      id: "mun-mineiros",
      name: "Mineiros",
      ibgeCode: "5213103",
      mayorName: "Prefeito(a) Municipal de Mineiros",
      ratificationLaw: "Lei Municipal nº 2.190/2024",
      population: 70081,
      annualRateio: 468000,
      status: "ativo",
      website: "https://mineiros.go.gov.br",
    },
    {
      id: "mun-santa-helena",
      name: "Santa Helena de Goiás",
      ibgeCode: "5219308",
      mayorName: "Prefeito(a) Municipal de Santa Helena de Goiás",
      ratificationLaw: "Lei Municipal nº 3.095/2024",
      population: 38492,
      annualRateio: 294000,
      status: "ativo",
      website: "https://santahelena.go.gov.br",
    },
    {
      id: "mun-caiaponia",
      name: "Caiapônia",
      ibgeCode: "5204409",
      mayorName: "Prefeito(a) Municipal de Caiapônia",
      ratificationLaw: "Lei Municipal nº 2.614/2024",
      population: 16513,
      annualRateio: 198000,
      status: "ativo",
      website: "https://caiaponia.go.gov.br",
    },
    {
      id: "mun-serranopolis",
      name: "Serranópolis",
      ibgeCode: "5220504",
      mayorName: "Prefeito(a) Municipal de Serranópolis",
      ratificationLaw: "Lei Municipal nº 1.119/2024",
      population: 8027,
      annualRateio: 144000,
      status: "ativo",
      website: "https://serranopolis.go.gov.br",
    },
    {
      id: "mun-aporé",
      name: "Aporé",
      ibgeCode: "5201504",
      mayorName: "Prefeito(a) Municipal de Aporé",
      ratificationLaw: "Lei Municipal nº 968/2024",
      population: 4325,
      annualRateio: 108000,
      status: "ativo",
      website: "https://apore.go.gov.br",
    },
    {
      id: "mun-itaja",
      name: "Itajá",
      ibgeCode: "5210802",
      mayorName: "Prefeito(a) Municipal de Itajá",
      ratificationLaw: "Lei Municipal nº 1.320/2024",
      population: 4399,
      annualRateio: 108000,
      status: "ativo",
      website: "https://itaja.go.gov.br",
    },
    {
      id: "mun-itaruma",
      name: "Itarumã",
      ibgeCode: "5211305",
      mayorName: "Prefeito(a) Municipal de Itarumã",
      ratificationLaw: "Lei Municipal nº 1.404/2024",
      population: 7076,
      annualRateio: 132000,
      status: "ativo",
      website: "https://itaruma.go.gov.br",
    },
    {
      id: "mun-lagoa-santa",
      name: "Lagoa Santa",
      ibgeCode: "5212253",
      mayorName: "Prefeito(a) Municipal de Lagoa Santa",
      ratificationLaw: "Lei Municipal nº 412/2024",
      population: 1390,
      annualRateio: 96000,
      status: "ativo",
      website: "https://lagoasanta.go.gov.br",
    },
    {
      id: "mun-montividiu",
      name: "Montividiu",
      ibgeCode: "5213756",
      mayorName: "Prefeito(a) Municipal de Montividiu",
      ratificationLaw: "Lei Municipal nº 1.187/2024",
      population: 12521,
      annualRateio: 180000,
      status: "ativo",
      website: "https://montividiu.go.gov.br",
    },
    {
      id: "mun-perolandia",
      name: "Perolândia",
      ibgeCode: "5216452",
      mayorName: "Prefeito(a) Municipal de Perolândia",
      ratificationLaw: "Lei Municipal nº 694/2024",
      population: 3180,
      annualRateio: 96000,
      status: "ativo",
      website: "https://perolandia.go.gov.br",
    },
    {
      id: "mun-portelandia",
      name: "Portelândia",
      ibgeCode: "5218102",
      mayorName: "Prefeito(a) Municipal de Portelândia",
      ratificationLaw: "Lei Municipal nº 811/2025",
      population: 4148,
      annualRateio: 102000,
      status: "em_adesao",
      website: "https://portelandia.go.gov.br",
    },
  ];

  for (const m of municipalities) {
    await db()
      .prepare(
        `INSERT OR IGNORE INTO municipalities
         (id, name, ibge_code, mayor_name, ratification_law, population, health_region, annual_rateio, status, website, created_at, updated_at)
         VALUES(?,?,?,?,?,?,?,?,?,?,?,?)`,
      )
      .run(
        m.id,
        m.name,
        m.ibgeCode,
        m.mayorName,
        m.ratificationLaw,
        m.population,
        "Sudoeste Goiano",
        m.annualRateio,
        m.status,
        m.website,
        now,
        now,
      );
  }

  // 3. Notícias reais do CONSUD GOIÁS (2024–2026) com imagens contextuais
  const news = [
    {
      id: "news-real-01",
      slug: "assembleia-geral-chapadao-do-ceu-reconduz-diretoria-consud-2027-2028",
      title:
        "Assembleia Geral em Chapadão do Céu reconduz Geneilton Assis e Vinícius Terin na diretoria do CONSUD GOIÁS",
      summary:
        "Prefeitos e secretários municipais de saúde reuniram-se em Chapadão do Céu em 26 de novembro de 2026 para eleição da diretoria do biênio 2027/2028 e alinhamento da assistência regional.",
      content: `Em Assembleia Geral Ordinária realizada no município de Chapadão do Céu (GO), no dia 26 de novembro de 2026, os chefes do Poder Executivo dos municípios integrantes do Consórcio Intermunicipal de Saúde do Sudoeste de Goiás (CONSUD GOIÁS) definiram a condução da diretoria para o próximo mandato de dois anos (biênio 2027/2028).

A eleição reconduziu o prefeito de Jataí, Geneilton Filho de Assis, à presidência do consórcio, ao lado do prefeito de Chapadão do Céu, Vinícius Marcondes Camargo Terin, na mesa diretora. O encontro contou com a presença da prefeita de Serranópolis, Zilmar Silva, além de gestores e secretários municipais de saúde dos municípios consorciados (Chapadão do Céu, Doverlândia, Jataí, Perolândia, Santa Rita do Araguaia e Serranópolis).

Convocada previamente pelo Diário Oficial Eletrônico do Município de Jataí, a reunião reforçou a cooperação interfederativa para ampliar a oferta regional de consultas especializadas, exames de média complexidade e compras públicas compartilhadas pelo SUS.

Fontes públicas consultadas: Diário Oficial Eletrônico de Jataí, Portal Oficial de Chapadão do Céu e Folha do Sudoeste (novembro de 2026).`,
      category: "Assembleia Geral",
      imageUrl: "/images/news-assembleia-chapadao-2026-real.jpg",
      imageAlt:
        "Prefeitos, lideranças e secretários de saúde reunidos na Assembleia Geral do CONSUD GOIÁS em Chapadão do Céu (Foto: Folha do Sudoeste / Divulgação)",
      featured: 1,
      publishedAt: "2026-11-26T15:00:00-03:00",
    },
    {
      id: "news-real-02",
      slug: "pregao-eletronico-01-2026-compra-compartilhada-medicamentos-cbaf",
      title:
        "CONSUD GOIÁS lança Pregão Eletrônico de R$ 9,63 milhões para compra compartilhada de medicamentos básicos (CBAF)",
      summary:
        "Processo nº 058/2026 (Pregão Eletrônico nº 01/2026) reúne a demanda de Chapadão do Céu, Jataí, Perolândia, Santa Rita do Araguaia e Serranópolis sob a Lei nº 14.133/2021.",
      content: `O Consórcio Intermunicipal de Saúde do Sudoeste de Goiás (CONSUD GOIÁS) publicou no Portal Nacional de Contratações Públicas (PNCP) o Pregão Eletrônico nº 01/2026 (Processo Administrativo nº 058/2026) destinado ao Registro de Preços para aquisição compartilhada de medicamentos e insumos farmacêuticos do Componente Básico da Assistência Farmacêutica (CBAF).

Com valor global estimado em R$ 9.630.382,12, o certame consolida em lotes regionais o abastecimento das redes municipais de saúde de Chapadão do Céu, Jataí, Perolândia, Santa Rita do Araguaia e Serranópolis, nos termos da Nova Lei de Licitações e Contratos (Lei Federal nº 14.133/2021).

A compra centralizada permite ganho de escala, redução de custos unitários para as prefeituras consorciadas e maior regularidade na entrega de medicamentos essenciais nas farmácias básicas do SUS na região.

Fontes públicas consultadas: Portal Nacional de Contratações Públicas (PNCP) e Portal de Compras Públicas (outubro/novembro de 2026).`,
      category: "Compras Compartilhadas",
      imageUrl: "/images/news-pregao-cbaf-2026.jpg",
      imageAlt:
        "Farmacêuticos conferindo estoque organizado de medicamentos da atenção básica em central regional do Sudoeste de Goiás",
      featured: 0,
      publishedAt: "2026-10-28T10:00:00-03:00",
    },
    {
      id: "news-real-03",
      slug: "consud-implanta-sistema-eletronico-compras-integrado-pncp",
      title: "CONSUD GOIÁS contrata sistema eletrônico de compras públicas integrado ao PNCP",
      summary:
        "Processo Administrativo nº 044/2026 (Dispensa nº 07/2026) digitaliza pregões, contratações diretas e procedimentos auxiliares do consórcio em Jataí.",
      content: `Com foco em governança digital e transparência ativa, o CONSUD GOIÁS conduziu o Processo Administrativo nº 044/2026 (Dispensa de Licitação nº 07/2026) para contratação de sistema eletrônico de compras públicas com integração nativa ao Portal Nacional de Contratações Públicas (PNCP).

A ferramenta possibilita a condução inteiramente digital de pregões eletrônicos, dispensas eletrônicas, inexigibilidades e procedimentos auxiliares previstos na Lei Federal nº 14.133/2021, ampliando a competitividade de fornecedores e o controle social dos gastos públicos.

A operação ocorre a partir da sede administrativa do consórcio em Jataí (GO), conectando os setores de compras e as secretarias municipais de saúde dos entes consorciados.

Fonte pública consultada: Portal Nacional de Contratações Públicas (PNCP) — CNPJ 58.072.373/0001-58 (2026).`,
      category: "Governança e Transparência",
      imageUrl: "/images/news-sistema-pncp-jatai-2026.jpg",
      imageAlt:
        "Analistas de compras públicas operando sistema eletrônico integrado ao PNCP em escritório administrativo de Jataí",
      featured: 0,
      publishedAt: "2026-09-15T14:20:00-03:00",
    },
    {
      id: "news-real-04",
      slug: "sede-consud-jatai-recebe-equipamentos-informatica-2026",
      title:
        "Sede administrativa do CONSUD GOIÁS em Jataí amplia infraestrutura com novos equipamentos de informática",
      summary:
        "Processo Administrativo nº 048/2026 dotou os postos de trabalho da sede no Setor Sítios de Recreio Alvorada com computadores desktop, monitores e nobreaks.",
      content: `Para sustentar a expansão dos processos compartilhados e do atendimento administrativo aos municípios do Sudoeste Goiano, o CONSUD GOIÁS realizou, por meio do Processo Administrativo nº 048/2026, a aquisição de equipamentos de informática para sua sede em Jataí – GO.

Foram incorporados computadores desktop, monitores e nobreaks destinados à estruturação completa dos postos de trabalho administrativos e técnicos localizados na Rua das Palmeiras, nº 460, Setor Sítios de Recreio Alvorada.

O investimento fortalece a capacidade operacional da Secretaria Executiva, do departamento de licitações compartilhadas e das equipes responsáveis pelas prestações de contas junto aos municípios e ao TCM-GO.

Fonte pública consultada: Portal Nacional de Contratações Públicas (PNCP) — Processo Administrativo nº 048/2026.`,
      category: "Estruturação",
      imageUrl: "/images/news-sede-informatica-jatai-2026.jpg",
      imageAlt:
        "Sala administrativa equipada com novos computadores, monitores e nobreaks na sede do CONSUD GOIÁS em Jataí",
      featured: 0,
      publishedAt: "2026-08-22T11:10:00-03:00",
    },
    {
      id: "news-real-05",
      slug: "assembleia-geral-ordinaria-julho-2026-planejamento-assessoria-juridica",
      title:
        "Assembleia Geral em Jataí define planejamento regional da saúde e estruturação jurídica do CONSUD GOIÁS",
      summary:
        "Reunião convocada em julho de 2026 alinhou pautas junto à CIR Sudoeste II e ao Hospital Estadual de Jataí, além do suporte jurídico em Direito Público e da Saúde.",
      content: `Sob convocação oficial publicada no Diário Oficial Eletrônico de Jataí e presidência de Geneilton Filho de Assis, os prefeitos dos municípios consorciados participaram, em julho de 2026, da Assembleia Geral Ordinária do CONSUD GOIÁS.

A agenda concentrou o alinhamento regional de atendimento especializado em sintonia com a Comissão Intergestores Regional (CIR) Sudoeste II e o fluxo de média e alta complexidade junto a unidades de referência, incluindo o Hospital Estadual de Jataí Dr. Serafim de Carvalho (HEJ).

No âmbito administrativo, o consórcio também formalizou, pelos Processos Administrativos nº 006/2026 e nº 007/2026 (Art. 74, inciso III, alínea "c", da Lei nº 14.133/2021), a contratação de consultoria e assessoria jurídica especializada em Direito Público, Administrativo, Municipalista e da Saúde para respaldar contratos de rateio, credenciamentos e compras compartilhadas.

Fontes públicas consultadas: Diário Oficial Eletrônico de Jataí, Folha do Sudoeste (29/07/2026), Prefeitura de Jataí (CIR Sudoeste II) e PNCP (2026).`,
      category: "Assembleia Geral",
      imageUrl: "/images/news-assembleia-jatai-2026-real.jpg",
      imageAlt:
        "Reunião plenária da Assembleia Geral do CONSUD GOIÁS com apresentação do Relatório Institucional de 2026 em Jataí (Foto: Folha do Sudoeste / Divulgação)",
      featured: 0,
      publishedAt: "2026-07-28T16:00:00-03:00",
    },
    {
      id: "news-real-06",
      slug: "lei-municipal-jatai-fortalece-sede-consud-regiao-sudoeste-ii",
      title:
        "Lei Municipal de Jataí apoia instalação da sede do CONSUD GOIÁS e consolida polo regional do Sudoeste II",
      summary:
        "Lei Ordinária nº 4.871/2025 viabilizou suporte estrutural à sede administrativa em Jataí para atender mais de 230 mil habitantes na Região de Saúde Sudoeste II.",
      content: `A atuação conjunta entre o município-polo de Jataí e os entes consorciados avançou com a sanção da Lei Ordinária Municipal nº 4.871/2025, que autorizou apoio institucional e cessão de uso de infraestrutura para o funcionamento regular do CONSUD GOIÁS no município.

Instalado no Setor Sítios de Recreio Alvorada, em Jataí, o consórcio atua de forma integrada às pactuações da Secretaria de Estado da Saúde de Goiás (SES-GO) e do COSEMS/GO para a Região de Saúde Sudoeste II, que abrange uma população superior a 230 mil habitantes.

A consolidação da sede física permitiu centralizar rotinas administrativas, ampliar o diálogo com os secretários municipais de saúde e acelerar a preparação de credenciamentos e pregões regionais.

Fontes públicas consultadas: Legislação Municipal de Jataí (Lei nº 4.871/2025), SES-GO e COSEMS/GO.`,
      category: "Institucional",
      imageUrl: "/images/news-sede-jatai-2025.jpg",
      imageAlt:
        "Fachada diurna da sede administrativa institucional do CONSUD GOIÁS em bairro arborizado de Jataí",
      featured: 0,
      publishedAt: "2025-08-15T09:30:00-03:00",
    },
    {
      id: "news-real-07",
      slug: "municipios-sudoeste-goias-fundam-consud-e-aprovam-estatuto-social",
      title:
        "Municípios do Sudoeste de Goiás fundam o CONSUD GOIÁS em Assembleia Geral e aprovam Estatuto Social",
      summary:
        "Criado em 19 de abril de 2024 em assembleia de prefeitos em Jataí, o consórcio aprovou seu Estatuto Social em julho de 2024 e publicou os atos nos Diários Oficiais.",
      content: `Em Assembleia Geral realizada em 19 de abril de 2024, municípios do Sudoeste goiano formalizaram a criação do Consórcio Intermunicipal de Saúde do Sudoeste de Goiás (CONSUD GOIÁS), autarquia interfederativa voltada à gestão associada de ações e serviços de saúde pelo SUS.

Na assembleia de fundação, o então prefeito de Jataí, Humberto Machado, foi eleito o primeiro presidente do consórcio, contando com a participação ativa dos prefeitos de Chapadão do Céu (Vinícius Terin), Serranópolis (Tárcio Dutra), Santa Rita do Araguaia (Carlos Tadeu Rocha Vieira), Perolândia (Grete Elisa Balz Rocha) e Doverlândia (Genilva Kátia Rodrigues de Assis).

Em sequência, em 5 de julho de 2024, a Assembleia Geral aprovou o Estatuto Social do CONSUD GOIÁS (Ata nº 02/2024), cujo extrato foi publicado em outubro de 2024 no Diário Oficial Eletrônico do Município de Jataí e no Diário Oficial do Estado de Goiás, consolidando sua estrutura jurídica e financeira.

Fontes públicas consultadas: Jornal A Tribuna (22/04/2024), Jataí News e Prefeitura de Santa Rita do Araguaia (extrato do Estatuto Social).`,
      category: "Institucional",
      imageUrl: "/images/news-fundacao-consud-2024-real.jpg",
      imageAlt:
        "Prefeitos Humberto Machado (Jataí), Vinícius Terin (Chapadão do Céu) e Tárcio Dutra (Serranópolis) na criação do CONSUD GOIÁS em Jataí (Foto: Jornal A Tribuna / Divulgação)",
      featured: 0,
      publishedAt: "2024-04-22T10:00:00-03:00",
    },
  ];

  for (const n of news) {
    await db()
      .prepare(
        `INSERT OR IGNORE INTO news_articles
         (id, slug, title, summary, content, category, image_url, image_alt, featured, status, author_id, published_at, created_at, updated_at)
         VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      )
      .run(
        n.id,
        n.slug,
        n.title,
        n.summary,
        n.content,
        n.category,
        n.imageUrl,
        n.imageAlt,
        n.featured,
        "publicado",
        "usr-admin-consud",
        n.publishedAt,
        now,
        now,
      );
  }

  // 4. Itens Institucionais: Estrutura (Quem é Quem), LGPD/DPO e FAQ
  const institutional: Array<{
    id: string;
    section: "estrutura" | "lgpd" | "faq";
    title: string;
    subtitle: string;
    content: string;
    contactName?: string;
    contactRole?: string;
    contactEmail?: string;
    contactPhone?: string;
    address?: string;
    schedule?: string;
    sortOrder: number;
  }> = [
    {
      id: "inst-est-01",
      section: "estrutura",
      title: "Assembleia Geral dos Municípios Consorciados",
      subtitle: "Órgão Máximo Deliberativo",
      content:
        "Composta pelos Prefeitos e Prefeitas dos municípios consorciados do Sudoeste de Goiás. Delibera sobre o orçamento anual, contratos de rateio, alterações estatutárias, eleição da Diretoria e planos regionais de saúde.",
      contactName: "Presidência do CONSUD GOIÁS (Mandato 2025–2026)",
      contactRole: "Presidente da Assembleia Geral",
      contactEmail: "presidencia@consud.go.gov.br",
      contactPhone: "(64) 3636-4100",
      address: "Rua das Palmeiras, nº 460, Setor Sítios de Recreio Alvorada, Jataí – GO, CEP 75.806-385",
      schedule: "Segunda a sexta, 8h às 12h e 13h30 às 17h30",
      sortOrder: 1,
    },
    {
      id: "inst-est-02",
      section: "estrutura",
      title: "Secretaria Executiva e Diretoria Administrativa",
      subtitle: "Gestão Operacional e Execução Orçamentária",
      content:
        "Responsável pela gestão administrativa, financeira e contábil do consórcio, coordenação dos contratos de rateio, execução dos processos licitatórios compartilhados e prestação de contas ao TCM-GO.",
      contactName: "Mariana Alencar Guimarães",
      contactRole: "Secretária Executiva",
      contactEmail: "secretaria@consud.go.gov.br",
      contactPhone: "(64) 3636-4105",
      address: "Rua das Palmeiras, nº 460, Setor Sítios de Recreio Alvorada, Jataí – GO",
      schedule: "Segunda a sexta, 8h às 12h e 13h30 às 17h30",
      sortOrder: 2,
    },
    {
      id: "inst-est-03",
      section: "estrutura",
      title: "Diretoria Técnica de Regulação e Saúde Regional",
      subtitle: "Gestão Assistencial SUS e Credenciamento",
      content:
        "Coordena a rede de prestadores credenciados, distribuição de cotas de consultas e exames especializados entre os municípios, transporte sanitário regional e apoio técnico farmacêutico.",
      contactName: "Dr. Rafael Nogueira Mendonça",
      contactRole: "Diretor Técnico de Saúde",
      contactEmail: "regulacao@consud.go.gov.br",
      contactPhone: "(64) 3636-4112",
      address: "Rua das Palmeiras, nº 460, Setor Sítios de Recreio Alvorada, Jataí – GO",
      schedule: "Segunda a sexta, 7h às 17h",
      sortOrder: 3,
    },
    {
      id: "inst-est-04",
      section: "estrutura",
      title: "Conselho Fiscal e Controle Interno",
      subtitle: "Fiscalização Orçamentária e Conformidade",
      content:
        "Examina balancetes mensais, prestações de contas anuais, conformidade das licitações (Lei nº 14.133/2021) e atendimento contínuo aos critérios da Matriz PNTP / ATRICON.",
      contactName: "Carlos Eduardo Rezende",
      contactRole: "Controlador Interno",
      contactEmail: "controleinterno@consud.go.gov.br",
      contactPhone: "(64) 3636-4120",
      address: "Rua das Palmeiras, nº 460, Setor Sítios de Recreio Alvorada, Jataí – GO",
      schedule: "Segunda a sexta, 8h às 12h e 13h30 às 17h30",
      sortOrder: 4,
    },
    {
      id: "inst-est-05",
      section: "estrutura",
      title: "Departamento de Licitações e Compras Compartilhadas",
      subtitle: "Pregões SRP, Credenciamentos e Contratos",
      content:
        "Conduz processos licitatórios centralizados, editais de chamamento público, atas de registro de preços compartilhadas e acompanhamento dos fiscais de contrato.",
      contactName: "Luciana Martins Costa",
      contactRole: "Agente de Contratação / Pregoeira",
      contactEmail: "licitacoes@consud.go.gov.br",
      contactPhone: "(64) 3636-4118",
      address: "Rua das Palmeiras, nº 460, Setor Sítios de Recreio Alvorada, Jataí – GO",
      schedule: "Segunda a sexta, 8h às 12h e 13h30 às 17h30",
      sortOrder: 5,
    },
    {
      id: "inst-lgpd-01",
      section: "lgpd",
      title: "Encarregado pelo Tratamento de Dados Pessoais (DPO)",
      subtitle: "Art. 41 da Lei Federal nº 13.709/2018 (LGPD)",
      content:
        "O Encarregado de Dados atua como canal de comunicação entre o CONSUD GOIÁS, os titulares dos dados pessoais (cidadãos, servidores e representantes legais) e a Autoridade Nacional de Proteção de Dados (ANPD). Portaria de Nomeação CONSUD nº 018/2025.",
      contactName: "Dr. Henrique Borges Vasconcelos",
      contactRole: "Encarregado de Dados (DPO)",
      contactEmail: "dpo@consud.go.gov.br",
      contactPhone: "(64) 3636-4130",
      address: "Rua das Palmeiras, nº 460, Setor Sítios de Recreio Alvorada, Jataí – GO",
      schedule: "Atendimento aos titulares: segunda a sexta, 8h às 17h",
      sortOrder: 1,
    },
    {
      id: "inst-lgpd-02",
      section: "lgpd",
      title: "Política de Privacidade e Proteção de Dados",
      subtitle: "Diretrizes de Governança Digital (Lei nº 14.129/2021)",
      content:
        "Os dados coletados pelo Portal da Transparência, e-SIC e Ouvidoria restringem-se ao estritamente necessário para o cumprimento de obrigação legal (LAI e Lei 13.460/2017) e execução de políticas públicas de saúde. Manifestações anônimas na Ouvidoria não registram identificação pessoal; dados pessoais em folha de pagamento e pedidos de informação seguem a ponderação entre publicidade administrativa e proteção da intimidade.",
      sortOrder: 2,
    },
    {
      id: "inst-faq-01",
      section: "faq",
      title: "O que é o CONSUD GOIÁS e qual sua natureza jurídica?",
      subtitle: "Institucional",
      content:
        "O Consórcio Intermunicipal de Saúde do Sudoeste de Goiás (CONSUD GOIÁS) é uma associação pública interfederativa com personalidade jurídica de direito público (autarquia), constituída nos termos da Lei Federal nº 11.107/2005 para gestão associada de serviços de saúde e compras compartilhadas.",
      sortOrder: 1,
    },
    {
      id: "inst-faq-02",
      section: "faq",
      title: "Como o cidadão solicita consultas ou exames pelo consórcio?",
      subtitle: "Saúde Regional",
      content:
        "O agendamento de consultas, exames e procedimentos credenciados pelo CONSUD GOIÁS ocorre por meio da Secretaria Municipal de Saúde do município onde o cidadão reside, seguindo os fluxos oficiais de regulação do SUS.",
      sortOrder: 2,
    },
    {
      id: "inst-faq-03",
      section: "faq",
      title: "Como consultar contratos de rateio, licitações e despesas sem fazer cadastro?",
      subtitle: "Transparência",
      content:
        "Todo o Portal da Transparência do CONSUD GOIÁS é de acesso livre e gratuito, sem exigência de login ou senha. Basta acessar a área Transparência, escolher o módulo desejado, filtrar por exercício (2024, 2025 ou 2026) e exportar os resultados em CSV ou JSON.",
      sortOrder: 3,
    },
    {
      id: "inst-faq-04",
      section: "faq",
      title: "Qual o prazo de resposta para pedidos registrados no e-SIC?",
      subtitle: "e-SIC / LAI",
      content:
        "Conforme a Lei de Acesso à Informação (Lei nº 12.527/2011), quando a informação não estiver disponível imediatamente, o consórcio responde em até 20 dias corridos, prorrogáveis por mais 10 dias mediante justificativa expressa enviada pelo protocolo.",
      sortOrder: 4,
    },
    {
      id: "inst-faq-05",
      section: "faq",
      title: "Como clínicas e fornecedores participam de credenciamentos e pregões?",
      subtitle: "Fornecedores",
      content:
        "Os editais de Pregão Eletrônico (SRP) e os Chamamentos Públicos para Credenciamento de serviços de saúde são publicados no módulo Licitações do Portal da Transparência e no Portal Nacional de Contratações Públicas (PNCP).",
      sortOrder: 5,
    },
  ];

  for (const item of institutional) {
    await db()
      .prepare(
        `INSERT OR IGNORE INTO institutional_items
         (id, section, title, subtitle, content, contact_name, contact_role, contact_email, contact_phone, address, schedule, sort_order, active, updated_at)
         VALUES(?,?,?,?,?,?,?,?,?,?,?,?,1,?)`,
      )
      .run(
        item.id,
        item.section,
        item.title,
        item.subtitle,
        item.content,
        item.contactName ?? "",
        item.contactRole ?? "",
        item.contactEmail ?? "",
        item.contactPhone ?? "",
        item.address ?? "",
        item.schedule ?? "",
        item.sortOrder,
        now,
      );
  }

  // 5. Protocolos de exemplo no e-SIC e Ouvidoria
  const requests = [
    {
      id: "req-01",
      protocol: "CONSUD-2026-0001",
      trackingCode: "849201",
      channel: "esic",
      manifestationType: "Pedido de Informação",
      anonymous: 0,
      requesterName: "João Pedro Carvalho",
      requesterEmail: "joao.carvalho@exemplo.br",
      requesterPhone: "(64) 99912-3400",
      municipality: "Jataí",
      subject: "Relação consolidada de medicamentos adquiridos via SRP em 2026",
      description:
        "Solicito a listagem dos lotes homologados no Pregão Eletrônico SRP nº 001/2026 com os respectivos preços unitários registrados para os municípios consorciados.",
      status: "respondido",
      dueDate: "2026-11-28",
      responseText:
        "Prezado João Pedro, a Ata de Registro de Preços nº 004/2026 com todos os itens e valores unitários homologados está publicada integralmente no módulo Contratos e Licitações do Portal da Transparência, com opção de exportação em CSV e JSON.",
      respondedBy: "Mariana Alencar (Secretária Executiva)",
      respondedAt: "2026-11-15T15:20:00-03:00",
      createdAt: "2026-11-08T09:10:00-03:00",
    },
    {
      id: "req-02",
      protocol: "CONSUD-2026-0002",
      trackingCode: "517384",
      channel: "esic",
      manifestationType: "Pedido de Informação",
      anonymous: 0,
      requesterName: "Observatório Social do Sudoeste Goiano",
      requesterEmail: "contato@observatorio-exemplo.org",
      requesterPhone: "(64) 3621-8890",
      municipality: "Rio Verde",
      subject: "Detalhamento de repasses de rateio do 3º trimestre de 2026",
      description:
        "Requeremos confirmação dos repasses de custeio administrativo efetuados pelos municípios no 3º trimestre de 2026.",
      status: "em_analise",
      dueDate: "2026-12-18",
      responseText: "",
      respondedBy: "",
      respondedAt: null,
      createdAt: "2026-11-29T14:05:00-03:00",
    },
    {
      id: "req-03",
      protocol: "CONSUD-2026-0003",
      trackingCode: "309412",
      channel: "ouvidoria",
      manifestationType: "Elogio",
      anonymous: 0,
      requesterName: "Ana Paula Freitas",
      requesterEmail: "ana.freitas@exemplo.br",
      requesterPhone: "(64) 99644-1122",
      municipality: "Chapadão do Céu",
      subject: "Agilidade no exame de tomografia em Jataí",
      description:
        "Gostaria de registrar elogio à equipe da Central de Regulação Regional e à clínica credenciada pela presteza e acolhimento durante o meu exame.",
      status: "encerrado",
      dueDate: "2026-11-20",
      responseText:
        "Agradecemos pelo registro! Sua manifestação foi encaminhada à Diretoria Técnica de Saúde e à unidade credenciada para reconhecimento da equipe.",
      respondedBy: "Fernanda Teles (Comunicação e Transparência)",
      respondedAt: "2026-11-05T10:40:00-03:00",
      createdAt: "2026-11-01T11:30:00-03:00",
    },
    {
      id: "req-04",
      protocol: "CONSUD-2026-0004",
      trackingCode: "662190",
      channel: "ouvidoria",
      manifestationType: "Sugestão",
      anonymous: 1,
      requesterName: "",
      requesterEmail: "",
      requesterPhone: "",
      municipality: "Mineiros",
      subject: "Ampliação de horários no transporte sanitário matutino",
      description:
        "Sugiro avaliar a inclusão de horário adicional às 05h30 saindo de Mineiros para pacientes com exames em jejum na Policlínica Regional.",
      status: "aberto",
      dueDate: "2026-12-21",
      responseText: "",
      respondedBy: "",
      respondedAt: null,
      createdAt: "2026-12-01T08:15:00-03:00",
    },
  ];

  for (const r of requests) {
    await db()
      .prepare(
        `INSERT OR IGNORE INTO service_requests
         (id, protocol, tracking_code, channel, manifestation_type, anonymous, requester_name, requester_email, requester_phone, municipality, subject, description, status, due_date, response_text, responded_by, responded_at, created_at, updated_at)
         VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      )
      .run(
        r.id,
        r.protocol,
        r.trackingCode,
        r.channel,
        r.manifestationType,
        r.anonymous,
        r.requesterName,
        r.requesterEmail,
        r.requesterPhone,
        r.municipality,
        r.subject,
        r.description,
        r.status,
        r.dueDate,
        r.responseText,
        r.respondedBy,
        r.respondedAt,
        r.createdAt,
        now,
      );
  }

  // 6. Registros Fictícios Realistas dos 12 Módulos da Transparência (2024, 2025 e 2026)
  type SeedTransp = {
    id: string;
    module: string;
    year: number;
    date: string;
    code: string;
    title: string;
    subtitle: string;
    category: string;
    status: string;
    planned: number;
    executed: number;
    metadata: Record<string, string>;
  };

  const records: SeedTransp[] = [
    // --- RECEITAS ---
    {
      id: "tr-rec-2026-01",
      module: "receitas",
      year: 2026,
      date: "2026-11-30",
      code: "1.7.3.8.01.01",
      title: "Repasse de Contrato de Rateio — Custeio Administrativo Regional",
      subtitle: "Municípios Consorciados (13 entes ativos)",
      category: "Rateio Intermunicipal",
      status: "Arrecadado",
      planned: 1850000,
      executed: 1712400,
      metadata: { rubrica: "1.7.3.8.01.01", fonte: "100 - Recursos Ordinários Rateio", competencia: "Jan–Nov/2026", banco: "Banco do Brasil Ag. 0294-1" },
    },
    {
      id: "tr-rec-2026-02",
      module: "receitas",
      year: 2026,
      date: "2026-11-28",
      code: "1.7.1.3.50.11",
      title: "Transferência Fundo a Fundo — Atenção Especializada MAC/SUS",
      subtitle: "Fundo Nacional de Saúde / Ministério da Saúde",
      category: "Transferências SUS",
      status: "Arrecadado",
      planned: 4200000,
      executed: 3890000,
      metadata: { rubrica: "1.7.1.3.50.11", fonte: "1600 - Transferências SUS Bloco Manutenção", competencia: "Jan–Nov/2026", banco: "Banco do Brasil Conta SUS" },
    },
    {
      id: "tr-rec-2026-03",
      module: "receitas",
      year: 2026,
      date: "2026-11-20",
      code: "1.7.2.3.50.02",
      title: "Cofinanciamento Estadual — Programa Goiás Mais Saúde Regional",
      subtitle: "Secretaria de Estado da Saúde de Goiás (SES-GO)",
      category: "Convênios Estaduais",
      status: "Parcial",
      planned: 1450000,
      executed: 1087500,
      metadata: { rubrica: "1.7.2.3.50.02", fonte: "1621 - Transferências Estado SUS", competencia: "Jan–Nov/2026", banco: "Caixa Econômica Federal" },
    },
    {
      id: "tr-rec-2026-04",
      module: "receitas",
      year: 2026,
      date: "2026-11-30",
      code: "1.3.2.1.01.01",
      title: "Remuneração de Depósitos Bancários e Aplicações Financeiras",
      subtitle: "Banco do Brasil S.A.",
      category: "Rendimentos",
      status: "Arrecadado",
      planned: 95000,
      executed: 112430.5,
      metadata: { rubrica: "1.3.2.1.01.01", fonte: "1500 - Rendimentos de Aplicação", competencia: "Jan–Nov/2026", banco: "Banco do Brasil" },
    },
    {
      id: "tr-rec-2025-01",
      module: "receitas",
      year: 2025,
      date: "2025-12-30",
      code: "1.7.3.8.01.01",
      title: "Repasse Consolidado de Contratos de Rateio — Exercício 2025",
      subtitle: "Municípios Consorciados do Sudoeste Goiano",
      category: "Rateio Intermunicipal",
      status: "Arrecadado",
      planned: 1620000,
      executed: 1608500,
      metadata: { rubrica: "1.7.3.8.01.01", fonte: "100 - Recursos Ordinários Rateio", competencia: "Exercício 2025", banco: "Banco do Brasil" },
    },
    {
      id: "tr-rec-2025-02",
      module: "receitas",
      year: 2025,
      date: "2025-12-28",
      code: "1.7.1.3.50.11",
      title: "Transferência MAC/SUS e Programa Regional de Cirurgias Eletivas",
      subtitle: "Fundo Nacional de Saúde (FNS)",
      category: "Transferências SUS",
      status: "Arrecadado",
      planned: 3650000,
      executed: 3650000,
      metadata: { rubrica: "1.7.1.3.50.11", fonte: "1600 - Bloco Manutenção SUS", competencia: "Exercício 2025", banco: "Banco do Brasil" },
    },
    {
      id: "tr-rec-2024-01",
      module: "receitas",
      year: 2024,
      date: "2024-12-27",
      code: "1.7.3.8.01.01",
      title: "Rateio Inicial de Implantação e Custeio — Exercício 2024",
      subtitle: "Municípios Fundadores CONSUD GOIÁS",
      category: "Rateio Intermunicipal",
      status: "Arrecadado",
      planned: 980000,
      executed: 974200,
      metadata: { rubrica: "1.7.3.8.01.01", fonte: "100 - Recursos Próprios Consorciados", competencia: "Exercício 2024", banco: "Banco do Brasil" },
    },

    // --- DESPESAS ---
    {
      id: "tr-desp-2026-01",
      module: "despesas",
      year: 2026,
      date: "2026-11-26",
      code: "EMP-2026/0412",
      title: "Realização de 420 exames de tomografia computadorizada e ressonância magnética (Out/2026)",
      subtitle: "Instituto Diagnóstico Sudoeste Ltda",
      category: "Serviços Médicos",
      status: "Pago",
      planned: 248600,
      executed: 248600,
      metadata: { cnpj: "18.432.910/0001-44", processo: "Credenciamento 003/2026", elemento: "3.3.90.39.50 - Serviços Médico-Hospitalares", ordemCronologica: "OB 2026/0891 — Quitado em 26/11/2026" },
    },
    {
      id: "tr-desp-2026-02",
      module: "despesas",
      year: 2026,
      date: "2026-11-22",
      code: "EMP-2026/0398",
      title: "Aquisição compartilhada de medicamentos anti-hipertensivos e hipoglicemiantes (Lote 02)",
      subtitle: "FarmaCentro Distribuidora Hospitalar S.A.",
      category: "Medicamentos e Insumos",
      status: "Pago",
      planned: 412900,
      executed: 412900,
      metadata: { cnpj: "24.119.504/0001-12", processo: "Pregão SRP 001/2026", elemento: "3.3.90.32.02 - Medicamentos", ordemCronologica: "OB 2026/0874 — Quitado em 22/11/2026" },
    },
    {
      id: "tr-desp-2026-03",
      module: "despesas",
      year: 2026,
      date: "2026-11-19",
      code: "EMP-2026/0385",
      title: "Consultas especializadas em cardiologia, ortopedia e neurologia ambulatorial",
      subtitle: "Policlínica Santa Clara de Jataí Ltda",
      category: "Serviços Médicos",
      status: "Liquidado",
      planned: 194300,
      executed: 194300,
      metadata: { cnpj: "09.845.221/0001-08", processo: "Credenciamento 001/2025", elemento: "3.3.90.39.50 - Serviços Médico-Hospitalares", ordemCronologica: "Liq. 19/11/2026 — Aguardando pagamento" },
    },
    {
      id: "tr-desp-2026-04",
      module: "despesas",
      year: 2026,
      date: "2026-11-14",
      code: "EMP-2026/0371",
      title: "Folha de pagamento e encargos patronais — Competência Novembro/2026",
      subtitle: "Quadro de Pessoal CONSUD GOIÁS",
      category: "Pessoal e Encargos",
      status: "Pago",
      planned: 118450,
      executed: 118450,
      metadata: { cnpj: "58.072.373/0001-58", processo: "Folha 11/2026", elemento: "3.1.90.11.00 - Vencimentos e Vantagens", ordemCronologica: "Quitado em 14/11/2026" },
    },
    {
      id: "tr-desp-2026-05",
      module: "despesas",
      year: 2026,
      date: "2026-11-08",
      code: "EMP-2026/0360",
      title: "Licenciamento de sistema de regulação regional e portal de transparência",
      subtitle: "GovTech Cerrado Sistemas Públicos Ltda",
      category: "Manutenção e TI",
      status: "Pago",
      planned: 24900,
      executed: 24900,
      metadata: { cnpj: "33.781.094/0001-91", processo: "Pregão 004/2025", elemento: "3.3.90.40.06 - Locação de Software", ordemCronologica: "OB 2026/0830" },
    },
    {
      id: "tr-desp-2025-01",
      module: "despesas",
      year: 2025,
      date: "2025-12-22",
      code: "EMP-2025/0510",
      title: "Custeio de mutirão regional de oftalmologia e cirurgias de catarata",
      subtitle: "Hospital de Olhos do Sudoeste Goiano",
      category: "Serviços Médicos",
      status: "Pago",
      planned: 640000,
      executed: 632400,
      metadata: { cnpj: "15.209.840/0001-76", processo: "Credenciamento 002/2025", elemento: "3.3.90.39.50", ordemCronologica: "Quitado em 22/12/2025" },
    },
    {
      id: "tr-desp-2024-01",
      module: "despesas",
      year: 2024,
      date: "2024-12-18",
      code: "EMP-2024/0190",
      title: "Estruturação inicial da central de compras e regulação em Jataí",
      subtitle: "Cerrado Mobiliário e Tecnologia Ltda",
      category: "Manutenção e TI",
      status: "Pago",
      planned: 185000,
      executed: 184200,
      metadata: { cnpj: "11.503.402/0001-33", processo: "Pregão 001/2024", elemento: "4.4.90.52.00 - Equipamentos", ordemCronologica: "Quitado em 18/12/2024" },
    },

    // --- RATEIO ---
    {
      id: "tr-rat-2026-01",
      module: "rateio",
      year: 2026,
      date: "2026-01-15",
      code: "CR-2026/001",
      title: "Contrato de Rateio nº 001/2026 — Custeio e Ações Regionais de Saúde",
      subtitle: "Município de Rio Verde",
      category: "Custeio Administrativo",
      status: "Adimplente",
      planned: 1120000,
      executed: 1026666.67,
      metadata: { leiAutorizativa: "Lei Municipal nº 7.418/2024", parcelas: "11 de 12 quitadas", vigencia: "01/01/2026 a 31/12/2026", populacaoBase: "225.696 hab. (IBGE)" },
    },
    {
      id: "tr-rat-2026-02",
      module: "rateio",
      year: 2026,
      date: "2026-01-15",
      code: "CR-2026/002",
      title: "Contrato de Rateio nº 002/2026 — Custeio e Polo Regional",
      subtitle: "Município de Jataí",
      category: "Custeio Administrativo",
      status: "Adimplente",
      planned: 684000,
      executed: 627000,
      metadata: { leiAutorizativa: "Lei Municipal nº 4.612/2024", parcelas: "11 de 12 quitadas", vigencia: "01/01/2026 a 31/12/2026", populacaoBase: "105.729 hab. (IBGE)" },
    },
    {
      id: "tr-rat-2026-03",
      module: "rateio",
      year: 2026,
      date: "2026-01-16",
      code: "CR-2026/003",
      title: "Contrato de Rateio nº 003/2026 — Custeio e Programa Saúde Regional",
      subtitle: "Município de Mineiros",
      category: "Programa Saúde Regional",
      status: "Adimplente",
      planned: 468000,
      executed: 429000,
      metadata: { leiAutorizativa: "Lei Municipal nº 2.190/2024", parcelas: "11 de 12 quitadas", vigencia: "01/01/2026 a 31/12/2026", populacaoBase: "70.081 hab. (IBGE)" },
    },
    {
      id: "tr-rat-2026-04",
      module: "rateio",
      year: 2026,
      date: "2026-01-16",
      code: "CR-2026/004",
      title: "Contrato de Rateio nº 004/2026 — Custeio e Especialidades Médicas",
      subtitle: "Município de Chapadão do Céu",
      category: "Programa Saúde Regional",
      status: "Adimplente",
      planned: 192000,
      executed: 176000,
      metadata: { leiAutorizativa: "Lei Municipal nº 1.482/2024", parcelas: "11 de 12 quitadas", vigencia: "01/01/2026 a 31/12/2026", populacaoBase: "12.870 hab. (IBGE)" },
    },
    {
      id: "tr-rat-2026-05",
      module: "rateio",
      year: 2026,
      date: "2026-01-18",
      code: "CR-2026/005",
      title: "Contrato de Rateio nº 005/2026 — Custeio e Exames de Imagem",
      subtitle: "Município de Santa Helena de Goiás",
      category: "Programa Saúde Regional",
      status: "Adimplente",
      planned: 294000,
      executed: 269500,
      metadata: { leiAutorizativa: "Lei Municipal nº 3.095/2024", parcelas: "11 de 12 quitadas", vigencia: "01/01/2026 a 31/12/2026", populacaoBase: "38.492 hab. (IBGE)" },
    },
    {
      id: "tr-rat-2025-01",
      module: "rateio",
      year: 2025,
      date: "2025-01-14",
      code: "CR-2025/004",
      title: "Contrato de Rateio nº 004/2025 — Exercício Encerrado",
      subtitle: "Município de Chapadão do Céu",
      category: "Custeio Administrativo",
      status: "Encerrado",
      planned: 174000,
      executed: 174000,
      metadata: { leiAutorizativa: "Lei Municipal nº 1.482/2024", parcelas: "12 de 12 quitadas", vigencia: "01/01/2025 a 31/12/2025", populacaoBase: "100% executado" },
    },
    {
      id: "tr-rat-2024-01",
      module: "rateio",
      year: 2024,
      date: "2024-03-10",
      code: "CR-2024/001",
      title: "Contrato de Rateio Inicial nº 001/2024 — Implantação do Consórcio",
      subtitle: "Município de Jataí",
      category: "Aporte de Investimento",
      status: "Encerrado",
      planned: 310000,
      executed: 310000,
      metadata: { leiAutorizativa: "Lei Municipal nº 4.612/2024", parcelas: "Quitado integralmente", vigencia: "03/2024 a 12/2024", populacaoBase: "Rateio fundador" },
    },

    // --- LICITAÇÕES ---
    {
      id: "tr-lic-2026-01",
      module: "licitacoes",
      year: 2026,
      date: "2026-11-10",
      code: "CP-003/2026",
      title: "Chamamento Público para Credenciamento de Clínicas de Diagnóstico por Imagem (Tomografia e Ressonância)",
      subtitle: "Credenciamento Contínuo — 6 clínicas habilitadas",
      category: "Credenciamento (Chamamento)",
      status: "Credenciamento Aberto",
      planned: 2800000,
      executed: 1940000,
      metadata: { criterioJulgamento: "Tabela Unificada CONSUD/SUS", pncpId: "58072373000158-1-000012/2026", dataSessao: "Fluxo contínuo 2026", pregoeiro: "Luciana Martins Costa" },
    },
    {
      id: "tr-lic-2026-02",
      module: "licitacoes",
      year: 2026,
      date: "2026-10-08",
      code: "PE-SRP-001/2026",
      title: "Registro de Preços Compartilhado para aquisição de medicamentos da Atenção Básica (186 itens)",
      subtitle: "FarmaCentro S.A. / MedGoiás Ltda / Cerrado Pharma",
      category: "Pregão Eletrônico SRP",
      status: "Homologado",
      planned: 5400000,
      executed: 3866400,
      metadata: { criterioJulgamento: "Menor preço por item", pncpId: "58072373000158-1-000007/2026", dataSessao: "08/10/2026", pregoeiro: "Luciana Martins Costa" },
    },
    {
      id: "tr-lic-2026-03",
      module: "licitacoes",
      year: 2026,
      date: "2026-09-14",
      code: "PE-SRP-002/2026",
      title: "Registro de Preços para insumos laboratoriais e reagentes para análises clínicas",
      subtitle: "Em fase de julgamento de amostras",
      category: "Pregão Eletrônico SRP",
      status: "Em andamento",
      planned: 1620000,
      executed: 0,
      metadata: { criterioJulgamento: "Menor preço por lote", pncpId: "58072373000158-1-000010/2026", dataSessao: "09/12/2026", pregoeiro: "Luciana Martins Costa" },
    },
    {
      id: "tr-lic-2026-04",
      module: "licitacoes",
      year: 2026,
      date: "2026-06-22",
      code: "DL-004/2026",
      title: "Dispensa de Licitação — Manutenção corretiva emergencial de gerador da sede administrativa",
      subtitle: "EletroPotência Jataí Ltda",
      category: "Dispensa de Licitação",
      status: "Homologado",
      planned: 18400,
      executed: 16950,
      metadata: { criterioJulgamento: "Art. 75, II da Lei 14.133/2021", pncpId: "58072373000158-1-000004/2026", dataSessao: "22/06/2026", pregoeiro: "Luciana Martins Costa" },
    },
    {
      id: "tr-lic-2025-01",
      module: "licitacoes",
      year: 2025,
      date: "2025-05-19",
      code: "CP-001/2025",
      title: "Credenciamento de consultas médicas especializadas em 14 especialidades",
      subtitle: "11 clínicas e hospitais credenciados",
      category: "Credenciamento (Chamamento)",
      status: "Homologado",
      planned: 3100000,
      executed: 2985000,
      metadata: { criterioJulgamento: "Inexigibilidade Art. 74, IV", pncpId: "58072373000158-1-000003/2025", dataSessao: "19/05/2025", pregoeiro: "Luciana Martins Costa" },
    },
    {
      id: "tr-lic-2024-01",
      module: "licitacoes",
      year: 2024,
      date: "2024-08-12",
      code: "PE-001/2024",
      title: "Aquisição de equipamentos de informática e mobiliário administrativo para sede em Jataí",
      subtitle: "Cerrado Mobiliário e Tecnologia Ltda",
      category: "Pregão Eletrônico SRP",
      status: "Homologado",
      planned: 210000,
      executed: 185000,
      metadata: { criterioJulgamento: "Menor preço por item", pncpId: "58072373000158-1-000001/2024", dataSessao: "12/08/2024", pregoeiro: "Luciana Martins Costa" },
    },

    // --- CONTRATOS ---
    {
      id: "tr-con-2026-01",
      module: "contratos",
      year: 2026,
      date: "2026-10-15",
      code: "ARP-004/2026",
      title: "Ata de Registro de Preços — Fornecimento compartilhado de medicamentos essenciais",
      subtitle: "FarmaCentro Distribuidora Hospitalar S.A.",
      category: "Ata de Registro de Preços",
      status: "Vigente",
      planned: 2150000,
      executed: 742000,
      metadata: { cnpj: "24.119.504/0001-12", fiscal: "Farm. Juliana Prado (CRF-GO 8842)", vigencia: "15/10/2026 a 14/10/2027", processoOrigem: "PE-SRP-001/2026" },
    },
    {
      id: "tr-con-2026-02",
      module: "contratos",
      year: 2026,
      date: "2026-03-04",
      code: "CT-012/2026",
      title: "Prestação de serviços de tomografia computadorizada e ressonância magnética",
      subtitle: "Instituto Diagnóstico Sudoeste Ltda",
      category: "Credenciamento",
      status: "Vigente",
      planned: 1440000,
      executed: 1084500,
      metadata: { cnpj: "18.432.910/0001-44", fiscal: "Dr. Rafael Nogueira Mendonça", vigencia: "04/03/2026 a 03/03/2027", processoOrigem: "CP-003/2026" },
    },
    {
      id: "tr-con-2026-03",
      module: "contratos",
      year: 2026,
      date: "2026-02-10",
      code: "CT-005/2026-AD1",
      title: "1º Termo Aditivo — Prorrogação de suporte e hospedagem do sistema de regulação regional",
      subtitle: "GovTech Cerrado Sistemas Públicos Ltda",
      category: "Termo Aditivo",
      status: "Aditivado",
      planned: 149400,
      executed: 124500,
      metadata: { cnpj: "33.781.094/0001-91", fiscal: "Thiago Oliveira (TI)", vigencia: "10/02/2026 a 09/02/2027", processoOrigem: "PE-004/2025" },
    },
    {
      id: "tr-con-2025-01",
      module: "contratos",
      year: 2025,
      date: "2025-06-02",
      code: "CT-008/2025",
      title: "Credenciamento de consultas ambulatoriais em cardiologia e ortopedia",
      subtitle: "Policlínica Santa Clara de Jataí Ltda",
      category: "Contrato Administrativo",
      status: "Vigente",
      planned: 980000,
      executed: 892000,
      metadata: { cnpj: "09.845.221/0001-08", fiscal: "Enf. Camila Duarte", vigencia: "02/06/2025 a 01/06/2027", processoOrigem: "CP-001/2025" },
    },

    // --- CONVÊNIOS ---
    {
      id: "tr-conv-2026-01",
      module: "convenios",
      year: 2026,
      date: "2026-04-12",
      code: "CONV-SES-019/2026",
      title: "Convênio Estadual para fortalecimento da média complexidade ambulatorial no Sudoeste Goiano",
      subtitle: "Secretaria de Estado da Saúde de Goiás (SES-GO)",
      category: "Convênio Estadual (SES-GO)",
      status: "Em execução",
      planned: 1450000,
      executed: 1087500,
      metadata: { contrapartida: "R$ 145.000,00 (Rateio)", vigencia: "12/04/2026 a 11/04/2027", planoTrabalho: "PT nº 20260412-SES", municipioBeneficiado: "Todos os 13 municípios ativos" },
    },
    {
      id: "tr-conv-2026-02",
      module: "convenios",
      year: 2026,
      date: "2026-07-05",
      code: "EMD-FED-2026/401",
      title: "Emenda Parlamentar Federal — Custeio de exames de média e alta complexidade (MAC)",
      subtitle: "Bancada Goiana / Fundo Nacional de Saúde",
      category: "Emenda Parlamentar",
      status: "Em execução",
      planned: 850000,
      executed: 850000,
      metadata: { contrapartida: "Dispensada", vigencia: "05/07/2026 a 04/07/2027", planoTrabalho: "SICONV/Transferegov nº 948210/2026", municipioBeneficiado: "Região Sudoeste de Goiás" },
    },
    {
      id: "tr-conv-2025-01",
      module: "convenios",
      year: 2025,
      date: "2025-03-18",
      code: "CONV-FNS-008/2025",
      title: "Aquisição de 4 veículos para Transporte Sanitário Regional Eletivo",
      subtitle: "Ministério da Saúde / FNS",
      category: "Convênio Federal (FNS)",
      status: "Concluído",
      planned: 1180000,
      executed: 1164000,
      metadata: { contrapartida: "R$ 24.000,00", vigencia: "18/03/2025 a 17/03/2026", planoTrabalho: "Transferegov nº 912340/2025", municipioBeneficiado: "Polos Jataí, Rio Verde e Mineiros" },
    },

    // --- SERVIDORES ---
    {
      id: "tr-srv-2026-01",
      module: "servidores",
      year: 2026,
      date: "2026-11-30",
      code: "MAT-001",
      title: "Mariana Alencar Guimarães — Secretária Executiva",
      subtitle: "Secretaria Executiva · Cargo em Comissão",
      category: "Cargo em Comissão",
      status: "Ativo",
      planned: 14800,
      executed: 11420.5,
      metadata: { cargaHoraria: "40h semanais", admissao: "02/05/2024", atoNomeacao: "Portaria 001/2024", competencia: "Novembro/2026" },
    },
    {
      id: "tr-srv-2026-02",
      module: "servidores",
      year: 2026,
      date: "2026-11-30",
      code: "MAT-004",
      title: "Dr. Rafael Nogueira Mendonça — Diretor Técnico de Regulação",
      subtitle: "Diretoria de Saúde · Cargo em Comissão",
      category: "Cargo em Comissão",
      status: "Ativo",
      planned: 13200,
      executed: 10290,
      metadata: { cargaHoraria: "40h semanais", admissao: "15/06/2024", atoNomeacao: "Portaria 009/2024", competencia: "Novembro/2026" },
    },
    {
      id: "tr-srv-2026-03",
      module: "servidores",
      year: 2026,
      date: "2026-11-30",
      code: "MAT-009",
      title: "Luciana Martins Costa — Agente de Contratação / Pregoeira",
      subtitle: "Licitações · Servidora Cedida (Jataí)",
      category: "Servidor Cedido",
      status: "Cedido com Ônus",
      planned: 8950,
      executed: 7180.4,
      metadata: { cargaHoraria: "40h semanais", admissao: "10/08/2024", atoNomeacao: "Termo de Cessão 002/2024", competencia: "Novembro/2026" },
    },
    {
      id: "tr-srv-2026-04",
      module: "servidores",
      year: 2026,
      date: "2026-11-30",
      code: "MAT-012",
      title: "Juliana Prado Ferreira — Farmacêutica Coordenadora de Compras",
      subtitle: "Central Farmacêutica · Emprego Público CLT",
      category: "Emprego Público CLT",
      status: "Ativo",
      planned: 7600,
      executed: 6145.8,
      metadata: { cargaHoraria: "40h semanais", admissao: "03/02/2025", atoNomeacao: "PSS 001/2025", competencia: "Novembro/2026" },
    },
    {
      id: "tr-srv-2026-05",
      module: "servidores",
      year: 2026,
      date: "2026-11-30",
      code: "MAT-015",
      title: "Carlos Eduardo Rezende — Controlador Interno",
      subtitle: "Controle Interno · Emprego Público CLT",
      category: "Emprego Público CLT",
      status: "Ativo",
      planned: 9400,
      executed: 7490.2,
      metadata: { cargaHoraria: "40h semanais", admissao: "12/02/2025", atoNomeacao: "PSS 001/2025", competencia: "Novembro/2026" },
    },
    {
      id: "tr-srv-2025-01",
      module: "servidores",
      year: 2025,
      date: "2025-12-20",
      code: "QUADRO-2025",
      title: "Tabela Consolidada de Padrão Remuneratório e Folha Anual — 2025",
      subtitle: "14 empregados públicos e cedidos",
      category: "Emprego Público CLT",
      status: "Ativo",
      planned: 1142000,
      executed: 928400,
      metadata: { cargaHoraria: "30h e 40h", admissao: "Consolidado 2025", atoNomeacao: "Resolução 004/2025", competencia: "Exercício 2025" },
    },

    // --- DIÁRIAS ---
    {
      id: "tr-dia-2026-01",
      module: "diarias",
      year: 2026,
      date: "2026-11-12",
      code: "DIA-2026/048",
      title: "Participação em reunião técnica na SES-GO sobre pactuação regional MAC e cirurgias eletivas",
      subtitle: "Mariana Alencar Guimarães (Secretária Executiva)",
      category: "Diária Estadual (Goiânia)",
      status: "Comprovada",
      planned: 2,
      executed: 1120,
      metadata: { destino: "Goiânia – GO", periodo: "12/11/2026 a 13/11/2026", quantidade: "2 diárias", veiculo: "Veículo oficial CONSUD" },
    },
    {
      id: "tr-dia-2026-02",
      module: "diarias",
      year: 2026,
      date: "2026-10-21",
      code: "DIA-2026/041",
      title: "Capacitação do Sistema Avalia / PNTP promovida pelo TCM-GO",
      subtitle: "Carlos Eduardo Rezende (Controlador Interno)",
      category: "Diária Estadual (Goiânia)",
      status: "Comprovada",
      planned: 2,
      executed: 960,
      metadata: { destino: "Goiânia – GO", periodo: "21/10/2026 a 22/10/2026", quantidade: "2 diárias", veiculo: "Transporte rodoviário" },
    },
    {
      id: "tr-dia-2026-03",
      module: "diarias",
      year: 2026,
      date: "2026-09-09",
      code: "DIA-2026/034",
      title: "Audiência no Ministério da Saúde para acompanhamento de emendas parlamentares MAC",
      subtitle: "Dr. Rafael Nogueira Mendonça (Diretor Técnico)",
      category: "Diária Interestadual (Brasília)",
      status: "Comprovada",
      planned: 2,
      executed: 1680,
      metadata: { destino: "Brasília – DF", periodo: "09/09/2026 a 10/09/2026", quantidade: "2 diárias", veiculo: "Veículo oficial CONSUD" },
    },
    {
      id: "tr-dia-2026-04",
      module: "diarias",
      year: 2026,
      date: "2026-01-05",
      code: "RES-002/2026",
      title: "Tabela Oficial de Valores de Diárias Vigente (Regional R$ 280 / Estadual R$ 560 / Interestadual R$ 840)",
      subtitle: "Resolução CONSUD nº 002/2026",
      category: "Tabela de Valores",
      status: "Tabela Vigente",
      planned: 1,
      executed: 560,
      metadata: { destino: "Todo o território nacional", periodo: "Vigência 2026", quantidade: "Valores unitários", veiculo: "Norma geral" },
    },

    // --- PLANEJAMENTO ---
    {
      id: "tr-pln-2026-01",
      module: "planejamento",
      year: 2026,
      date: "2026-10-30",
      code: "RREO-5B-2026",
      title: "Relatório Resumido da Execução Orçamentária (RREO) — 5º Bimestre de 2026",
      subtitle: "Contabilidade e Controle Interno CONSUD",
      category: "RREO e RGF",
      status: "Publicado",
      planned: 7595000,
      executed: 6802330.5,
      metadata: { protocoloTcm: "TCM-GO 2026.058072.091", resolucao: "LRF Art. 52", periodicidade: "Bimestral", exercicioRef: "2026" },
    },
    {
      id: "tr-pln-2026-02",
      module: "planejamento",
      year: 2026,
      date: "2026-09-25",
      code: "RGF-2Q-2026",
      title: "Relatório de Gestão Fiscal (RGF) — 2º Quadrimestre de 2026",
      subtitle: "Secretaria Executiva / Contabilidade",
      category: "RREO e RGF",
      status: "Publicado",
      planned: 1510000,
      executed: 1412000,
      metadata: { protocoloTcm: "TCM-GO 2026.058072.074", resolucao: "LRF Art. 54", periodicidade: "Quadrimestral", exercicioRef: "2026" },
    },
    {
      id: "tr-pln-2026-03",
      module: "planejamento",
      year: 2026,
      date: "2026-01-08",
      code: "LOA-2026",
      title: "Orçamento Anual do CONSUD GOIÁS (LOA 2026) e Quadro de Detalhamento de Despesas",
      subtitle: "Assembleia Geral dos Prefeitos",
      category: "LOA / LDO / PPA",
      status: "Aprovado em Assembleia",
      planned: 7595000,
      executed: 6802330.5,
      metadata: { protocoloTcm: "TCM-GO 2026.058072.002", resolucao: "Resolução Orçamentária 001/2026", periodicidade: "Anual", exercicioRef: "2026" },
    },
    {
      id: "tr-pln-2026-04",
      module: "planejamento",
      year: 2026,
      date: "2026-01-12",
      code: "PCA-2026",
      title: "Plano de Contratações Anual (PCA) — Exercício 2026",
      subtitle: "Departamento de Licitações e Compras Compartilhadas",
      category: "Plano de Contratações Anual (PCA)",
      status: "Publicado",
      planned: 9820000,
      executed: 5823350,
      metadata: { protocoloTcm: "PNCP PCA 2026", resolucao: "Lei 14.133/2021 Art. 12 VII", periodicidade: "Anual", exercicioRef: "2026" },
    },
    {
      id: "tr-pln-2025-01",
      module: "planejamento",
      year: 2025,
      date: "2026-03-27",
      code: "PCA-TCM-2025",
      title: "Prestação de Contas Anual (Balanço Geral) e Relatório de Gestão 2025 — Parecer Prévio TCM-GO",
      subtitle: "Tribunal de Contas dos Municípios de Goiás",
      category: "Prestação de Contas Anual (TCM-GO)",
      status: "Parecer Emitido",
      planned: 5800000,
      executed: 5542100,
      metadata: { protocoloTcm: "Processo TCM-GO nº 09142/2026", resolucao: "Contas Aprovadas sem Ressalvas", periodicidade: "Anual", exercicioRef: "2025" },
    },
    {
      id: "tr-pln-2024-01",
      module: "planejamento",
      year: 2024,
      date: "2025-03-28",
      code: "PCA-TCM-2024",
      title: "Prestação de Contas Anual (Balanço de Implantação) — Exercício 2024",
      subtitle: "Assembleia Geral / TCM-GO",
      category: "Prestação de Contas Anual (TCM-GO)",
      status: "Parecer Emitido",
      planned: 1290000,
      executed: 1210500,
      metadata: { protocoloTcm: "Processo TCM-GO nº 04118/2025", resolucao: "Aprovado em Assembleia Geral", periodicidade: "Anual", exercicioRef: "2024" },
    },

    // --- ATOS CONSTITUTIVOS E NORMATIVOS ---
    {
      id: "tr-ato-2024-01",
      module: "atos",
      year: 2024,
      date: "2024-04-10",
      code: "ESTATUTO-2024",
      title: "Protocolo de Intenções, Contrato de Consórcio Público e Estatuto Social Consolidado do CONSUD GOIÁS",
      subtitle: "Assembleia Geral Constituinte",
      category: "Estatuto e Protocolo de Intenções",
      status: "Vigente",
      planned: 0,
      executed: 0,
      metadata: { publicacaoOficial: "Diário Oficial dos Municípios de Goiás (AGM)", signatario: "Prefeitos Fundadores", vigencia: "Indeterminada", abrangencia: "Municípios do Sudoeste de Goiás" },
    },
    {
      id: "tr-ato-2026-01",
      module: "atos",
      year: 2026,
      date: "2026-11-24",
      code: "ATA-AG-004/2026",
      title: "Ata da 4ª Assembleia Geral Ordinária de 2026 — Pactuação de Exames e Plano de Trabalho 2027",
      subtitle: "Assembleia Geral CONSUD GOIÁS",
      category: "Ata de Assembleia Geral",
      status: "Publicado",
      planned: 0,
      executed: 0,
      metadata: { publicacaoOficial: "DOM-GO Edição 3942", signatario: "Presidência e Prefeitos Consorciados", vigencia: "Imediata", abrangencia: "Todos os municípios" },
    },
    {
      id: "tr-ato-2026-02",
      module: "atos",
      year: 2026,
      date: "2026-08-19",
      code: "RES-007/2026",
      title: "Resolução Normativa nº 007/2026 — Regulamenta a Matriz de Transparência PNTP, e-SIC e Dados Abertos",
      subtitle: "Diretoria Executiva",
      category: "Resolução Normativa",
      status: "Vigente",
      planned: 0,
      executed: 0,
      metadata: { publicacaoOficial: "DOM-GO Edição 3880", signatario: "Presidência do CONSUD", vigencia: "Vigente", abrangencia: "Portal e Unidades" },
    },
    {
      id: "tr-ato-2025-01",
      module: "atos",
      year: 2025,
      date: "2025-07-03",
      code: "PORT-018/2025",
      title: "Portaria nº 018/2025 — Designa o Encarregado pelo Tratamento de Dados Pessoais (DPO / LGPD)",
      subtitle: "Secretaria Executiva",
      category: "Portaria Administrativa",
      status: "Vigente",
      planned: 0,
      executed: 0,
      metadata: { publicacaoOficial: "DOM-GO Edição 3610", signatario: "Mariana Alencar Guimarães", vigencia: "Vigente", abrangencia: "LGPD Art. 41" },
    },

    // --- SAÚDE CONSORCIADA ---
    {
      id: "tr-sau-2026-01",
      module: "saude",
      year: 2026,
      date: "2026-11-25",
      code: "CRED-IMG-01",
      title: "Tomografia Computadorizada, Ressonância Magnética e Ultrassonografia com Doppler",
      subtitle: "Instituto Diagnóstico Sudoeste Ltda (Polo Jataí e Rio Verde)",
      category: "Rede Credenciada e Escalas",
      status: "Credenciado",
      planned: 650,
      executed: 590,
      metadata: { municipioAtendimento: "Jataí / Rio Verde", horario: "Seg a Sáb, 7h às 19h", tempoMedioEspera: "9 dias úteis", criterioAcesso: "Regulação via Secretaria Municipal de Saúde" },
    },
    {
      id: "tr-sau-2026-02",
      module: "saude",
      year: 2026,
      date: "2026-11-25",
      code: "CRED-ESP-04",
      title: "Consultas Especializadas: Cardiologia, Ortopedia, Neurologia, Oftalmologia e Endocrinologia",
      subtitle: "Policlínica Santa Clara & Clínica São Lucas",
      category: "Tabela de Exames e Consultas",
      status: "Disponível",
      planned: 1400,
      executed: 1285,
      metadata: { municipioAtendimento: "Jataí / Mineiros / Santa Helena", horario: "Seg a Sex, 7h30 às 18h", tempoMedioEspera: "12 dias úteis", criterioAcesso: "Guia de Regulação SUS Municipal" },
    },
    {
      id: "tr-sau-2026-03",
      module: "saude",
      year: 2026,
      date: "2026-11-29",
      code: "REG-FILA-11/2026",
      title: "Boletim Mensal da Fila Regional de Regulação (Consultas, Exames e Eletivas)",
      subtitle: "Central Regional de Regulação CONSUD GOIÁS",
      category: "Regulação e Fila Regional",
      status: "Regulado",
      planned: 2150,
      executed: 1875,
      metadata: { municipioAtendimento: "13 municípios consorciados", horario: "Atualização semanal", tempoMedioEspera: "11 dias (média regional)", criterioAcesso: "Classificação de risco clínico" },
    },
    {
      id: "tr-sau-2026-04",
      module: "saude",
      year: 2026,
      date: "2026-11-28",
      code: "REMUME-SRP-2026",
      title: "Relação Regional de Medicamentos Compartilhados (186 itens da Atenção Básica)",
      subtitle: "Central de Abastecimento Farmacêutico CONSUD",
      category: "Medicamentos Compartilhados",
      status: "Em Estoque",
      planned: 186,
      executed: 182,
      metadata: { municipioAtendimento: "Distribuição nas farmácias municipais", horario: "97,8% de abastecimento", tempoMedioEspera: "Entrega mensal programada", criterioAcesso: "Receita SUS nas UBS municipais" },
    },

    // --- OBRAS ---
    {
      id: "tr-obr-2026-01",
      module: "obras",
      year: 2026,
      date: "2026-11-20",
      code: "DECL-OBRAS-2026",
      title: "Declaração Oficial: Inexistência de Obras Paralisadas sob responsabilidade do CONSUD GOIÁS",
      subtitle: "Controle Interno e Engenharia",
      category: "Declaração Negativa (Paralisadas)",
      status: "Sem obras paralisadas",
      planned: 0,
      executed: 0,
      metadata: { percentualExecucao: "Não há obras paralisadas", prazoConclusao: "Posição em Novembro/2026", localidade: "Sede Jataí e polos regionais", fiscalTecnico: "Carlos Eduardo Rezende" },
    },
    {
      id: "tr-obr-2025-01",
      module: "obras",
      year: 2025,
      date: "2025-08-30",
      code: "CT-OBR-002/2025",
      title: "Adequação de acessibilidade, rampa e recepção da Sede Administrativa e Central de Regulação em Jataí",
      subtitle: "Construtora Planalto Sudoeste Ltda",
      category: "Reforma e Adequação",
      status: "Concluída",
      planned: 245000,
      executed: 241800,
      metadata: { percentualExecucao: "100% concluída e recebida", prazoConclusao: "Entregue em 30/08/2025", localidade: "Rua das Palmeiras, 460, Jataí – GO", fiscalTecnico: "Eng. Marcos Vinícius Prado (CREA-GO)" },
    },
  ];

  for (const r of records) {
    await db()
      .prepare(
        `INSERT OR IGNORE INTO transparency_records
         (id, module, exercise_year, reference_date, code, title, subtitle, category, status_label, amount_planned, amount_executed, document_url, metadata_json, publish_status, author_id, created_at, updated_at)
         VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      )
      .run(
        r.id,
        r.module,
        r.year,
        r.date,
        r.code,
        r.title,
        r.subtitle,
        r.category,
        r.status,
        r.planned,
        r.executed,
        `/api/dados/${r.module}?year=${r.year}&format=json`,
        JSON.stringify(r.metadata),
        "publicado",
        "usr-admin-consud",
        now,
        now,
      );
  }
}


