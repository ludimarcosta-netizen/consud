# Portal Institucional e da Transparência — CONSUD GOIÁS

Portal governamental sóbrio, corporativo e acessível desenvolvido para o **CONSUD GOIÁS — Consórcio Intermunicipal de Saúde do Sudoeste de Goiás** (CNPJ `58.072.373/0001-58`, sede em Jataí – GO), seguindo a arquitetura visual e funcional de `D:\Dev\Site` e a matriz legislativa do **PNTP / ATRICON / TCM-GO**.

---

## Levantamento Legislativo

A pesquisa detalhada sobre as exigências legais aplicáveis aos consórcios públicos intermunicipais (CF/88, Lei nº 11.107/2005, Decreto nº 6.017/2007, LRF/LC 131, LAI nº 12.527/2011, Lei nº 14.133/2021, Lei nº 13.460/2017, LGPD, Governo Digital e Matriz PNTP 2025–2026) está documentada em:

- [docs/LEGISLACAO_TRANSPARENCIA_CONSORCIOS.md](docs/LEGISLACAO_TRANSPARENCIA_CONSORCIOS.md)

---

## Estrutura do Projeto

- `database/`: persistência SQLite local (`consud.db` gerado pelo seed; fora do Git).
- `docs/`: documentação legislativa e mapeamento PNTP.
- `infra/`: script de papel restrito PostgreSQL (`postgres-init.sql`).
- `sistema/`: aplicação Next.js 16 + React 19 + TypeScript estrito + Tailwind CSS 4.
  - Portal público com 12 módulos de transparência (`/transparencia/[modulo]`), Matriz PNTP ao vivo (`/transparencia/criterios`), Dados Abertos CSV/JSON (`/dados-abertos`, `/api/dados/[modulo]`), Municípios Consorciados (`/municipios`), Notícias (`/noticias`), Institucional e LGPD/DPO (`/institucional`), e-SIC e Ouvidoria completos com protocolo (`/atendimento/**`) e acessibilidade global.
  - Painel administrativo (`/admin`) com autenticação `scrypt` + sessão `httpOnly`, RBAC (`admin`, `revisor`, `editor`), gestão dos 12 módulos, notícias, municípios, resposta a protocolos e-SIC/Ouvidoria, conferência PNTP, usuários e trilha de auditoria.

---

## Como Executar Localmente (Desenvolvimento)

Pré-requisito: **Node.js >= 24.0.0** (utiliza `node:sqlite` nativo em desenvolvimento).

```powershell
cd D:\Dev\PortalConsud\sistema
npm install
npm run seed
npm run dev
```

Acesse:
- **Portal Público:** `http://localhost:3000`
- **Portal da Transparência:** `http://localhost:3000/transparencia`
- **Painel Administrativo:** `http://localhost:3000/admin`

### Contas de Demonstração (Seed Fictício)

| Perfil | E-mail | Senha |
| --- | --- | --- |
| Administrador | `admin@consud.go.gov.br` | `Consud@2026!` |
| Revisor (Controle Interno) | `revisor@consud.go.gov.br` | `Consud@2026!` |
| Editor (Comunicação) | `editor@consud.go.gov.br` | `Consud@2026!` |

> Para consulta rápida de protocolo de demonstração no e-SIC: Protocolo `CONSUD-2026-0001`, Código `849201`.

---

## Validação e Testes

```powershell
cd D:\Dev\PortalConsud\sistema
npm run lint
npm run typecheck
npm test
npm run build
```

---

## Banco de Dados para Produção e Backup

- **Desenvolvimento / Demonstração:** SQLite em `database/consud.db` (zero configuração).
- **Recomendação para Produção:** **PostgreSQL 16+** (especialmente no cluster central `192.168.15.74` via Dokploy), devido à concorrência simultânea de publicações administrativas, integridade transacional (`SERIALIZABLE`), controle de sessões e auditoria contínua. Defina `DATABASE_URL=postgresql://portal_app:SENHA@db:5432/portal` e `APP_ORIGIN=https://consud.go.gov.br`.
- **Backup e Restauração:**
  - **SQLite:** faça cópia consistente com o comando `.backup` (`sqlite3 database/consud.db ".backup 'backup-consud.db'"`) — nunca copie o arquivo enquanto houver gravações ativas sem snapshot consistente.
  - **PostgreSQL:** utilize backup lógico `pg_dump -Fc -U portal_owner -d portal > backup-consud.dump` e restauração com `pg_restore --no-owner --no-acl -d portal backup-consud.dump`.

---

## Deploy com Docker Compose

```powershell
docker compose up -d --build
```

Verifique saúde em `http://localhost:3300/api/health`.
