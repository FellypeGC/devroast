# Roast OG Image Plan

## Goal

Implementar geração automática de imagem Open Graph para links compartilháveis de `/roast/[id]`, usando Takumi e um layout baseado no frame selecionado no Pencil.

## Scope

- Criar imagem OG dinâmica por roast id na convenção `opengraph-image.tsx` do App Router.
- Integrar metadados da página de resultado (`openGraph` e `twitter`) para incluir a imagem.
- Reproduzir visual do frame `Screen 4 - OG Image` (`4J5QT`) com score, verdict, linguagem e quote.
- Garantir fallback visual quando o roast não existir.
- Não inclui nesta etapa: geração de múltiplas variações de template, edição visual em runtime, ou upload para storage externo.

## Technical Approach

1. **Fonte de dados**
   - Reusar `getAnalysisById(id)` para buscar os dados usados no card OG.
   - Normalizar campos de análise para evitar quebra quando `analysisResult` vier incompleto.

2. **Render de imagem (Takumi)**
   - Instalar `@takumi-rs/image-response`.
   - Criar `src/app/roast/[id]/opengraph-image.tsx` com:
     - `size` = 1200x630
     - `contentType` = `image/png`
     - `runtime` = `nodejs`
     - `dynamic` = `force-dynamic`
   - Renderizar layout em JSX (estilo inline), espelhando a composição do design selecionado.

3. **Metadados da rota**
   - Atualizar `generateMetadata` em `src/app/roast/[id]/page.tsx`.
   - Definir `openGraph.images` e `twitter.images` apontando para `/roast/{id}/opengraph-image`.
   - Usar `summary_large_image` no Twitter Card.

4. **Confiabilidade e fallback**
   - Se `id` não existir, retornar imagem de fallback com mensagem simples.
   - Mapear cor do verdict por severidade (`critical`, `warning`, `success`).

## Risks

- Diferenças sutis de render entre o visual do Pencil e o output do OG renderer.
- Quebra de crawler por cache agressivo em plataformas sociais.
- Campos inesperados no `analysisResult` causando inconsistência visual.

## Tasks

- [x] Confirmar o layout de referência no Pencil (`4J5QT`).
- [x] Adicionar dependência Takumi.
- [x] Criar `opengraph-image.tsx` dinâmico em `/roast/[id]`.
- [x] Integrar query de dados reais e normalização mínima.
- [x] Adicionar fallback para roast inexistente.
- [x] Atualizar metadata com `openGraph` e `twitter` images.
- [ ] Validar preview em plataformas externas (Twitter Card Validator / Facebook Debugger).
- [ ] Revisar estratégia de cache/headers para social crawlers.
