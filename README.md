# 🛡️ SaaS com Next.js e RBAC

Monorepo de uma aplicação SaaS multi-tenant com controle de acesso baseado em roles (RBAC). Atualmente, o workspace contém a API Fastify, uma biblioteca compartilhável de autorização e configurações comuns. O frontend ainda será criado.

## Workspaces

- [`apps/`](./apps/README.md): aplicações do produto. Hoje contém a API; o README também registra as convenções de integração com o frontend futuro.
- [`apps/api/`](./apps/api/README.md): API REST, autenticação, organizações, projetos, membros, convites e faturamento.
- [`packages/`](./packages/README.md): bibliotecas compartilhadas, incluindo `@saas/auth` e `@saas/env`.
- [`config/`](./config/README.md): configurações compartilhadas de TypeScript, ESLint e Prettier.

O código e os contratos realmente compartilhados entre aplicações devem ficar em `packages/`, não dentro de uma aplicação específica. A API continua sendo responsável por autenticar requisições e aplicar as permissões no servidor.

## Requisitos

- Node.js `>=24`
- pnpm `11.25.0` (versão declarada em `package.json`)
- Docker, para executar o PostgreSQL local definido em `docker-compose.yaml`

## Começar

Na raiz do repositório:

```powershell
pnpm install
docker compose up -d pg
```

Crie um `.env` na raiz com as variáveis exigidas pela API: `DATABASE_URL`, `JWT_SECRET`, `GITHUB_OAUTH_CLIENT_ID`, `GITHUB_OAUTH_CLIENT_SECRET` e `GITHUB_OAUTH_CLIENT_REDIRECT_URI`. `SERVER_PORT` é opcional e assume `3333`. Não coloque credenciais reais no controle de versão.

Configure o banco local indicado pelo Compose na `DATABASE_URL`, depois aplique as migrations e carregue os dados de demonstração:

```powershell
pnpm --filter @saas/api db:migrate
pnpm --filter @saas/api db:seed
pnpm --filter @saas/api dev
```

O seed remove os registros existentes de organizações e usuários antes de criar os dados de demonstração. Use-o somente em um banco de desenvolvimento. A documentação interativa da API fica em <http://localhost:3333/docs>.

## Scripts da raiz

- `pnpm dev`: executa as tarefas `dev` do Turborepo.
- `pnpm build`, `pnpm lint` e `pnpm check-types`: delegam as tarefas correspondentes ao Turborepo e aos workspaces que as declaram.
- `pnpm format:api`, `pnpm format:packages`, `pnpm format:config` e `pnpm format:all`: executam o Prettier nas áreas indicadas.

Consulte os scripts de cada workspace: as tarefas de build, lint e verificação de tipos só são executadas onde estiverem configuradas.
