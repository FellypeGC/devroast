# NLW Operator

Aplicação web para análise de código com feedback técnico ou sarcástico, ranking público e compartilhamento via Open Graph.

Web app for code analysis with technical or sarcastic feedback, public ranking, and Open Graph sharing.

## Sumário / Table of Contents

- [Português](#português)
- [English](#english)

---

## Português

### O que é o projeto

O **NLW Operator** permite colar um trecho de código e receber uma análise com:

- score de qualidade
- verdict baseado no score
- issues técnicas (claridade, performance, segurança, qualidade)
- suggested fix com linhas removidas/adicionadas

O app também possui:

- leaderboard na home (top 3)
- leaderboard completo paginado (`/leaderboard`)
- página de resultado individual (`/roast/[id]`)
- imagem Open Graph dinâmica por resultado compartilhável

### Tecnologias utilizadas

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript
- **Estilo/UI**: Tailwind CSS v4, Base UI, lucide-react
- **Estado/Network**: TanStack React Query, tRPC
- **Banco**: PostgreSQL, Drizzle ORM, drizzle-kit
- **Code Highlight**: Shiki + highlight.js
- **OG Image**: Takumi (`@takumi-rs/image-response`)
- **Qualidade**: Biome

### Arquitetura resumida

```text
src/
  app/                # Rotas App Router (home, leaderboard, roast)
  components/         # Componentes de UI e features
  db/                 # Schema e queries do banco
  lib/roast/          # Regras de análise e integração Gemini
  trpc/               # Routers, client e caller para server components
```

### Variáveis de ambiente

Crie um arquivo `.env` na raiz:

```bash
DATABASE_URL=postgres://postgres:postgres@127.0.0.1:5433/nlw_operator
GEMINI_API_KEY=your_key_here
GEMINI_MODEL=gemini-2.0-flash
```

Observações:

- `GEMINI_API_KEY` é opcional. Sem ela, o sistema usa fallback local.
- `GEMINI_MODEL` é opcional (padrão: `gemini-2.0-flash`).

### Como rodar o projeto

1. Instale dependências:

```bash
pnpm install
```

2. Suba o schema no banco:

```bash
pnpm db:push
```

3. Rode em desenvolvimento:

```bash
pnpm dev
```

4. Abra:

```text
http://localhost:3000
```

### Scripts disponíveis

- `pnpm dev` - inicia ambiente de desenvolvimento
- `pnpm build` - gera build de produção
- `pnpm start` - inicia app em modo produção
- `pnpm lint` - roda verificação do Biome
- `pnpm format` - formata com Biome
- `pnpm db:push` - sincroniza schema com banco
- `pnpm db:migrate` - executa migrações
- `pnpm db:studio` - abre Drizzle Studio
- `pnpm db:seed` - popula dados de exemplo

### Documentação adicional

- Guia completo PT-BR: `docs/PROJECT_GUIDE.pt-BR.md`
- Full guide EN: `docs/PROJECT_GUIDE.en.md`

---

## English

### What this project is

**NLW Operator** lets users paste code and receive structured analysis with:

- quality score
- verdict derived from score
- technical issues (clarity, performance, security, quality)
- suggested fix with removed/added diff lines

It also includes:

- home leaderboard (top 3)
- full paginated leaderboard (`/leaderboard`)
- individual result page (`/roast/[id]`)
- dynamic Open Graph image per shared result

### Tech stack

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript
- **Styling/UI**: Tailwind CSS v4, Base UI, lucide-react
- **State/Network**: TanStack React Query, tRPC
- **Database**: PostgreSQL, Drizzle ORM, drizzle-kit
- **Code Highlighting**: Shiki + highlight.js
- **OG Image**: Takumi (`@takumi-rs/image-response`)
- **Code Quality**: Biome

### Architecture (high level)

```text
src/
  app/                # App Router routes (home, leaderboard, roast)
  components/         # UI and feature components
  db/                 # database schema and queries
  lib/roast/          # analysis rules and Gemini integration
  trpc/               # routers, client and server caller
```

### Environment variables

Create a `.env` file in the project root:

```bash
DATABASE_URL=postgres://postgres:postgres@127.0.0.1:5433/nlw_operator
GEMINI_API_KEY=your_key_here
GEMINI_MODEL=gemini-2.0-flash
```

Notes:

- `GEMINI_API_KEY` is optional. Without it, local fallback analysis is used.
- `GEMINI_MODEL` is optional (default: `gemini-2.0-flash`).

### How to run

1. Install dependencies:

```bash
pnpm install
```

2. Push DB schema:

```bash
pnpm db:push
```

3. Start development server:

```bash
pnpm dev
```

4. Open:

```text
http://localhost:3000
```

### Available scripts

- `pnpm dev` - start development server
- `pnpm build` - production build
- `pnpm start` - run production server
- `pnpm lint` - run Biome checks
- `pnpm format` - format with Biome
- `pnpm db:push` - sync schema to database
- `pnpm db:migrate` - run migrations
- `pnpm db:studio` - open Drizzle Studio
- `pnpm db:seed` - seed sample data

### Additional docs

- PT-BR full guide: `docs/PROJECT_GUIDE.pt-BR.md`
- EN full guide: `docs/PROJECT_GUIDE.en.md`

---

Built during Rocketseat NLW.
