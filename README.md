# 🛡️ SaaS com Next.js e RBAC

Este repositório está construindo, passo a passo, a base de um SaaS com controle de acesso. No momento, o foco está em um monorepo pnpm, uma API Node de demonstração e um pacote compartilhado para definir e avaliar permissões. A aplicação Next.js, persistência de dados e funcionalidades completas de organizações ainda serão adicionadas.

## Estrutura atual

- `apps/api`: aplicação Node de demonstração. O comando `dev` executa `src/index.ts` com `tsx watch`.
- `packages/auth`: biblioteca compartilhável de autorização, com roles, subjects, modelos e regras CASL validadas com Zod.
- `config/`: configurações compartilhadas de Prettier, ESLint e TypeScript.

O pacote `@saas/auth` é uma dependência de workspace da API. Assim, as regras de autorização podem ser reutilizadas por diferentes aplicações do monorepo, mantendo a decisão de acesso no código compartilhado.

## Conceitos do projeto

SaaS é um software oferecido como serviço. Em uma aplicação multi-tenant, diferentes organizações usam a mesma aplicação e infraestrutura, e cada operação deve respeitar o tenant ativo. Isso não exige subdomínios ou bancos separados por organização. Já em um modelo single-tenant, cada cliente tem uma instância dedicada.

RBAC (Role-Based Access Control) organiza permissões por cargos, como `ADMIN`, `MEMBER` e `BILLING`. O projeto usa CASL para expressar essas regras, inclusive condições por recurso, como permitir que um membro atualize apenas projetos dos quais é proprietário. A verificação de autorização deve ser aplicada no backend; ocultar uma ação na interface não substitui essa validação.

Embora o pacote já modele organizações e regras condicionais, a separação completa de tenants, autenticação e armazenamento ainda não está implementada.

## Requisitos e comandos

O `package.json` da raiz declara Node.js `>=24` e pnpm `11.25.0`.

```bash
pnpm install
pnpm --filter @saas/api dev
```

Os comandos `build`, `lint` e `check-types` da raiz delegam tarefas ao Turborepo. Cada pacote precisa declarar a tarefa correspondente para que ela seja executada; consulte os scripts nos `package.json` dos workspaces.

Mais detalhes sobre as configurações compartilhadas estão em [`config/README.md`](./config/README.md), e sobre autorização em [`packages/README.md`](./packages/README.md).
