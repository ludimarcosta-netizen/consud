# Legislação e Diretrizes de Transparência para Consórcios Públicos Intermunicipais (CONSUD GOIÁS)

Este documento consolida os fundamentos jurídicos, técnicos e normativos aplicáveis ao Portal Institucional e da Transparência do **CONSUD GOIÁS — Consórcio Intermunicipal de Saúde do Sudoeste de Goiás** (Associação Pública Interfederativa de Direito Público, CNPJ `58.072.373/0001-58`, sede em Jataí – GO).

---

## 1. Marco Legal Obrigatório

1. **Constituição Federal de 1988 (Art. 37, caput e § 3º; Art. 165, § 3º)**
   - Princípio constitucional da publicidade dos atos administrativos, participação cidadã e divulgação de execução orçamentária.
2. **Lei Federal nº 11.107/2005 e Decreto Federal nº 6.017/2007 (Lei dos Consórcios Públicos)**
   - Exige publicidade oficial do **Protocolo de Intenções**, **Leis Municipais Ratificadoras**, **Contrato de Consórcio Público**, **Estatuto Social**, **Contratos de Rateio**, **Contratos de Programa**, atas da **Assembleia Geral** e prestações de contas anuais perante os entes consorciados e Tribunais de Contas.
3. **Lei de Responsabilidade Fiscal — LRF (LC nº 101/2000, Art. 48 e 48-A), LC nº 131/2009 e Decreto nº 10.540/2020 (SIAFIC)**
   - Liberação em tempo real de informações pormenorizadas sobre execução orçamentária e financeira (receitas arrecadadas, empenhos, liquidações, pagamentos, credores e histórico), além de publicação do **PPA**, **LDO**, **LOA**, **RREO**, **RGF** e **Balanço Anual**.
4. **Lei de Acesso à Informação — LAI (Lei Federal nº 12.527/2011)**
   - Impõe **transparência ativa** (publicação espontânea na internet com ferramentas de pesquisa e exportação em formatos abertos/legíveis por máquina como CSV e JSON) e **transparência passiva** por meio do **e-SIC** (atendimento em até 20 dias, prorrogáveis por mais 10 mediante justificativa, geração de protocolo e relatório estatístico anual).
5. **Nova Lei de Licitações e Contratos (Lei Federal nº 14.133/2021)**
   - Obriga a divulgação integral de **editais**, **pregões eletrônicos (SRP — compras compartilhadas)**, **dispensas**, **inexigibilidades**, **chamamentos públicos / credenciamentos de prestadores de saúde**, **Plano de Contratações Anual (PCA)**, **contratos**, **atas de registro de preços**, **termos aditivos**, **fiscais de contrato**, **ordem cronológica de pagamentos** e **sanções administrativas**, com integração ao PNCP.
6. **Lei nº 13.460/2017 (Código de Defesa dos Usuários de Serviços Públicos)**
   - Exige **Ouvidoria Pública**, **Carta de Serviços ao Usuário** e **Pesquisas de Satisfação** com prazos claros de resposta.
7. **LGPD (Lei nº 13.709/2018) e Lei do Governo Digital (Lei nº 14.129/2021)**
   - Impõe identificação do **Encarregado pelo Tratamento de Dados Pessoais (DPO)**, **Política de Privacidade**, proteção de identidade em denúncias na Ouvidoria e oferta de **Dados Abertos** via API estruturada.

---

## 2. Matriz de Critérios PNTP (ATRICON / TCM-GO — 2025/2026)

Os consórcios públicos sob jurisdição do **TCM-GO** (Sistema Avalia) são avaliados pela matriz unificada do **Programa Nacional de Transparência Pública (PNTP / ATRICON)**:

- **Níveis de exigibilidade**:
  - **Essenciais (eliminatórios para certificação)**: 100% obrigatórios (ex.: receitas, despesas, empenhos, pagamentos, contratos de rateio, relatórios fiscais, e-SIC ativo).
  - **Obrigatórios**: decorrentes da LAI, LRF e resoluções dos Tribunais de Contas (RH, diárias, licitações, convênios, atos constitutivos, saúde).
  - **Recomendados**: boas práticas (dados abertos, acessibilidade avançada, pesquisa global, série histórica expandida).
- **Fatores técnicos avaliados por critério**:
  - **Disponibilidade (30%)**: informação acessível sem cadastro prévio.
  - **Atualidade (30%)**: atualização tempestiva (até 30 dias).
  - **Série Histórica (20%)**: disponibilização de exercícios anteriores (mínimo 3 anos: 2024, 2025 e 2026).
  - **Gravação de Relatórios (10%)**: exportação em formatos abertos (CSV, JSON).
  - **Ferramenta de Pesquisa (10%)**: busca textual e filtros por exercício, categoria e situação.
- **Certificações Radar da Transparência**: Selos **Diamante**, **Ouro** e **Prata** (exigem 100% dos critérios essenciais).

---

## 3. Benchmarks de Consórcios Goianos Analisados

A arquitetura de módulos e publicações considera as práticas adotadas por consórcios intermunicipais de Goiás e pelo CONSUD:
- **CIDERSP** (`cidersp.go.gov.br`): receitas, despesas, folha, licitações, contratos, atas de assembleias, resoluções, estatuto e protocolo de intenções.
- **CM3R** (`cm3r.go.gov.br`): contratos, convênios, leis ratificadoras municipais, relatórios de rateio, prestações de contas ao TCM-GO, estatuto e protocolo de intenções.
- **CISBAN** (`cisban.go.gov.br`): pregões eletrônicos (SRP), atas, portarias, biblioteca documental e transparência pública.
- **CIGIRS** (`cigirs.go.gov.br`): contratos por município consorciado, histórico de licitações e atos de implantação.
- **CISCENO / CONSUD** (`cisceno.go.gov.br` / `consud.org`): credenciamento de prestadores de serviços de saúde (inexigibilidade / chamamento público), compras compartilhadas de medicamentos/insumos e e-SIC.

---

## 4. Mapeamento para os 12 Módulos do Portal CONSUD GOIÁS

| Módulo (`/transparencia/[modulo]`) | Obrigação Legal / Dimensão PNTP | Principais Dados Exibidos |
|---|---|---|
| `receitas` | LRF / PNTP Essencial | Previsão, arrecadação, repasses de rateio, FNS/SUS e rendimentos |
| `despesas` | LRF / SIAFIC / PNTP Essencial | Empenho, liquidação, pagamento, credor, fonte, ordem cronológica |
| `rateio` | Lei 11.107/2005 / TCM-GO | Contratos de rateio e programa por município, lei ratificadora, previsto x executado |
| `licitacoes` | Lei 14.133/2021 / PNTP | Pregões SRP, credenciamentos de saúde, dispensas, inexigibilidades e PNCP |
| `contratos` | Lei 14.133/2021 / PNTP | Contratos, Atas SRP, aditivos, fiscais designados e vigência |
| `convenios` | LRF / LAI / PNTP | Convênios recebidos/concedidos, emendas parlamentares, FNS e SES-GO |
| `servidores` | LAI / PNTP | Folha de pagamento, servidores cedidos, quadro de pessoal e padrão remuneratório |
| `diarias` | LAI / PNTP | Diárias concedidas, beneficiário, destino, justificativa, tabela de valores |
| `planejamento` | LRF / Lei 11.107/2005 / TCM-GO | PPA, LDO, LOA, RREO, RGF, Balanço Anual, Parecer TCM-GO, PCA |
| `atos` | Lei 11.107/2005 / LAI | Protocolo de Intenções, Estatuto, Contrato de Consórcio, Atas, Resoluções, Portarias |
| `saude` | PNTP Dimensão Saúde | Rede credenciada, tabela de procedimentos/exames, fila/regulação regional, medicamentos |
| `obras` | LAI / PNTP | Obras/adequações regionais e declaração de inexistência de obras paralisadas |
