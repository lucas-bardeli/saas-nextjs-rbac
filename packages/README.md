# Pacotes compartilhados

Os diretórios em `packages/` contêm código reutilizável pelas aplicações do monorepo. Atualmente, o pacote implementado é `@saas/auth`, responsável pelas regras de autorização.

## `@saas/auth`

O pacote centraliza as roles, os tipos de recurso (subjects), os modelos validados com Zod e as regras CASL. A API consome o pacote por meio da dependência `workspace:*`, e outras aplicações poderão reutilizar as mesmas regras.

### Como as permissões estão organizadas

- `src/roles.ts` define as roles aceitas: `ADMIN`, `MEMBER` e `BILLING`.
- `src/subjects/` define as ações e os recursos que podem ser verificados, como `Project`, `Organization`, `User`, `Invite` e `Billing`.
- `src/models/` valida os dados usados nas regras, incluindo usuário, projeto e organização.
- `src/permissions.ts` associa uma função de permissões a cada role. As regras podem depender do usuário e dos atributos do recurso.
- `src/index.ts` monta a ability com `defineAbilityFor(user)`, usando o `__typename` para reconhecer o tipo de um recurso. Também exporta tipos e schemas de modelos para os consumidores.

CASL oferece uma forma comum de declarar permissões (`can` e `cannot`) e consultá-las com `ability.can(...)`. As regras são negadas por padrão quando nenhuma permissão corresponde. No estado atual, por exemplo, `MEMBER` pode consultar e criar projetos, mas só pode atualizar ou excluir projetos cujo `ownerId` corresponda ao seu próprio ID. `ADMIN` tem permissões amplas, com exceções e condições para operações em organizações; `BILLING` pode gerenciar recursos de cobrança.

Exemplo de uso na API:

```ts
import { defineAbilityFor, projectSchema } from "@saas/auth";

const ability = defineAbilityFor({ id: "user-id", role: "MEMBER" });
const project = projectSchema.parse({
  id: "project-id",
  ownerId: "user-id",
});

console.log(ability.can("delete", project));
```

O pacote define autorização, não autenticação: o consumidor precisa obter e validar a identidade do usuário antes de chamar `defineAbilityFor`. A decisão deve ser aplicada no backend; verificações na interface servem apenas para adaptar a experiência do usuário.

### Tenancy e escopo atual

Single-tenant normalmente dedica uma instância a um cliente; multi-tenant atende diferentes organizações na mesma aplicação e precisa separar corretamente os dados e operações por organização. Isso não depende de usar subdomínios diferentes nem exige, por si só, um banco de dados por organização.

O projeto está sendo preparado para um SaaS multi-tenant, mas ainda não implementa autenticação, persistência de organizações, associação de usuários a organizações nem isolamento completo dos dados. Existem modelos e regras de autorização para alguns recursos; isso, sozinho, não constitui uma implementação completa de multi-tenancy.

Como direção de modelagem para uma etapa futura, a role pode pertencer à associação do usuário com a organização, em vez de ser uma propriedade global do usuário:

```mermaid
flowchart
    Users[Users] --- Membership[Membership]
    Organizations[Organizations] --- Membership
    Membership --- MembershipInfo["userId<br/>organizationId<br/>role"]
```

Esse diagrama é conceitual e ainda não corresponde a tabelas ou relações implementadas no projeto. A decisão sobre roles configuráveis e seu armazenamento será documentada quando a persistência for adicionada.

### Executar a demonstração

Na raiz do repositório, execute:

```bash
pnpm --filter @saas/api dev
```

O script `dev` da API usa `tsx watch` para executar `apps/api/src/index.ts`, que importa `@saas/auth` e imprime os resultados de algumas verificações de permissão.

As configurações de lint, formatação e TypeScript usadas pelos pacotes estão descritas em [`../config/README.md`](../config/README.md).
