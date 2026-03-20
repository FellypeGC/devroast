# Padrões tRPC

## Estrutura de Arquivos

```
src/trpc/
├── init.ts           # initTRPC, createTRPCRouter, baseProcedure
├── query-client.ts   # makeQueryClient factory
├── server.ts        # getQueryClient singleton (server-only)
├── client.tsx       # trpc hooks + TRPCProvider ('use client')
├── index.ts         # Exports públicos
└── routers/
    └── _app.ts      # AppRouter entry point
```

## Configuração Base

### init.ts - Configuração do servidor

```typescript
import { initTRPC } from '@trpc/server';
import { cache } from 'react';

export const createTRPCContext = cache(async () => {
  return {};
});

const t = initTRPC.create();
export const createTRPCRouter = t.router;
export const createCallerFactory = t.createCallerFactory;
export const baseProcedure = t.procedure;
```

### query-client.ts - Factory do QueryClient

```typescript
import { defaultShouldDehydrateQuery, QueryClient } from '@tanstack/react-query';

export function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { staleTime: 30 * 1000 },
      dehydrate: {
        shouldDehydrateQuery: (query) =>
          defaultShouldDehydrateQuery(query) || query.state.status === 'pending',
      },
    },
  });
}
```

## Provider (Client)

### client.tsx - Provider para Client Components

```typescript
'use client';
import type { QueryClient } from '@tanstack/react-query';
import { QueryClientProvider } from '@tanstack/react-query';
import { httpBatchLink } from '@trpc/client';
import { createTRPCReact } from '@trpc/react-query';
import { useState } from 'react';
import { makeQueryClient } from './query-client';
import type { AppRouter } from './routers/_app';

export const trpc = createTRPCReact<AppRouter>();

let clientQueryClientSingleton: QueryClient;
function getQueryClient() {
  if (typeof window === 'undefined') return makeQueryClient();
  return (clientQueryClientSingleton ??= makeQueryClient());
}

export function TRPCProvider({ children }: { children: React.ReactNode }) {
  const queryClient = getQueryClient();
  const [trpcClient] = useState(() =>
    trpc.createClient({
      links: [httpBatchLink({ url: '/api/trpc' })],
    }),
  );

  return (
    <trpc.Provider client={trpcClient} queryClient={queryClient}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </trpc.Provider>
  );
}
```

### providers.tsx - Wrapper no Layout

```typescript
'use client';
import { TRPCProvider } from '@/trpc/client';

export function Providers({ children }: { children: React.ReactNode }) {
  return <TRPCProvider>{children}</TRPCProvider>;
}
```

## Router

### routers/_app.ts - Exemplo de Router

```typescript
import { createTRPCRouter, baseProcedure } from '../init';

export const appRouter = createTRPCRouter({
  stats: createTRPCRouter({
    getMetrics: baseProcedure.query(async () => {
      // implementação
      return { totalCount: 0, avgScore: null };
    }),
  }),
});

export type AppRouter = typeof appRouter;
```

## API Route

### route.ts - Handler HTTP

```typescript
import { fetchRequestHandler } from '@trpc/server/adapters/fetch';
import { appRouter } from '@/trpc/routers/_app';
import { createTRPCContext } from '@/trpc/init';

const handler = (req: Request) =>
  fetchRequestHandler({
    endpoint: '/api/trpc',
    req,
    router: appRouter,
    createContext: createTRPCContext,
  });

export { handler as GET, handler as POST };
```

## Uso em Client Components

```typescript
'use client';
import { trpc } from '@/trpc/client';

export function MyComponent() {
  const { data } = trpc.stats.getMetrics.useQuery();
  return <div>{data?.totalCount}</div>;
}
```

## Regras

- Server components que usam tRPC hooks precisam ser Client Components (`'use client'`)
- Para dados que não precisam de reatividade, considere buscar no servidor diretamente com Drizzle
- Mantenha o Provider no layout root para acesso global

## RSC Caller (Server Components)

Para buscar dados em Server Components sem usar hooks client, use um caller dedicado:

```typescript
// src/trpc/rsc.ts
import { createCallerFactory, createTRPCContext } from './init';
import { appRouter } from './routers/_app';

const caller = createCallerFactory(appRouter)(createTRPCContext);
export const serverTrpc = caller;
```

Exemplo de uso:

```typescript
import { serverTrpc } from '@/trpc/rsc';

export async function MyServerComponent() {
  const data = await serverTrpc.leaderboard.getShameLeaderboard();
  return <div>{data.totalCount}</div>;
}
```
