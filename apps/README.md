# Aplicações

Esta pasta contém as aplicações executáveis do produto. Cada subpasta direta de `apps/` é um workspace pnpm independente.

## Estado atual

- [`api/`](./api/README.md): backend Fastify com PostgreSQL/Prisma. Expõe endpoints REST e documentação OpenAPI pelo Swagger UI em `/docs`.
- Ainda não há um frontend no workspace. Quando criado, ele deverá ser outra aplicação em `apps/` (por exemplo, `apps/web`).

## Integração entre frontend e API

- Use os schemas e tipos compartilháveis de `packages/` quando forem contratos comuns a mais de uma aplicação. `@saas/auth` contém roles, subjects e regras CASL.
- O frontend pode usar permissões para adaptar a interface, mas a API deve validar novamente a identidade, a associação à organização e a permissão em cada operação protegida.
- Os endpoints e schemas de requisição/resposta publicados pelo Swagger da API são a referência de integração. Consulte [`api/README.md`](./api/README.md) e `/docs`.
- A autenticação protegida usa JWT no cabeçalho `Authorization: Bearer <token>`.
- Não importe configurações secretas de `@saas/env` para código executado no navegador. Variáveis de banco, JWT e OAuth são de servidor; contratos seguros para o cliente devem ser separados.

O código reutilizado por mais de uma aplicação deve pertencer a um pacote em `packages/`, em vez de ser importado diretamente de outra aplicação.
