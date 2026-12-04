DELETE FROM news_articles
WHERE id IN ('news-01', 'news-02', 'news-03', 'news-04', 'news-05', 'news-06');

INSERT INTO news_articles
  (id, slug, title, summary, content, category, image_url, image_alt, featured, status, author_id, published_at, created_at, updated_at)
VALUES
(
  'news-real-01',
  'assembleia-geral-chapadao-do-ceu-reconduz-diretoria-consud-2027-2028',
  'Assembleia Geral em Chapadão do Céu reconduz Geneilton Assis e Vinícius Terin na diretoria do CONSUD GOIÁS',
  'Prefeitos e secretários municipais de saúde reuniram-se em Chapadão do Céu em 26 de novembro de 2026 para eleição da diretoria do biênio 2027/2028 e alinhamento da assistência regional.',
  'Em Assembleia Geral Ordinária realizada no município de Chapadão do Céu (GO), no dia 26 de novembro de 2026, os chefes do Poder Executivo dos municípios integrantes do Consórcio Intermunicipal de Saúde do Sudoeste de Goiás (CONSUD GOIÁS) definiram a condução da diretoria para o próximo mandato de dois anos (biênio 2027/2028).

A eleição reconduziu o prefeito de Jataí, Geneilton Filho de Assis, à presidência do consórcio, ao lado do prefeito de Chapadão do Céu, Vinícius Marcondes Camargo Terin, na mesa diretora. O encontro contou com a presença da prefeita de Serranópolis, Zilmar Silva, além de gestores e secretários municipais de saúde dos municípios consorciados (Chapadão do Céu, Doverlândia, Jataí, Perolândia, Santa Rita do Araguaia e Serranópolis).

Convocada previamente pelo Diário Oficial Eletrônico do Município de Jataí, a reunião reforçou a cooperação interfederativa para ampliar a oferta regional de consultas especializadas, exames de média complexidade e compras públicas compartilhadas pelo SUS.

Fontes públicas consultadas: Diário Oficial Eletrônico de Jataí, Portal Oficial de Chapadão do Céu e Folha do Sudoeste (novembro de 2026).',
  'Assembleia Geral',
  '/images/news-assembleia-chapadao-2026.jpg',
  'Assembleia Geral de prefeitos e secretários municipais de saúde do CONSUD GOIÁS realizada em Chapadão do Céu',
  1,
  'publicado',
  'usr-admin-consud',
  '2026-11-26T15:00:00-03:00',
  '2026-12-03T23:25:00-03:00',
  '2026-12-03T23:25:00-03:00'
),
(
  'news-real-02',
  'pregao-eletronico-01-2026-compra-compartilhada-medicamentos-cbaf',
  'CONSUD GOIÁS lança Pregão Eletrônico de R$ 9,63 milhões para compra compartilhada de medicamentos básicos (CBAF)',
  'Processo nº 058/2026 (Pregão Eletrônico nº 01/2026) reúne a demanda de Chapadão do Céu, Jataí, Perolândia, Santa Rita do Araguaia e Serranópolis sob a Lei nº 14.133/2021.',
  'O Consórcio Intermunicipal de Saúde do Sudoeste de Goiás (CONSUD GOIÁS) publicou no Portal Nacional de Contratações Públicas (PNCP) o Pregão Eletrônico nº 01/2026 (Processo Administrativo nº 058/2026) destinado ao Registro de Preços para aquisição compartilhada de medicamentos e insumos farmacêuticos do Componente Básico da Assistência Farmacêutica (CBAF).

Com valor global estimado em R$ 9.630.382,12, o certame consolida em lotes regionais o abastecimento das redes municipais de saúde de Chapadão do Céu, Jataí, Perolândia, Santa Rita do Araguaia e Serranópolis, nos termos da Nova Lei de Licitações e Contratos (Lei Federal nº 14.133/2021).

A compra centralizada permite ganho de escala, redução de custos unitários para as prefeituras consorciadas e maior regularidade na entrega de medicamentos essenciais nas farmácias básicas do SUS na região.

Fontes públicas consultadas: Portal Nacional de Contratações Públicas (PNCP) e Portal de Compras Públicas (outubro/novembro de 2026).',
  'Compras Compartilhadas',
  '/images/news-pregao-cbaf-2026.jpg',
  'Farmacêuticos conferindo estoque organizado de medicamentos da atenção básica em central regional do Sudoeste de Goiás',
  0,
  'publicado',
  'usr-admin-consud',
  '2026-10-28T10:00:00-03:00',
  '2026-12-03T23:25:00-03:00',
  '2026-12-03T23:25:00-03:00'
),
(
  'news-real-03',
  'consud-implanta-sistema-eletronico-compras-integrado-pncp',
  'CONSUD GOIÁS contrata sistema eletrônico de compras públicas integrado ao PNCP',
  'Processo Administrativo nº 044/2026 (Dispensa nº 07/2026) digitaliza pregões, contratações diretas e procedimentos auxiliares do consórcio em Jataí.',
  'Com foco em governança digital e transparência ativa, o CONSUD GOIÁS conduziu o Processo Administrativo nº 044/2026 (Dispensa de Licitação nº 07/2026) para contratação de sistema eletrônico de compras públicas com integração nativa ao Portal Nacional de Contratações Públicas (PNCP).

A ferramenta possibilita a condução inteiramente digital de pregões eletrônicos, dispensas eletrônicas, inexigibilidades e procedimentos auxiliares previstos na Lei Federal nº 14.133/2021, ampliando a competitividade de fornecedores e o controle social dos gastos públicos.

A operação ocorre a partir da sede administrativa do consórcio em Jataí (GO), conectando os setores de compras e as secretarias municipais de saúde dos entes consorciados.

Fonte pública consultada: Portal Nacional de Contratações Públicas (PNCP) — CNPJ 58.072.373/0001-58 (2026).',
  'Governança e Transparência',
  '/images/news-sistema-pncp-jatai-2026.jpg',
  'Analistas de compras públicas operando sistema eletrônico integrado ao PNCP em escritório administrativo de Jataí',
  0,
  'publicado',
  'usr-admin-consud',
  '2026-09-15T14:20:00-03:00',
  '2026-12-03T23:25:00-03:00',
  '2026-12-03T23:25:00-03:00'
),
(
  'news-real-04',
  'sede-consud-jatai-recebe-equipamentos-informatica-2026',
  'Sede administrativa do CONSUD GOIÁS em Jataí amplia infraestrutura com novos equipamentos de informática',
  'Processo Administrativo nº 048/2026 dotou os postos de trabalho da sede no Setor Sítios de Recreio Alvorada com computadores desktop, monitores e nobreaks.',
  'Para sustentar a expansão dos processos compartilhados e do atendimento administrativo aos municípios do Sudoeste Goiano, o CONSUD GOIÁS realizou, por meio do Processo Administrativo nº 048/2026, a aquisição de equipamentos de informática para sua sede em Jataí – GO.

Foram incorporados computadores desktop, monitores e nobreaks destinados à estruturação completa dos postos de trabalho administrativos e técnicos localizados na Rua das Palmeiras, nº 460, Setor Sítios de Recreio Alvorada.

O investimento fortalece a capacidade operacional da Secretaria Executiva, do departamento de licitações compartilhadas e das equipes responsáveis pelas prestações de contas junto aos municípios e ao TCM-GO.

Fonte pública consultada: Portal Nacional de Contratações Públicas (PNCP) — Processo Administrativo nº 048/2026.',
  'Estruturação',
  '/images/news-sede-informatica-jatai-2026.jpg',
  'Sala administrativa equipada com novos computadores, monitores e nobreaks na sede do CONSUD GOIÁS em Jataí',
  0,
  'publicado',
  'usr-admin-consud',
  '2026-08-22T11:10:00-03:00',
  '2026-12-03T23:25:00-03:00',
  '2026-12-03T23:25:00-03:00'
),
(
  'news-real-05',
  'assembleia-geral-ordinaria-julho-2026-planejamento-assessoria-juridica',
  'Assembleia Geral em Jataí define planejamento regional da saúde e estruturação jurídica do CONSUD GOIÁS',
  'Reunião convocada em julho de 2026 alinhou pautas junto à CIR Sudoeste II e ao Hospital Estadual de Jataí, além do suporte jurídico em Direito Público e da Saúde.',
  'Sob convocação oficial publicada no Diário Oficial Eletrônico de Jataí e presidência de Geneilton Filho de Assis, os prefeitos dos municípios consorciados participaram, em julho de 2026, da Assembleia Geral Ordinária do CONSUD GOIÁS.

A agenda concentrou o alinhamento regional de atendimento especializado em sintonia com a Comissão Intergestores Regional (CIR) Sudoeste II e o fluxo de média e alta complexidade junto a unidades de referência, incluindo o Hospital Estadual de Jataí Dr. Serafim de Carvalho (HEJ).

No âmbito administrativo, o consórcio também formalizou, pelos Processos Administrativos nº 006/2026 e nº 007/2026 (Art. 74, inciso III, alínea "c", da Lei nº 14.133/2021), a contratação de consultoria e assessoria jurídica especializada em Direito Público, Administrativo, Municipalista e da Saúde para respaldar contratos de rateio, credenciamentos e compras compartilhadas.

Fontes públicas consultadas: Diário Oficial Eletrônico de Jataí, Prefeitura de Jataí (CIR Sudoeste II) e PNCP (2026).',
  'Assembleia Geral',
  '/images/news-assembleia-jatai-2026.jpg',
  'Reunião plenária de prefeitos e gestores públicos de saúde da Região Sudoeste II em Jataí',
  0,
  'publicado',
  'usr-admin-consud',
  '2026-07-14T16:00:00-03:00',
  '2026-12-03T23:25:00-03:00',
  '2026-12-03T23:25:00-03:00'
),
(
  'news-real-06',
  'lei-municipal-jatai-fortalece-sede-consud-regiao-sudoeste-ii',
  'Lei Municipal de Jataí apoia instalação da sede do CONSUD GOIÁS e consolida polo regional do Sudoeste II',
  'Lei Ordinária nº 4.871/2025 viabilizou suporte estrutural à sede administrativa em Jataí para atender mais de 230 mil habitantes na Região de Saúde Sudoeste II.',
  'A atuação conjunta entre o município-polo de Jataí e os entes consorciados avançou com a sanção da Lei Ordinária Municipal nº 4.871/2025, que autorizou apoio institucional e cessão de uso de infraestrutura para o funcionamento regular do CONSUD GOIÁS no município.

Instalado no Setor Sítios de Recreio Alvorada, em Jataí, o consórcio atua de forma integrada às pactuações da Secretaria de Estado da Saúde de Goiás (SES-GO) e do COSEMS/GO para a Região de Saúde Sudoeste II, que abrange uma população superior a 230 mil habitantes.

A consolidação da sede física permitiu centralizar rotinas administrativas, ampliar o diálogo com os secretários municipais de saúde e acelerar a preparação de credenciamentos e pregões regionais.

Fontes públicas consultadas: Legislação Municipal de Jataí (Lei nº 4.871/2025), SES-GO e COSEMS/GO.',
  'Institucional',
  '/images/news-sede-jatai-2025.jpg',
  'Fachada diurna da sede administrativa institucional do CONSUD GOIÁS em bairro arborizado de Jataí',
  0,
  'publicado',
  'usr-admin-consud',
  '2025-08-15T09:30:00-03:00',
  '2026-12-03T23:25:00-03:00',
  '2026-12-03T23:25:00-03:00'
),
(
  'news-real-07',
  'municipios-sudoeste-goias-fundam-consud-e-aprovam-estatuto-social',
  'Municípios do Sudoeste de Goiás fundam o CONSUD GOIÁS em Assembleia Geral e aprovam Estatuto Social',
  'Criado em 19 de abril de 2024 em assembleia de prefeitos em Jataí, o consórcio aprovou seu Estatuto Social em julho de 2024 e publicou os atos nos Diários Oficiais.',
  'Em Assembleia Geral realizada em 19 de abril de 2024, municípios do Sudoeste goiano formalizaram a criação do Consórcio Intermunicipal de Saúde do Sudoeste de Goiás (CONSUD GOIÁS), autarquia interfederativa voltada à gestão associada de ações e serviços de saúde pelo SUS.

Na assembleia de fundação, o então prefeito de Jataí, Humberto Machado, foi eleito o primeiro presidente do consórcio, contando com a participação ativa dos prefeitos de Chapadão do Céu (Vinícius Terin), Serranópolis (Tárcio Dutra), Santa Rita do Araguaia (Carlos Tadeu Rocha Vieira), Perolândia (Grete Elisa Balz Rocha) e Doverlândia (Genilva Kátia Rodrigues de Assis).

Em sequência, em 5 de julho de 2024, a Assembleia Geral aprovou o Estatuto Social do CONSUD GOIÁS (Ata nº 02/2024), cujo extrato foi publicado em outubro de 2024 no Diário Oficial Eletrônico do Município de Jataí e no Diário Oficial do Estado de Goiás, consolidando sua estrutura jurídica e financeira.

Fontes públicas consultadas: Jornal A Tribuna (22/04/2024), Jataí News e Prefeitura de Santa Rita do Araguaia (extrato do Estatuto Social).',
  'Institucional',
  '/images/news-fundacao-consud-2024.jpg',
  'Prefeitos do Sudoeste de Goiás assinando o protocolo de fundação do CONSUD GOIÁS em solenidade oficial em Jataí',
  0,
  'publicado',
  'usr-admin-consud',
  '2024-04-22T10:00:00-03:00',
  '2026-12-03T23:25:00-03:00',
  '2026-12-03T23:25:00-03:00'
)
ON CONFLICT (id) DO NOTHING;
