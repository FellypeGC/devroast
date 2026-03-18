# tRPC - Especificação

## Visão Geral

Camada de API typesafe para comunicação client-server no Next.js App Router, integrada com TanStack React Query.

## Arquitetura

```
┌─────────────────────────────────────────────────────────┐
│                      Next.js                            │
├─────────────────────────────────────────────────────────┤
│  Server Components                                      │
│  ┌──────────────────┐  ┌─────────────────────────────┐ │
│  │ trpc/server.ts   │→ │ createHydrationHelpers      │ │
│  │ (singleton)      │  │ prefetchQuery + HydrateClient│ │
│  └──────────────────┘  └─────────────────────────────┘ │
├─────────────────────────────────────────────────────────┤
│  API Route (src/app/api/trpc/[...trpc]/route.ts)       │
│  → tRPC HTTP handler                                   │
├─────────────────────────────────────────────────────────┤
│  Client Components                                      │
│  ┌──────────────────┐  ┌─────────────────────────────┐ │
│  │ TRPCProvider     │→ │ trpc.useQuery/useMutation   │ │
│  │ (Client boundary)│  │ (hooks)                     │ │
│  └──────────────────┘  └─────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

## Stack

| Componente | Biblioteca | Função |
|------------|------------|--------|
| Server RPC | `@trpc/server` | initTRPC, router, procedure |
| Client Hooks | `@trpc/react-query` | useQuery, useMutation |
| RSC Support | `@trpc/react-query/rsc` | createHydrationHelpers |
| HTTP Link | `@trpc/client` | httpBatchLink |
| Query Cache | `@tanstack/react-query` | QueryClient, HydrationBoundary |
| Validação | `zod` | Input validation |

## Dependências

```bash
pnpm add @trpc/server @trpc/client @trpc/react-query @tanstack/react-query zod
```

## Estrutura de Arquivos

```
src/
├── trpc/
│   ├── index.ts           # Exports públicos
│   ├── server.ts         # Server caller + HydrateClient
│   ├── client.ts         # Client hooks + TRPCProvider
│   ├── init.ts           # initTRPC, createTRPCRouter
│   ├── query-client.ts   # makeQueryClient
│   └── routers/
│       └── _app.ts       # AppRouter (entry point)
└── app/
    └── api/
        └── trpc/
            └── [...trpc]/
                └── route.ts  # HTTP handler
```

## Implementação

### 1. init.ts - Configuração base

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

### 2. query-client.ts - QueryClient factory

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

### 3. server.ts - Server Components

```typescript
import 'server-only';
import { createHydrationHelpers } from '@trpc/react-query/rsc';
import { cache } from 'react';
import { createCallerFactory, createTRPCContext } from './init';
import { makeQueryClient } from './query-client';
import { appRouter } from './routers/_app';

export const getQueryClient = cache(makeQueryClient);
const caller = createCallerFactory(appRouter)(createTRPCContext);
export const { trpc, HydrateClient } = createHydrationHelpers<typeof appRouter>(caller, getQueryClient);
```

### 4. client.ts - Client Components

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

function getUrl() {
  if (typeof window !== 'undefined') return '';
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return 'http://localhost:3000';
}

export function TRPCProvider({ children }: { children: React.ReactNode }) {
  const queryClient = getQueryClient();
  const [trpcClient] = useState(() =>
    trpc.createClient({
      links: [httpBatchLink({ url: `${getUrl()}/api/trpc` })],
    }),
  );

  return (
    <trpc.Provider client={trpcClient} queryClient={queryClient}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </trpc.Provider>
  );
}
```

### 5. route.ts - API Handler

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

### 6. Exemplo de Router

```typescript
import { z } from 'zod';
import { createTRPCRouter, baseProcedure } from '../init';

export const appRouter = createTRPCRouter({
  hello: baseProcedure
    .input(z.object({ name: z.string() }))
    .query(({ input }) => ({ greeting: `Hello ${input.name}` })),
});

export type AppRouter = typeof appRouter;
```

### 7. Uso em Server Component

```typescript
import { getQueryClient, trpc, HydrateClient } from '@/trpc/server';
import { dehydrate } from '@tanstack/react-query';
import { ClientComponent } from './client-component';

export default async function Page() {
  const queryClient = getQueryClient();
  void queryClient.prefetchQuery(trpc.hello.queryOptions({ name: 'World' }));

  return (
    <HydrateClient state={dehydrate(queryClient)}>
      <ClientComponent />
    </HydrateClient>
  );
}
```

### 8. Uso em Client Component

```typescript
'use client';
import { trpc } from '@/trpc/client';

export function ClientComponent() {
  const { data } = trpc.hello.useQuery({ name: 'World' });
  return <div>{data?.greeting}</div>;
}
```

## TODOs

- [x] Instalar dependências tRPC
- [x] Criar estrutura `src/trpc/`
- [x] Implementar `init.ts`, `query-client.ts`
- [x] Implementar `server.ts` e `client.tsx`
- [x] Criar API route `app/api/trpc/[...trpc]/route.ts`
- [x] Configurar Provider no layout (Providers component)
- [x] Criar router `stats.getMetrics` integrado com DB
- [x] Integrar métricas na homepage com NumberFlow
