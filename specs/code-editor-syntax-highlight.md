# Code Editor com Syntax Highlighting - Especificação

## Arquitetura

```
┌─────────────────────────────────────────┐
│  CodeEditor Container (relative)         │
│  ┌───────────────────────────────────┐  │
│  │  Shiki Output (z-index: 1)       │  │
│  │  - Código renderizado com tema   │  │
│  │  - vesper (mesmo do CodeBlock)   │  │
│  │  - Posicionamento absoluto       │  │
│  ├───────────────────────────────────┤  │
│  │  Textarea (z-index: 2)           │  │
│  │  - Texto transparente            │  │
│  │  - Caret visível                 │  │
│  │  - Input do usuário              │  │
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

## Stack

| Componente | Biblioteca | Função |
|------------|------------|--------|
| Renderização | Shiki (já instalado) | Destacar código com tema vesper |
| Detecção | highlight.js | `highlightAuto()` para detectar linguagem |
| Input | Textarea nativo | Entrada do usuário |

## Dependências

```bash
pnpm add highlight.js
```

## Fluxo

1. Usuário digita/cola código no textarea
2. Debounce ~300ms
3. `highlightAuto(code)` detecta linguagem
4. Shiki renderiza com linguagem detectada + tema vesper
5. Atualiza div de background

## Props

```typescript
export interface CodeEditorProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  showLineNumbers?: boolean;
  onValueChange?: (value: string) => void;
  onLanguageChange?: (language: string) => void;
}
```

## Detalhes de Implementação

### Textarea (z-index: 2)
- `color: transparent`
- `caret-color: currentColor`
- `background: transparent`
- Sincronizar scroll com div do Shiki

### Shiki Output (z-index: 1)
- Posição absoluta, cobre textarea
- Mesmo `font-family`, `font-size`, `line-height`, `padding`
- Tema: `vesper` (mesmo do CodeBlock)

### highlight.js
- Usar `highlightAuto(code).language` após debounce
- Fallback para `plaintext` se não detectar

## TODOs

- [ ] Instalar `highlight.js`
- [ ] Implementar `CodeEditor` com camadas (textarea + Shiki)
- [ ] Adicionar debounce ~300ms para detecção
- [ ] Sincronizar scroll entre textarea e Shiki output
- [ ] Expor `onLanguageChange` para uso futuro
