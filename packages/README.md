# Pacotes compartilhados

Os diretórios em `packages/` contêm bibliotecas reutilizáveis pelas aplicações do monorepo. Atualmente, há dois pacotes funcionais: `@saas/auth` e `@saas/env`.

## `@saas/auth`

Centraliza os tipos de role, os subjects e as regras de autorização usando CASL e Zod. A API o consome como dependência `workspace:*`; ele também pode ser usado por um frontend para apresentar a interface adequada, sem substituir a autorização obrigatória no backend.

- `src/roles.ts`: roles `ADMIN`, `MEMBER` e `BILLING`.
- `src/subjects/`: ações e recursos aceitos pela ability, incluindo organização, projeto, usuário, convite e faturamento.
- `src/models/`: schemas Zod dos dados usados nas verificações de permissão.
- `src/permissions.ts`: regras associadas a cada role.
- `src/index.ts`: exports públicos e `defineAbilityFor(user)`, que cria uma ability e identifica os recursos pelo `__typename`.

Exemplo:

```ts
import { defineAbilityFor, organizationSchema } from "@saas/auth";

const user = { id: "user-id", role: "ADMIN" } as const;
const organization = organizationSchema.parse({
  id: "organization-id",
  ownerId: user.id,
});
const ability = defineAbilityFor(user);

if (ability.cannot("update", organization)) {
  throw new Error("Acesso negado");
}
```

Regras atuais, em resumo:

- `ADMIN` pode gerenciar recursos em geral, mas a atualização e a transferência de propriedade de uma organização dependem de `ownerId` corresponder ao usuário.
- `MEMBER` pode consultar usuários, consultar e criar projetos e atualizar/excluir somente projetos de que é proprietário.
- `BILLING` pode gerenciar recursos de faturamento.

A role é obtida da associação do usuário com a organização na API. Ser `ADMIN` de uma associação não significa, por si só, ser o proprietário da organização.

## `@saas/env`

Centraliza a validação das variáveis de ambiente com Zod. No estado atual, a configuração contém variáveis de servidor usadas pela API, incluindo banco de dados, JWT e OAuth. **Não importe esse pacote em código frontend executado no navegador**, pois ele não é um contrato público de configuração.

## Diretrizes para novos pacotes

Coloque em `packages/` código que precise ser compartilhado entre a API e outras aplicações — por exemplo, schemas de entrada/saída ou tipos públicos. Mantenha segredos e acesso a recursos de servidor fora dos contratos enviados ao cliente. Consulte [`../config/README.md`](../config/README.md) para as configurações compartilhadas de TypeScript, ESLint e Prettier.
