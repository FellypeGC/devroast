# Leaderboard Plan

## Goal

Implementar e manter um leaderboard de "shame" com dados reais, focado nos piores trechos de código com boa performance de leitura.

## Scope

- Homepage: exibir top 3 piores submissões.
- Página `/leaderboard`: exibir até 20 piores submissões.
- Mostrar métricas de apoio (total e média).
- UI com snippets colapsáveis e syntax highlight.
- Cache com revalidação de 1 hora para evitar carga excessiva no banco.

## Technical Approach

1. **Dados (DB + Query Layer)**
   - Query com ordenação `score DESC NULLS LAST` e `score IS NOT NULL`.
   - Função reutilizável com limite dinâmico (`3` para home, `20` para full page).
2. **API (tRPC)**
   - Procedure para home e para leaderboard completo.
   - Retorno com `items`, `totalCount` e `avgScore` quando necessário.
3. **Render (App Router)**
   - Server Components para fetch dos dados.
   - Loading nativo com `loading.tsx` na rota `/leaderboard`.
4. **Caching**
   - Cache Components habilitado no `next.config.ts` (`cacheComponents: true`).
   - Uso de `'use cache'` + `cacheLife('hours')` nos componentes de dados.
5. **UI/UX**
   - Cards independentes por posição.
   - Header com `#`, score e linguagem.
   - Botão de expandir da largura do card.

## Risks

- Registros com `score` nulo podem poluir ranking se não filtrados.
- RSC + código assíncrono pode gerar avisos se não cacheado corretamente.
- Mudanças visuais frequentes podem quebrar consistência entre home e `/leaderboard`.

## Tasks

- [x] Conectar leaderboard da home com dados reais (top 3).
- [x] Criar leaderboard completo com dados reais (top 20).
- [x] Implementar loading state para `/leaderboard`.
- [x] Ajustar layout dos cards e cabeçalhos por item.
- [x] Aplicar cache de 1 hora via Cache Components.
- [x] Adicionar paginação para além de 20 itens (opcional).
- [x] Adicionar invalidação por tag após novas análises (opcional).
