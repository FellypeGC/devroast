# Padrões de Componentes

## Estrutura de Arquivos

```
src/components/
├── ui/              # Componentes genéricos reutilizáveis
├── metrics/         # Componentes específicos de métricas
└── [feature]/       # Componentes de features específicas
```

## Client Components

### Quando usar `'use client'`

- Componentes que usam hooks (useState, useEffect, etc)
- Componentes que usam tRPC hooks
- Componentes com interatividade (cliques, inputs)
- Bibliotecas que dependem de browser APIs

### Quando NÃO usar `'use client'`

- Componentes que apenas renderizam dados
- Componentes puramente presentacionais
- Dados que podem vir diretamente do servidor

## Métricas com NumberFlow

### Estrutura

```
src/components/metrics/
└── metrics-container.tsx  # Componente principal com query + animação
```

### Padrão para Métricas Animadas

```typescript
'use client';

import NumberFlow from '@number-flow/react';
import { useEffect, useState } from 'react';
import { trpc } from '@/trpc/client';

export function MetricsContainer() {
  const { data } = trpc.stats.getMetrics.useQuery(undefined, {
    staleTime: 30 * 1000,
  });

  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (data) {
      setDisplayValue(data.totalCount ?? 0);
    }
  }, [data]);

  return (
    <NumberFlow
      value={displayValue}
      format={{ useGrouping: true }}
      transformTiming={{
        duration: 4000,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      spinTiming={{
        duration: 4000,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      isolate
    />
  );
}
```

### Regras para NumberFlow

1. **Valor inicial**: Sempre inicialize com `0` no useState
2. **Grouping**: Use `format={{ useGrouping: true }}` para números grandes
3. **Timing**: Duração de 4000ms com easing `cubic-bezier(0.22, 1, 0.36, 1)`
4. **isolar**: Use `isolate` para evitar problemas de layout durante animação
5. **Valores decimais**: Use `format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }}`

## Exports

Use **named exports** para todos os componentes:

```typescript
// ✅ Correto
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(...);
export function MetricsContainer() { ... }

// ❌ Errado
export default function Button() { ... };
```

## Arquivos de Feature

Para cada feature grande, considere criar um diretório:

```
src/components/metrics/
├── index.ts
└── metrics-container.tsx
```

Exportar apenas o necessário pelo index.ts:
```typescript
export { MetricsContainer } from './metrics-container';
```

## Pattern Server + Suspense (App Router)

Para blocos de dados na homepage (ex.: leaderboard):

1. Criar um Server Component assíncrono para fetch
2. Envolver no `page.tsx` com `Suspense` + skeleton fallback
3. Passar dados para um Client Component apenas para render/interação

Exemplo:

```typescript
// page.tsx
<Suspense fallback={<ShameLeaderboardSkeleton />}>
  <HomeShameLeaderboard />
</Suspense>
```
