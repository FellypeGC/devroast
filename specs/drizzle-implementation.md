# Especificação: Implementação do Drizzle ORM

## Visão Geral

Este documento especifica a implementação do Drizzle ORM no projeto NLW Operator para persistência de dados com PostgreSQL via Docker Compose.

## Funcionalidades do Projeto

- **Análise de Código**: Usuário cola código e recebe avaliação detalhada
- **Modo Roast**: Alterna entre análise séria ou modo sarcástico
- **Leaderboard**: Códigos mais "horríveis" ranqueados por pontuação
- **Feedback Visual**: Interface com componentes visuais e feedback em tempo real

---

## Stack de Banco de Dados

- **PostgreSQL**: Banco de dados relacional
- **Docker Compose**: Orquestração do container PostgreSQL
- **Drizzle ORM**: ORM type-safe para TypeScript
- **Drizzle Kit**: CLI para migrations e introspecção

---

## Tabelas do Banco de Dados

### 1. `analyses`

Armazena as análises de código submetidas (submissões anónimas).

| Coluna | Tipo | Descrição |
|--------|------|-----------|
| `id` | `uuid` | Identificador único |
| `code` | `text` | Código submetido |
| `language` | `varchar(50)` | Linguagem do código (javascript, typescript, python, etc) |
| `mode` | `enum` | Modo da análise: `serious` ou `roast` |
| `score` | `decimal(3,1)` | Pontuação (0-10) |
| `analysis_result` | `jsonb` | Resultado detalhado da análise |
| `roast_comment` | `text` | Comentário sarcástico (se modo roast) |
| `created_at` | `timestamp` | Data da análise |

```typescript
// Schema Drizzle
export const analyses = pgTable('analyses', {
  id: uuid('id').defaultRandom().primaryKey(),
  code: text('code').notNull(),
  language: varchar('language', { length: 50 }).notNull(),
  mode: analysisModeEnum('mode').notNull().default('serious'),
  score: decimal('score', { precision: 3, scale: 1 }),
  analysisResult: jsonb('analysis_result'),
  roastComment: text('roast_comment'),
  createdAt: timestamp('created_at').defaultNow(),
});
```

### Estrutura do `analysis_result` (JSONB)

```typescript
type Issue = {
  type: 'critical' | 'warning' | 'success';
  title: string;
  description: string;
  line?: number;
};

type AnalysisResult = {
  issues: Issue[];
  summary: string;
  suggestions: string[];
};
```

---

## Enums

### `analysis_mode`

```typescript
export const analysisModeEnum = pgEnum('analysis_mode', ['serious', 'roast']);
```

---

## To-Do: Implementação

### Fase 1: Configuração do Ambiente

- [ ] Criar arquivo `docker-compose.yml` com PostgreSQL
- [ ] Configurar variáveis de ambiente (`.env`)
- [ ] Instalar dependências: `drizzle-orm`, `postgres`, `drizzle-kit`
- [ ] Criar arquivo `drizzle.config.ts`

### Fase 2: Estrutura do Drizzle

- [ ] Criar pasta `src/db/`
- [ ] Criar arquivo `src/db/schema.ts` com todas as tabelas
- [ ] Criar arquivo `src/db/index.ts` para conexão
- [ ] Configurar cliente Drizzle com pool de conexões

### Fase 3: Migrations

- [ ] Criar migration inicial com `drizzle-kit push`
- [ ] Verificar tabelas criadas no banco

### Fase 4: Operações CRUD

- [ ] Implementar função `createAnalysis()`
- [ ] Implementar função `getAnalyses()`
- [ ] Implementar função `getLeaderboard(limit)` - ordenação por score ASC (piores primeiro)
- [ ] Implementar função `getAnalysisById(id)`

### Fase 5: Integração com Frontend

- [ ] Criar API routes em `src/app/api/`
- [ ] Conectar formulário de submissão ao banco
- [ ] Atualizar leaderboard com dados reais

---

## Variáveis de Ambiente

```env
# Database
DATABASE_URL=postgres://postgres:postgres@localhost:5432/nlw_operator

# Ou individual
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=nlw_operator
```

---

## Docker Compose

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:16-alpine
    container_name: nlw_operator_db
    ports:
      - "5432:5432"
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: nlw_operator
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

---

## Estrutura de Arquivos Sugerida

```
src/
├── db/
│   ├── index.ts          # Conexão e cliente Drizzle
│   ├── schema.ts         # Definição de tabelas e enums
│   └── migrations/       # Migrations geradas
├── app/
│   └── api/
│       └── analyses/
│           └── route.ts  # Endpoints da API
└── lib/
    └── db.ts             # Utilitários de banco
```

---

## Próximos Passos

1. Executar `docker-compose up -d` para iniciar o PostgreSQL
2. Instalar dependências do Drizzle
3. Criar schema e rodar primeira migration
4. Implementar API routes
5. Conectar frontend com backend
