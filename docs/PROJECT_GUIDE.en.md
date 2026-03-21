# NLW Operator - Complete Documentation (EN)

## 1. Overview

NLW Operator is a code analysis application with two modes:

- **serious**: more direct technical feedback
- **roast**: sarcastic feedback style

Main flow:

1. user pastes code on homepage
2. system analyzes it (local fallback + Gemini when available)
3. result is persisted in the database
4. user is redirected to `/roast/[id]`
5. leaderboard displays submissions by score

## 2. Tech Stack

- **Frontend**: Next.js 16 App Router, React 19, Tailwind CSS v4
- **API**: tRPC + TanStack Query
- **Database**: PostgreSQL + Drizzle ORM
- **Syntax Highlighting**: Shiki + highlight.js
- **OG Image**: Takumi ImageResponse (`@takumi-rs/image-response`)

## 3. Project Structure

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

## 4. Features

### 4.1 Home

- code editor with 2000-char limit
- language auto-detection
- roast mode toggle
- metrics
- shame leaderboard preview with show more/less

### 4.2 Roast Result (`/roast/[id]`)

- score
- verdict derived from score
- `your_submission` block with syntax highlight
- `detailed_analysis` cards
- `suggested_fix` block with contextual add/remove lines

### 4.3 Leaderboard (`/leaderboard`)

- pagination with 20 items per page
- previous/next navigation
- sorted by shame (worst scores first)

### 4.4 Dynamic Open Graph

- special route: `src/app/roast/[id]/opengraph-image.tsx`
- 1200x630 image rendered with Takumi
- page metadata points to this dynamic OG image

## 5. Code Analysis

### 5.1 Pipeline

- local fallback always available (`analyze-code.ts`)
- optional Gemini analysis (`gemini-analyze.ts`) when `GEMINI_API_KEY` exists
- safe merge strategy between fallback and Gemini outputs

### 5.2 Verdict by score

Current logic in `getVerdictByScore`:

- `>= 8.5`: `excellent`
- `>= 5`: `solid`
- `>= 3.5`: `needs_improvement`
- `>= 2`: `poor`
- `< 2`: `critical`

### 5.3 Suggested Fix

Diff is generated contextually:

- detects patterns such as `console.log`, `eval`, `var`, `==`, `SELECT *`
- outputs `removed` + `added` pairs
- appends structural suggestions when needed

## 6. Database

Main table: `analyses`

- `id`
- `code`
- `language`
- `mode`
- `score`
- `analysis_result` (jsonb)
- `roast_comment`
- `created_at`

Queries in `src/db/queries.ts` cover:

- creating analyses
- fetching by id
- metrics
- simple and paginated leaderboard

## 7. Responsiveness

Implemented improvements include:

- fluid containers with `w-full max-w-*`
- responsive paddings (`px-4 sm:px-6 lg:px-10`)
- roast header switches to column on mobile
- `detailed_analysis` uses 1 column on mobile and 2 on `md+`
- home leaderboard footer adjusted to avoid cramped mobile layout

## 8. Environment and Setup

### 8.1 Requirements

- Node.js 20+
- pnpm
- PostgreSQL

### 8.2 Environment variables

`.env` example:

```bash
DATABASE_URL=postgres://postgres:postgres@127.0.0.1:5433/nlw_operator
GEMINI_API_KEY=your_key_here
GEMINI_MODEL=gemini-2.0-flash
```

### 8.3 Run locally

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

## 10. Project Conventions

- named exports only (no default exports)
- prefer Server Components where possible
- use Client Components for interactions
- follow local domain docs in AGENTS.md files

## 11. Troubleshooting

- **pagination not changing**: validate `?page=` and ensure paginated component is not incorrectly cached
- **OG preview missing**: verify metatags and clear social crawler cache
- **Gemini unavailable**: app still works with local fallback

## 12. Suggested Roadmap

- leaderboard filters (language/mode)
- auth and per-user submission history
- multiple OG templates
- language-specific quality telemetry
