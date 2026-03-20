# AGENTS.md

## Projeto

NLW Operator - Aplicação para análise e "roast" de código.

## Documentação de Padrões

Consulte os arquivos específicos para cada área:

| Área | Arquivo |
|------|---------|
| UI Components | `src/components/ui/AGENTS.md` |
| Componentes | `src/components/AGENTS.md` |
| tRPC | `src/trpc/AGENTS.md` |
| Specs | `specs/AGENTS.md` |

## Estrutura

```
src/
├── app/              # Next.js App Router
├── components/
│   ├── ui/           # Componentes genéricos
│   ├── metrics/      # Componentes de métricas
│   └── *.tsx         # Componentes de features
├── db/               # Drizzle ORM
├── trpc/             # tRPC API layer
└── hooks/            # Custom hooks
```

## Stack Principal

- **Frontend**: Next.js 16 (App Router), React 19, Tailwind CSS 4
- **API**: tRPC + TanStack React Query
- **Database**: PostgreSQL + Drizzle ORM
- **Animações**: NumberFlow para números animados
- **Code Highlighting**: Shiki + highlight.js

## Convenções

- **Exports**: Named exports, nunca default
- **Estado**: Client Components com `'use client'` quando necessário
- **Tipos**: TypeScript strict mode
- **Estilos**: Tailwind com variáveis CSS do tema

## Padrão Atual da Home

- O bloco de shame leaderboard da homepage usa **Server Component + Suspense**.
- O carregamento visual é feito com skeleton em fallback durante fetch dos dados.
- Subtítulos com prefixo `//` devem ser renderizados como string JSX (não comentário JSX) para evitar conflito com lint.
