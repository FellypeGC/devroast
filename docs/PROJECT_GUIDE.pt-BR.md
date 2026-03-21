# NLW Operator - Documentacao Completa (PT-BR)

## 1. Visao Geral

O NLW Operator e uma aplicacao para analise de codigo com dois modos:

- **serious**: feedback tecnico mais direto
- **roast**: feedback com tom sarcastico

O fluxo principal:

1. usuario cola codigo na home
2. sistema analisa (fallback local + Gemini quando disponivel)
3. resultado e salvo no banco
4. usuario e redirecionado para `/roast/[id]`
5. leaderboard exibe as submisses por score

## 2. Stack Tecnica

- **Frontend**: Next.js 16 App Router, React 19, Tailwind CSS v4
- **API**: tRPC + TanStack Query
- **Banco**: PostgreSQL + Drizzle ORM
- **Highlight**: Shiki + highlight.js
- **OG Image**: Takumi ImageResponse (`@takumi-rs/image-response`)

## 3. Estrutura do Projeto

```text
src/
  app/
    page.tsx
    leaderboard/page.tsx
    roast/[id]/page.tsx
    roast/[id]/opengraph-image.tsx
  components/
    code-submission-form.tsx
    leaderboard/
    ui/
  db/
    index.ts
    schema.ts
    queries.ts
  lib/roast/
    analyze-code.ts
    gemini-analyze.ts
  trpc/
    routers/_app.ts
    client.tsx
    rsc.ts
```

## 4. Funcionalidades

### 4.1 Home

- editor de codigo com limite de 2000 caracteres
- deteccao automatica de linguagem
- toggle de modo roast
- metricas
- preview do shame leaderboard com botao de expandir

### 4.2 Roast Result (`/roast/[id]`)

- score
- verdict derivado de score
- bloco `your_submission` com syntax highlight
- cards de `detailed_analysis`
- bloco `suggested_fix` com linhas contextuais de add/remove

### 4.3 Leaderboard (`/leaderboard`)

- paginacao de 20 itens por pagina
- navegacao previous/next
- ordenacao de vergonha (scores piores primeiro)

### 4.4 Open Graph dinamico

- arquivo especial `src/app/roast/[id]/opengraph-image.tsx`
- imagem 1200x630 renderizada por Takumi
- metadata da pagina aponta para a imagem OG dinamica

## 5. Analise de Codigo

### 5.1 Pipeline

- fallback local sempre disponivel (`analyze-code.ts`)
- Gemini opcional (`gemini-analyze.ts`) quando `GEMINI_API_KEY` existe
- merge de resultados com regras de seguranca

### 5.2 Verdict por score

Regra atual em `getVerdictByScore`:

- `>= 8.5`: `excellent`
- `>= 5`: `solid`
- `>= 3.5`: `needs_improvement`
- `>= 2`: `poor`
- `< 2`: `critical`

### 5.3 Suggested Fix

O diff e construido de forma contextual:

- detecta padroes como `console.log`, `eval`, `var`, `==`, `SELECT *`
- gera pares `removed` + `added`
- adiciona sugestoes estruturais quando necessario

## 6. Banco de Dados

Tabela principal: `analyses`

- `id`
- `code`
- `language`
- `mode`
- `score`
- `analysis_result` (jsonb)
- `roast_comment`
- `created_at`

Queries em `src/db/queries.ts` fazem:

- criacao da analise
- busca por id
- metricas
- leaderboard simples e paginado

## 7. Responsividade

Melhorias aplicadas:

- containers com `w-full max-w-*`
- paddings responsivos (`px-4 sm:px-6 lg:px-10`)
- roast header em coluna no mobile
- `detailed_analysis` em 1 coluna no mobile e 2 no `md+`
- ajustes no footer da home leaderboard para nao ficar espremido

## 8. Ambiente e Configuracao

### 8.1 Requisitos

- Node.js 20+
- pnpm
- PostgreSQL

### 8.2 Variaveis de ambiente

Arquivo `.env` (exemplo):

```bash
DATABASE_URL=postgres://postgres:postgres@127.0.0.1:5433/nlw_operator
GEMINI_API_KEY=your_key_here
GEMINI_MODEL=gemini-2.0-flash
```

### 8.3 Comandos

```bash
pnpm install
pnpm db:push
pnpm dev
```

## 9. Scripts

- `pnpm dev`
- `pnpm build`
- `pnpm start`
- `pnpm lint`
- `pnpm format`
- `pnpm db:push`
- `pnpm db:studio`
- `pnpm db:migrate`
- `pnpm db:seed`

## 10. Convencoes do Projeto

- exports nomeados (sem default)
- usar Server Components quando possivel
- Client Components para interacao
- seguir AGENTS.md locais para cada dominio

## 11. Troubleshooting

- **paginacao nao muda**: validar querystring `?page=` e confirmar ausencia de cache indevido no componente paginado
- **OG nao aparece em redes sociais**: validar metatags e limpar cache do crawler
- **sem Gemini**: app continua com fallback local automaticamente

## 12. Roadmap Sugerido

- filtros no leaderboard (linguagem/modo)
- autenticacao e historico por usuario
- variacoes de template de OG image
- telemetria de qualidade por linguagem
