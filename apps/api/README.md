# API

Backend REST do SaaS, implementado com Fastify, TypeScript, Zod e Prisma 7. A API usa PostgreSQL, JWT para autenticação e `@saas/auth` para avaliar permissões CASL. Os schemas das rotas geram a documentação OpenAPI, servida pelo Swagger UI.

## Requisitos e configuração

- Node.js `>=24` e pnpm `11.25.0`
- PostgreSQL; para desenvolvimento local, o repositório fornece um serviço Compose
- Um arquivo `.env` na raiz do repositório. Os scripts da API o carregam por meio de `dotenv-cli`.

Variáveis lidas por `@saas/env`:

| Variável                           | Obrigatória | Uso                              |
| ---------------------------------- | ----------- | -------------------------------- |
| `DATABASE_URL`                     | Sim         | URL de conexão PostgreSQL        |
| `JWT_SECRET`                       | Sim         | Assinatura e validação dos JWTs  |
| `GITHUB_OAUTH_CLIENT_ID`           | Sim         | OAuth do GitHub                  |
| `GITHUB_OAUTH_CLIENT_SECRET`       | Sim         | OAuth do GitHub                  |
| `GITHUB_OAUTH_CLIENT_REDIRECT_URI` | Sim         | URI de redirecionamento do OAuth |
| `SERVER_PORT`                      | Não         | Porta HTTP; padrão `3333`        |

Os valores de OAuth são exigidos pela validação atual do ambiente, mesmo ao testar somente endpoints que não usam OAuth. Mantenha os segredos fora do Git.

## Executar localmente

Execute os comandos a partir da raiz do repositório:

```powershell
pnpm install
docker compose up -d pg
pnpm --filter @saas/api db:migrate
pnpm --filter @saas/api db:seed
pnpm --filter @saas/api dev
```

O seed limpa os registros atuais de organizações e usuários e insere dados de demonstração; não o execute em um banco com dados que queira preservar. A senha usada pelos usuários de demonstração é `12345678`, portanto esses dados são somente para desenvolvimento.

Também é possível executar os scripts do pacote dentro de `apps/api`:

```powershell
pnpm db:migrate
pnpm db:seed
pnpm db:studio
```

Use `pnpm db:seed` ou `pnpm env:load prisma db seed` para carregar o `.env` antes do Prisma. Executar `pnpm prisma db seed` diretamente não usa o script `env:load`, então a configuração do Prisma pode falhar por variáveis ausentes.

Scripts disponíveis em `apps/api/package.json`:

- `pnpm dev`: inicia o servidor com `tsx watch`.
- `pnpm db:migrate`: executa `prisma migrate dev`.
- `pnpm db:seed`: executa o seed configurado em `prisma7.config.ts`.
- `pnpm prisma:generate`: gera o Prisma Client.
- `pnpm db:studio`: abre o Prisma Studio.

## Swagger

Com o servidor ativo:

- Base local: <http://localhost:3333>
- Documentação interativa: <http://localhost:3333/docs>

Endpoints protegidos exigem `Authorization: Bearer <token>`. Os schemas de parâmetros, body e resposta são definidos junto das rotas e usados para gerar a especificação OpenAPI.

## Endpoints implementados

`slug` identifica a organização na URL. Salvo indicação de rota pública, os endpoints exigem JWT.

### Autenticação e usuário

| Método | Rota                 | Acesso                                 |
| ------ | -------------------- | -------------------------------------- |
| `POST` | `/users`             | Público: cria conta                    |
| `POST` | `/sessions/password` | Público: autentica com e-mail e senha  |
| `POST` | `/sessions/github`   | Público: autentica com GitHub          |
| `GET`  | `/profile`           | JWT: perfil do usuário autenticado     |
| `POST` | `/password/recover`  | Público: solicita recuperação de senha |
| `POST` | `/password/reset`    | Público: redefine senha com código     |

### Organizações

| Método   | Rota                              | Operação                       |
| -------- | --------------------------------- | ------------------------------ |
| `POST`   | `/organizations`                  | Criar organização              |
| `GET`    | `/organizations`                  | Listar organizações do usuário |
| `GET`    | `/organizations/:slug`            | Obter detalhes                 |
| `GET`    | `/organizations/:slug/membership` | Obter a associação atual       |
| `PUT`    | `/organizations/:slug`            | Atualizar detalhes             |
| `DELETE` | `/organizations/:slug`            | Encerrar organização           |
| `PATCH`  | `/organizations/:slug/owner`      | Transferir propriedade         |

### Projetos

| Método   | Rota                                            | Operação          |
| -------- | ----------------------------------------------- | ----------------- |
| `POST`   | `/organizations/:slug/projects`                 | Criar projeto     |
| `GET`    | `/organizations/:slug/projects`                 | Listar projetos   |
| `GET`    | `/organizations/:orgSlug/projects/:projectSlug` | Obter detalhes    |
| `PUT`    | `/organizations/:slug/projects/:projectId`      | Atualizar projeto |
| `DELETE` | `/organizations/:slug/projects/:projectId`      | Excluir projeto   |

### Membros

| Método   | Rota                                     | Operação       |
| -------- | ---------------------------------------- | -------------- |
| `GET`    | `/organizations/:slug/members`           | Listar membros |
| `PUT`    | `/organizations/:slug/members/:memberId` | Atualizar role |
| `DELETE` | `/organizations/:slug/members/:memberId` | Remover membro |

`memberId` é o `id` do registro de associação retornado pela listagem, não o `userId` da pessoa.

### Convites e faturamento

| Método | Rota                                     | Acesso/Operação                           |
| ------ | ---------------------------------------- | ----------------------------------------- |
| `POST` | `/organizations/:slug/invites`           | JWT: criar convite                        |
| `GET`  | `/organizations/:slug/invites`           | JWT: listar convites da organização       |
| `POST` | `/organizations/:slug/invites/:inviteId` | JWT: revogar convite                      |
| `GET`  | `/invites/:inviteId`                     | Público: obter detalhes do convite        |
| `POST` | `/invites/:inviteId/accept`              | JWT: aceitar convite                      |
| `POST` | `/invites/:inviteId/reject`              | JWT: rejeitar convite                     |
| `POST` | `/pending-invites`                       | JWT: listar convites pendentes do usuário |
| `GET`  | `/organizations/:slug/billing`           | JWT: obter valores de faturamento         |

A rota de faturamento calcula o valor usando membros que não têm role `BILLING` (10 por membro) e projetos (20 por projeto). A permissão `Billing` também é verificada pela API.

## Autenticação e autorização

O plugin de autenticação valida o JWT e resolve a associação do usuário pelo slug da organização. A role é da associação (`Member`), enquanto a propriedade é representada separadamente por `Organization.ownerId`. Assim, uma role `ADMIN` não implica automaticamente ser proprietário: ações condicionadas ao proprietário verificam também o `ownerId`.

As regras de autorização compartilhadas estão em [`../../packages/README.md`](../../packages/README.md). A interface pode usar essas regras para adaptar a experiência, mas a API é a autoridade final e deve validar cada operação.

## Banco de dados

O schema Prisma está em [`prisma/schema.prisma`](./prisma/schema.prisma). As roles de associação são `ADMIN`, `MEMBER` e `BILLING`.

```mermaid
erDiagram
    USER {
        string id PK
        string email UK
        string name
        string password_hash
    }
    TOKEN {
        string id PK
        string type
        string user_id FK
    }
    ACCOUNT {
        string id PK
        string provider
        string provider_account_id UK
        string user_id FK
    }
    ORGANIZATION {
        string id PK
        string name
        string slug UK
        string domain UK
        string owner_id FK
    }
    MEMBER {
        string id PK
        string role
        string organization_id FK
        string user_id FK
    }
    INVITE {
        string id PK
        string email
        string role
        string organization_id FK
        string author_id FK
    }
    PROJECT {
        string id PK
        string name
        string slug UK
        string organization_id FK
        string owner_id FK
    }

    USER ||--o{ TOKEN : possui
    USER ||--o{ ACCOUNT : possui
    USER ||--o{ ORGANIZATION : "e proprietario"
    USER ||--o{ MEMBER : participa
    ORGANIZATION ||--o{ MEMBER : contem
    ORGANIZATION ||--o{ INVITE : recebe
    USER o|--o{ INVITE : cria
    ORGANIZATION ||--o{ PROJECT : contem
    USER ||--o{ PROJECT : "e proprietario"
```

Uma organização agrupa projetos, convites e associações de membros. `MEMBER` é a relação entre usuário e organização e guarda a role daquela associação. `INVITE.author_id` é opcional.

O schema define cascata ao excluir usuários para tokens, contas e associações, e ao excluir organizações para membros, convites e projetos. A relação de proprietário da organização e do projeto não tem cascata explícita; essas referências podem impedir a exclusão direta de um usuário proprietário. O encerramento de uma organização remove seus registros dependentes conforme as cascatas aplicadas pela migration.
