# NLW Operator

PT-BR: Aplicacao web para analise e roast de codigo com leaderboard de submisses.

EN: Web app for code analysis and roast mode with a public shame leaderboard.

## Docs

- Portugues (guia completo): `docs/PROJECT_GUIDE.pt-BR.md`
- English (full guide): `docs/PROJECT_GUIDE.en.md`

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS v4, Base UI, lucide-react
- tRPC + TanStack React Query
- PostgreSQL + Drizzle ORM
- Shiki + highlight.js
- Takumi ImageResponse (`@takumi-rs/image-response`) for Open Graph images

## Quick Start

1. Install dependencies:

```bash
pnpm install
```

2. Configure environment variables (`.env`):

```bash
DATABASE_URL=postgres://postgres:postgres@127.0.0.1:5433/nlw_operator
GEMINI_API_KEY=your_key_here
GEMINI_MODEL=gemini-2.0-flash
```

3. Push database schema:

```bash
pnpm db:push
```

4. Run development server:

```bash
pnpm dev
```

Open: `http://localhost:3000`

## Scripts

- `pnpm dev` - start dev server
- `pnpm build` - production build
- `pnpm start` - start production server
- `pnpm lint` - biome check
- `pnpm format` - biome format
- `pnpm db:push` - push schema
- `pnpm db:studio` - open drizzle studio
- `pnpm db:migrate` - run migrations
- `pnpm db:seed` - seed database

## Features

- Code input with syntax highlighting and language auto-detection
- Serious mode and roast mode analysis
- Dynamic roast result page with score, verdict, issues, and suggested fix
- Home leaderboard and paginated full leaderboard
- Dynamic Open Graph image per roast result

---

Built during Rocketseat NLW.
