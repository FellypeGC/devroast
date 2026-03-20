# Padrões de Leaderboard

## Estrutura de Arquivos

```
src/components/leaderboard/
├── index.ts                         # Exports públicos
├── collapsible-code-preview.tsx     # Client Component (Base UI Collapsible)
├── home-shame-leaderboard.tsx       # Server Component (fetch de dados)
├── shame-leaderboard.tsx            # Client Component (render da tabela)
├── shame-leaderboard-footer-link.tsx # Client Component (NumberFlow + link)
└── shame-leaderboard-skeleton.tsx   # Skeleton visual da tabela
```

## Padrão Atual (Home)

Use Server Component + Suspense no `page.tsx`.

```typescript
// src/app/page.tsx
import { Suspense } from 'react';
import { HomeShameLeaderboard } from '@/components/leaderboard/home-shame-leaderboard';
import { ShameLeaderboardSkeleton } from '@/components/leaderboard/shame-leaderboard-skeleton';

<Suspense fallback={<ShameLeaderboardSkeleton />}>
  <HomeShameLeaderboard />
</Suspense>
```

```typescript
// src/components/leaderboard/home-shame-leaderboard.tsx
import { serverTrpc } from '@/trpc/rsc';
import { ShameLeaderboard } from './shame-leaderboard';

export async function HomeShameLeaderboard() {
  const data = await serverTrpc.leaderboard.getShameLeaderboard();
  return <ShameLeaderboard items={data.items} totalCount={data.totalCount} />;
}
```

## Regras

1. Fetch de dados no servidor (`home-shame-leaderboard.tsx`)
2. Render da UI no client (`shame-leaderboard.tsx`)
3. Skeleton deve manter a mesma estrutura visual da tabela
4. Rodapé sempre mostra `showing top 3 of {totalCount}` com link para `/leaderboard`
5. Query de dados deve usar ordenação por score descendente com `NULLS LAST`
6. Para código expandível, usar `@base-ui/react/collapsible` e não implementar primitivo manual
7. O preview fechado deve usar max-height com fade, e mostrar código completo ao expandir

## Notas

- Se for criar novo leaderboard em outra página, priorize repetir este padrão server + suspense.
