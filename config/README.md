# Configurações compartilhadas

Os workspaces desta pasta centralizam as configurações usadas pelos projetos do monorepo. Cada aplicação ou biblioteca escolhe as configurações adequadas ao seu ambiente por meio dos arquivos de configuração do próprio pacote.

## Prettier

`@saas/prettier` publica a configuração em `prettier/index.mjs`. Ela define largura de linha de 80 caracteres, indentação de dois espaços, ponto e vírgula, aspas duplas e vírgulas finais no estilo `es5`. Também carrega `prettier-plugin-tailwindcss` para ordenar classes Tailwind quando aplicável.

Para usar a configuração, o pacote declara `@saas/prettier` como dependência do workspace e aponta para ela no `package.json`:

```json
{
  "prettier": "@saas/prettier"
}
```

No VS Code, a extensão Prettier precisa estar instalada e habilitada. Com `editor.formatOnSave` ativo e Prettier selecionado como formatador para a linguagem, o arquivo é formatado ao salvar. Para formatar manualmente pelo terminal:

```bash
pnpm --filter @saas/prettier exec prettier --write ../../packages/auth/src
```

O caminho é relativo ao workspace selecionado (`config/prettier`), pois o `pnpm --filter` executa o comando no diretório desse pacote.

## ESLint

`@saas/eslint-config` exporta três configurações:

- `@saas/eslint-config/node`: baseada na configuração Node da Rocketseat.
- `@saas/eslint-config/library`: baseada na configuração React da Rocketseat, adequada às bibliotecas com JSX.
- `@saas/eslint-config/next`: baseada na configuração Next.js da Rocketseat.

As três ativam `simple-import-sort` como regra de erro para a ordenação de imports. Os pacotes selecionam uma configuração no campo `eslintConfig` do `package.json`. Essa configuração só é executada quando o ESLint é chamado; o Prettier não substitui nem executa o ESLint.

## TypeScript

`@saas/tsconfig` fornece configurações-base:

- `node.json`: ambiente Node com módulos e resolução `NodeNext`, tipos do Node e verificações estritas.
- `library.json`: configuração no modo bundler para código de biblioteca que pode ser consumido por ferramentas frontend.

Cada pacote estende a base apropriada e pode acrescentar opções próprias. Por exemplo, a API estende `@saas/tsconfig/node.json`, enquanto `packages/auth` estende `@saas/tsconfig/library.json`. A escolha deve refletir o ambiente de execução e empacotamento do projeto, não apenas a versão do Node instalada.

Os pacotes consumidores declaram `"@saas/tsconfig": "workspace:*"` como dependência de desenvolvimento para resolver essas bases.
