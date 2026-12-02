# SaaS multi-tenant & RBAC

Neste resumo, discutimos a importância de entender conceitos como SaaS (Software as a Service) e RBAC (Role Based Authorization Control) antes de desenvolver um aplicativo. Exploramos as diferenças entre single-tenant e multi-tenant, destacando que multi-tenant não necessariamente significa múltiplos subdomínios. Abordamos a estratégia de permissões, comparando RBAC e ABAC (Attribute Based Authorization Control), e sugerimos manter as permissões e cargos do SaaS no código, simplificando o banco de dados. O projeto abordado ajudará a entender como lidar com permissões no código e no banco de dados.

SaaS = Software as a Service

## Single Tenant vc Multi Tenant

### Single

Um software que é utilizado por **UMA** empresa.

- (delphi/java)
- PDV
- Cópias ZIP
- TeamViewer
- Instalação Manual

Infraestrutura única para cliente

### Multi

Um software que é usado por mais de uma empresa com a mesma infraestutura

Multi Tenant **NÃO QUER DIZER**:

- Multi subdomínios. ["empresa1.app.com", "empresa2.app.com"].
- Um banco por empresa. A grande maioria dos SaaS que são Multi Tenant não usam um banco por empresa.

Ah não ser que sejam:

1. Público (Governo);
2. LGPD / Contrato individual (Itaú);

Estratégia de subdomínios: **Páginas públicas**.

## Autorização

`RBAC`- Role Base Authorization Control

Role:

- Admin
- Billing
- Developer
- Member

`ABAC` - Attribute Based Authorization Control

- Admin pode editar um projeto
- Membro pode editar o **título** de um projeto

## Banco de Dados

```(Aqui será um mermaid)
---------
| Users |
---------
- roleId

---------
| Roles |
---------
- admin
- billing
- member

---------------
| Permissions |
---------------
- roleId
```

> O usuário deveria poder criar novas roles?

```(Aqui será um mermaid)
---------
| Teams |
---------

---------
| Users |
---------

---------------
| Membership |
---------------
- userId
- teamId
```

```ts
ROLE[] = ('admin' | 'billing' | 'member')
```

`permissions.ts`

```ts
{
  'admin': ['create_project', 'delete_project', ...],
  'member': ['view_project', ...],
}
```

## Criando pacote de autenticação

Nesta aula, foi abordado o processo de criação de um pacote para definir permissões em uma aplicação. O instrutor explicou a importância de compartilhar essa parte entre o front-end e o back-end, destacando a necessidade de definir as permissões nos arquivos de código da aplicação. Foram detalhados os passos para criar o pacote, configurar dependências internas, como eslint e prettier, e ajustar as configurações do TypeScript. Ao final, o foco foi na organização dos arquivos TypeScript dentro do pacote para facilitar a importação em projetos React e Node.

## CASL

### Introdução

Uso da biblioteca CASL para autorização em aplicações JavaScript, tanto no backend quanto no frontend. Explicamos como definir permissões para entidades da aplicação, como usuários podem interagir com elas e como adicionar condições específicas. Destacamos a importância de manter as regras de negócio no backend e mostra como o CASL facilita a definição de permissões de forma semântica. Também mencionamos a lógica padrão de negar tudo e a integração com a sintaxe do MongoDB para condições.

### Criando as primeiras permissões

Nesta aula, começamos a escrever as primeiras permissões usando a sintaxe do CASL. Definimos ações como manage e invite, e subjects como user e all. A entidade "all" representa permissões em todas as entidades, enquanto "manage" representa todas as permissões. Criamos permissões usando "can" e "cannot", definindo o que os usuários podem ou não fazer. Exportamos as permissões e testamos em uma aplicação Node, preparando o terreno para controlar roles.

### Permissões por cargos

Nesta aula, foi abordado como configurar permissões diferentes para cada cargo de usuário, utilizando o TypeScript e o CASL. Foi criado um arquivo chamado permissions.ts, onde foram definidas as permissões para os cargos de admin e membro. Foi explicado como tipar as funções e como definir as permissões com base nos cargos dos usuários. Ao final, foi demonstrado como verificar as permissões de um usuário com base em seu cargo, permitindo um controle mais granular das permissões.

### Otimizando a tipagem das permissões

Nesta aula, melhoramos as permissões e tipagem antes de escrever o restante das permissões. Utilizamos a biblioteca Zod para tornar a tipagem mais legível e semântica. Exploramos conceitos como tuplas e unions para definir os tipos de permissões de forma mais precisa. Além disso, introduzimos o uso de literais do Zod para especificar valores específicos. Também abordamos a criação de roles e subjects, e organizamos as permissões de forma mais estruturada. Ao final, as permissões foram tipadas e validadas com sucesso.