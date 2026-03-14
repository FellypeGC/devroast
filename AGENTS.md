# AGENTS.md

## Projeto

NLW Operator - Aplicação para análise e "roast" de código.

## Padrões

### UI Components
- Local: `src/components/ui/`
- Composição: sub-componentes (AnalysisCardRoot, AnalysisCardTitle, etc)
- Props: estender nativas com `HTMLAttributes`
- Exports: named exports, nunca default
- Estilos: Tailwind classes com variáveis do tema
- twMerge: usar para mesclar className

### Estrutura
```
src/
├── app/           # Next.js App Router
├── components/ui/ # Componentes genéricos
└── lib/          # Utilitários
```

### Convenções
- Variantes: objetos simples (não tailwind-variants)
- Estado: Client Components com 'use client'
- Tipos: TypeScript strict
