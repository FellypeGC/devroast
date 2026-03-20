# Roast Creation Plan

## Goal

Implementar o fluxo principal de criação de roast: enviar código, analisar com IA, persistir resultado e exibir feedback completo na rota de resultado.

## Scope

- Formulário de submissão com código, linguagem e modo (`serious` / `roast`).
- Mutation backend para gerar análise e salvar no banco.
- Integração com Gemini Flash (free tier) com fallback local.
- Página `/roast/[id]` dinâmica usando dados persistidos.
- Não implementar share roast neste ciclo.

## Technical Approach

1. **Frontend Submit**
   - `CodeSubmissionForm` com estado de loading/erro.
   - Leitura de linguagem do `CodeEditor`.
   - Toggle para `roast mode` no payload.
   - Redirecionamento para `/roast/{id}` ao sucesso.
2. **Backend (tRPC)**
   - `analysis.create` para processar e salvar.
   - `analysis.getById` para tela de resultado.
3. **Service Layer**
   - Serviço local determinístico para análise (fallback).
   - Serviço Gemini com prompt estruturado e parse JSON robusto.
   - Estratégia: tentar Gemini quando `GEMINI_API_KEY` existir, fallback local em erro.
4. **Persistência**
   - Salvar `score`, `analysis_result` (jsonb), `roast_comment`, `mode`.
   - Query de leitura por `id` com aliases camelCase.
5. **Result Page**
   - Render de score/verdict/título/comentário roast.
   - Blocos `your_submission`, `detailed_analysis`, `suggested_fix`.
   - `Suspense` para evitar bloqueio de rota em leitura dinâmica.

## Risks

- Limite gratuito da API Gemini pode gerar rate limit.
- Resposta de LLM fora do formato JSON esperado.
- Falhas de serialização de JSONB no banco.

## Tasks

- [x] Criar mutation `analysis.create` e query `analysis.getById`.
- [x] Integrar formulário com tRPC mutation.
- [x] Implementar redirecionamento para página de resultado.
- [x] Tornar `/roast/[id]` dinâmica com dados reais.
- [x] Integrar Gemini Flash com fallback local.
- [x] Garantir persistência correta de `analysis_result` em JSONB.
- [x] Adicionar validação formal do JSON do Gemini com `zod`.
- [x] Adicionar logs/telemetria de fallback e rate limit.
- [x] Criar skeleton dedicado para `/roast/[id]/loading.tsx`.
