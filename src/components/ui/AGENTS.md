# Padrões de Componentes UI

## Estrutura de Arquivos

```
src/components/ui/
├── button.tsx
├── agents.md
└── [outro-componente].tsx
```

## Padrões Obrigatórios

### 1. Named Exports

Sempre use named exports, nunca default exports.

```typescript
// ✅ Correto
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(...);
export const buttonVariants = tv({...});

// ❌ Errado
export default function Button() {...};
```

### 2. Extender Props Nativas

Estenda as propriedades nativas do elemento HTML usando `type ElementHTMLAttributes`.

```typescript
export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}
```

### 3. Variants com Tailwind-Variants

Use `tailwind-variants` (tv) para criar variantes. Não use `twMerge` - passe `className` diretamente para o tv.

```typescript
const buttonVariants = tv({
  base: 'classes-base',
  variants: {
    variant: {
      default: 'classes-default',
      secondary: 'classes-secondary',
    },
    size: {
      sm: 'p-2',
      lg: 'p-4',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'default',
  },
});
```

### 4. Forward Ref

Use `forwardRef` para permitir referência ao elemento DOM.

```typescript
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={buttonVariants({ variant, size, className })}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
```

### 5. Estilos

- Use variáveis CSS definidas em `globals.css` (ex: `[--primary]`, `[--background]`)
- Use classes utilitárias do Tailwind
- Mantenha o font-family e tamanhos consistentes com o design system

## Exports Obrigatórios

Todo componente deve exportar:

1. **Componente principal** - `export const Button = ...`
2. **Tipos Props** - `export interface ButtonProps ...`
3. **Variantes** - `export const buttonVariants = tv({...})` (quando aplicável)

## Exemplo Completo

```typescript
import { type ButtonHTMLAttributes, forwardRef } from 'react';
import { tv, type VariantProps } from 'tailwind-variants';

const buttonVariants = tv({
  base: 'inline-flex items-center justify-center gap-2 font-mono text-sm font-medium transition-colors',
  variants: {
    variant: {
      default: 'bg-[--primary] text-[--primary-foreground]',
      secondary: 'bg-[--secondary] text-[--secondary-foreground]',
    },
    size: {
      sm: 'px-3 py-1.5',
      lg: 'px-8 py-3',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'default',
  },
});

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={buttonVariants({ variant, size, className })}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
```
