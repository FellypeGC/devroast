# Specs - Formato de Especificação

## Estrutura

1. **Título**: Nome da feature + "Especificação"
2. **Visão Geral**: Breve descrição do objetivo
3. **Arquitetura**: Diagrama ASCII (se aplicável)
4. **Stack**: Bibliotecas/tecnologias utilizadas
5. **Dependências**: Comandos de instalação
6. **Detalhes de Implementação**: Seções específicas com código
7. **TODOs**: Checklist de tarefas com `[ ]`

## Exemplo

```markdown
# Nome da Feature - Especificação

## Visão Geral
Descrição breve do objetivo.

## Arquitetura
```
┌─────────────────┐
│   Componente    │
└─────────────────┘
```

## Stack
| Componente | Biblioteca | Função |

## Dependências
```bash
pnpm add <package>
```

## Fluxo
1. Passo 1
2. Passo 2

## Props/Interface
```typescript
interface Props { ... }
```

## TODOs
- [ ] Tarefa 1
- [ ] Tarefa 2
```

## Regras

- Ser conciso
- Código funcional quando possível
- Usar markdown para estrutura
- TODOs no formato `- [ ]` para checkboxes
