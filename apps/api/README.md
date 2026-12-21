# Back-End

This project contains all the necessary boilerplate to setup a multi-tenant SaaS with Next.js including authentication and RBAC authorization.

## Requisitos da aplicação

Vamos desenvolver o backend de uma aplicação integrando permissões. O foco será em autenticação, autorização e CRUD, com uma estrutura de SaaS para várias organizações e projetos. As funcionalidades incluem autenticação por e-mail, criação de organizações, convite de membros, gerenciamento de projetos e rota de faturamento. Três roles são definidas: administrador, membro e billing, cada um com permissões específicas. O README detalha todas as features e permissões, facilitando a compreensão e implementação da aplicação.

### Authentication

- [ ] It should be able to authenticate using e-mail & password;
- [ ] It should be able to authenticate using Github account;
- [ ] It should be able to recover password using e-mail;
- [ ] It should be able to create an account (e-mail, name and password);

### Organizations

- [ ] It should be able to create a new organization;
- [ ] It should be able to get organizations to which the user belongs;
- [ ] It should be able to update an organization;
- [ ] It should be able to shutdown an organization;
- [ ] It should be able to transfer organization ownership;

### Invites

- [ ] It should be able to invite a new member (e-mail, role);
- [ ] It should be able to accept an invite;
- [ ] It should be able to revoke a pending invite;

### Members

- [ ] It should be able to get organization members;
- [ ] It should be able to update a member role;

### Projects

- [ ] It should be able to get projects within a organization;
- [ ] It should be able to create a new project (name, url, description);
- [ ] It should be able to update a project (name, url, description);
- [ ] It should be able to delete a project;

### Billing

- [ ] It should be able to get billing details for organization ($20 per project / $10 per member excluding billing role);

## RBAC

Roles & permissions.

### Roles

- Owner (count as administrator)
- Administrator
- Member
- Billing (one per organization)
- Anonymous

### Permissions table

|                        | Administrator | Member | Billing | Anonymous |
| ---------------------- | ------------- | ------ | ------- | --------- |
| Update organization    | ✅            | ❌     | ❌      | ❌        |
| Delete organization    | ✅            | ❌     | ❌      | ❌        |
| Invite a member        | ✅            | ❌     | ❌      | ❌        |
| Revoke an invite       | ✅            | ❌     | ❌      | ❌        |
| List members           | ✅            | ✅     | ✅      | ❌        |
| Transfer ownership     | ⚠️            | ❌     | ❌      | ❌        |
| Update member role     | ✅            | ❌     | ❌      | ❌        |
| Delete member          | ✅            | ⚠️     | ❌      | ❌        |
| List projects          | ✅            | ✅     | ✅      | ❌        |
| Create a new project   | ✅            | ✅     | ❌      | ❌        |
| Update a project       | ✅            | ⚠️     | ❌      | ❌        |
| Delete a project       | ✅            | ⚠️     | ❌      | ❌        |
| Get billing details    | ✅            | ❌     | ✅      | ❌        |
| Export billing details | ✅            | ❌     | ✅      | ❌        |

> ✅ = allowed
> ❌ = not allowed
> ⚠️ = allowed w/ conditions

#### Conditions

- Only owners may transfer organization ownership;
- Only administrators and project authors may update/delete the project;
- Members can leave their own organization;

## Setup do app com Fastify

Nesse módulo você irá criar toda a aplicação back-end com Fastify. Setup do banco de dados, documentação com Swagger, desenvolvimento de todas as rotas, middleware de autenticação e OAuth com Github são os principais pontos desse módulo.

Criamos uma estrutura básica para uma API em Fastify. Configuramos o servidor, instalamos o Fastify e o Fastify Type Provider Zod para validação de dados. Configuramos o Cores para permitir acesso de qualquer front-end e o Zod para validação e serialização de dados. Criamos a rota de criação de uma nova conta com validação de dados usando Zod. Organizamos as rotas em módulos e testamos a API com o servidor rodando.

### Setup do Swagger

Nesta aula, começamos a trabalhar na documentação da API usando o FastFi Swagger para gerar a especificação OpenAPI automaticamente com base no schema. Instalamos o FastFi Swagger e o FastFi Swagger-UI para visualizar a documentação da API. A documentação mostra a rota de criação de conta com detalhes do request body e do schema. A integração com o Zod facilita a criação da documentação. Agora podemos continuar criando a documentação conforme adicionamos mais rotas à nossa aplicação.

### Error Handling no Fastify

Nessa aula abordamos a importância do tratamento de erros em uma API, destacando a padronização das mensagens de erro e a criação de classes de erro personalizadas. O instrutor demonstra a criação de classes como BadRequestError e UnauthorizedError, além de um ErrorHandler para lidar com diferentes tipos de erros. A aula também inclui a implementação e teste desses conceitos na API, visando garantir a consistência e segurança das respostas da aplicação.

## Setup do banco de dados

Nesta aula, configuramos um banco de dados utilizando Prisma como ORM. Instalamos o Prisma, criamos um arquivo docker-compose.yml para configurar um banco de dados Postgres, definimos a estrutura do banco de dados com tabelas como usuário, convite, membro, organização e projeto. Também criamos relacionamentos entre as tabelas e índices únicos para garantir integridade dos dados. Por fim, executamos as migrações para criar a estrutura do banco de dados. O foco foi na estrutura do banco de dados, não no Prisma em si.

### Criando seed do banco de dados

Nesta aula abordamos a criação de um seed para pré-popular um banco de dados com dados fictícios usando o Prisma Client e o Faker. É explicado a importância de ter dados pré-existentes para facilitar os testes das funcionalidades, especialmente as relacionadas às permissões. São criados usuários com diferentes roles, organizações e projetos de forma automatizada. O seed é executado e verificado no Prisma Studio para garantir que os dados foram inseridos corretamente.

### Ajustes nos cascades do banco de dados

Nesta aula, é abordada a configuração da parte de Cascading no banco de dados. São explicados os passos necessários para garantir a integridade referencial dos dados, como deletar convites, membros e projetos de uma organização quando ela for deletada. Também é mencionado o uso de cascata para deletar automaticamente registros relacionados, como convites, membros e projetos, ao deletar uma organização ou usuário. Além disso, é destacada a importância de rodar o comando de migrate após as alterações.

## Rotas da API

### Usuários

#### Rota cadastro de usuário

Nesta aula, é abordado o processo de criação de conta de usuário em uma aplicação utilizando Prisma. São detalhados passos como a conexão com o Prisma Client, a verificação de dados do usuário, a utilização do bcrypt.js para fazer o hash das senhas, e a criação do usuário no banco de dados. Também é mencionada a importância de definir corretamente o número de rounds para o hash das senhas, visando a segurança da aplicação. Ao final, é destacada a importância de testar a rota de criação de conta e verificar os resultados no banco de dados.

#### Associação automática via e-mail

Neste trecho da aula, é abordada a implementação de uma funcionalidade em uma rota de criação de conta. Quando um usuário se cadastra com um e-mail de uma organização específica, ele é automaticamente associado a essa organização, se a opção correspondente estiver ativada. O instrutor demonstra como realizar essa associação verificando o domínio do e-mail do usuário e criando um relacionamento entre o usuário e a organização no banco de dados. Ao final, é feita uma demonstração prática dessa funcionalidade.

#### Autenticação via senha

Nesta aula, é abordado o processo de autenticação com senha em uma aplicação, utilizando o Fastify. Mostrando como autenticar um usuário com senha ou GitHub, verificar as credenciais, gerar um token JWT e configurar o FastifyJWT.

#### Perfil do usuário logado

Neste trecho, foi abordado o processo de documentação de rotas no Swagger, detalhando as respostas esperadas, como o status 201 e 400. Além disso, foi mencionada a criação de uma rota para retornar o perfil do usuário logado, utilizando autenticação via JWT e tipagem de resposta. A importância da seleção de dados relevantes para o front-end e a documentação detalhada para facilitar o desenvolvimento foram destacadas. A tipagem foi ressaltada como uma ferramenta útil na prevenção de erros.

#### Criando middleware de autenticação

Nesta aula, criamos um middleware de autenticação no Fastify para validar se o usuário está logado e obter informações do usuário. Foi explicado como adicionar lógica de autenticação em rotas, estendendo a interface FastifyRequest para incluir novos métodos. Foi destacada a importância do escopo no Fastify e como usar o FastifyPlugin para aplicar plugins em toda a aplicação. Com o middleware de autenticação configurado, podemos prosseguir com as demais rotas do projeto.

#### Troca de senha

Nesta aula, foi desenvolvida a rota RequestPasswordRecover para permitir que usuários solicitem recuperação de senha. Foi explicado o processo de criação do token de recuperação e como realizar o reset da senha. A importância de manter a resposta da rota sempre como sucesso, independentemente da existência do usuário, foi destacada para proteger a privacidade dos dados. O instrutor demonstrou o funcionamento das rotas no Swagger, exemplificando o processo de recuperação e reset de senha.

#### Fluxo de OAuth com GitHub

Nesta aula, vamos abordar a autenticação com o GitHub em um projeto, seguindo o fluxo padrão do GitHub. Vamos criar um aplicativo de autorização no GitHub, obtendo o client ID e o redirect URI. Ao clicar em "Logar com GitHub" no front-end, o usuário será redirecionado para uma URL específica. O processo envolve trocar um código por um access token, permitindo acessar informações do usuário. Vamos construir essa funcionalidade, focando no processo do back-end.

[Autorizar aplicativos OAuth - GitHub Docs](https://docs.github.com/pt/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps)

### Organizações

#### Criação de organização

Neste trecho da aula, foi abordada a criação de uma nova rota para a aplicação, envolvendo a parte de CRUD (Create, Read, Update, Delete) e permissões. Foi criada a rota de criação de uma organização, com validação de dados utilizando o Zod, autenticação do usuário, verificação de duplicidade de domínio e associação do usuário como administrador da organização criada. Ao final, foi demonstrado o teste da rota no Swagger, mostrando a criação bem-sucedida da organização no banco de dados.

#### Obtendo Afiliação

Neste trecho da aula, foi abordado a criação de rotas que exigem permissões de usuário. Foi explicado como determinar as permissões do usuário com base na role, utilizando o slug da organização ao invés do ID para facilitar a identificação na URL. Foi demonstrado o desenvolvimento de um método para obter informações de associação de um usuário com uma organização, considerando as permissões do usuário. Além disso, foi mostrado como retornar os dados da associação em uma rota específica.

#### Listagem e detalhe da organização

Nesta aula, são desenvolvidas as últimas duas rotas do projeto, que não requerem verificação de permissão. A primeira rota lista organizações e a segunda traz detalhes de uma organização específica. São abordados detalhes como a definição dos tipos de requisição, os parâmetros necessários e a estrutura de retorno de dados. Também é discutida a importância de tipagem e organização dos dados retornados. Ao final, é feita uma demonstração prática das rotas desenvolvidas.

#### Atualizar organização

Nesta aula, foi abordada a criação da rota de atualização de uma organização, onde é necessário verificar as permissões do usuário. Foi explicado o uso do pacote de permissões criado anteriormente, a importância dos modelos de usuário e organização, e a definição das permissões de atualização. Também foi mostrado como verificar se o usuário tem permissão para atualizar a organização e realizar as devidas validações. Ao final, foi sugerida a abstração de código em uma função `getUserPermissions`.

#### Encerrar organização

Nesta aula, foi criada a rota ShutdownOrganization, semelhante à rota Update, porém utilizando o método Delete. Foram feitas as devidas verificações de permissões e a rota foi testada no servidor. Durante a execução, houve um erro de leitura de propriedades undefined, que foi corrigido utilizando o método bind do JavaScript para manter a referência correta ao objeto. Após a correção, a rota foi testada novamente com sucesso, demonstrando a funcionalidade do Delete.

#### Transferir organização

Nesta da aula, foi abordado o desenvolvimento da rota de transferência de propriedade de uma organização em uma aplicação. Foi explicado o uso do método patch para atualizar informações específicas, como o dono da organização. Também foi mostrado como verificar se o usuário para quem a organização será transferida é um membro válido, atualizando sua função para admin, e em seguida, atualizando a organização com o novo dono. Foi sugerido o uso de transações para garantir a consistência das operações.

### Projetos

#### Criação de projetos

Nesta aula, criamos rotas relacionadas a projetos dentro de organizações. Utilizamos um prefixo na URL para identificar a organização em que queremos criar um projeto. Implementamos a lógica para verificar permissões do usuário antes de permitir a criação do projeto. Utilizamos o Prisma para criar o projeto com nome, descrição, organização e proprietário. Testamos a criação do projeto com sucesso.

#### Remover projeto

Nesta aula, foi abordado o processo de exclusão de um projeto. Foi explicado o uso do método delete, a necessidade do projectId para identificar o projeto a ser excluído e a resposta esperada, um status 204. Foi destacada a importância de verificar as permissões do usuário antes de excluir o projeto, garantindo que ele seja o proprietário. Foi mencionada a criação de um modelo de projeto e a necessidade de realizar um parse antes de verificar as permissões. O instrutor ressaltou a importância de testar as rotas manualmente e a possibilidade de implementar testes automatizados no futuro.

#### Detalhes do projeto

Vamos criar a rota getProject para retornar detalhes de um único projeto. Utilizaremos o slug do projeto em vez do id, visando uma URL mais amigável. Faremos a busca no banco de dados com Prisma e definiremos os campos a serem retornados. Tiparemos a resposta e tratamos o caso de projeto não encontrado. Com isso, finalizamos mais uma rota na aplicação.

#### Listagem de projetos

Neste trecho, foi feita a listagem de projetos em uma aplicação. Foram feitas correções na rota, adicionado um parâmetro de organização, ordenação dos projetos por data de criação e tipagem da resposta. Também foi feita a verificação de permissão e ajustes no retorno da listagem. Ao final, foi testada a rota no Swagger e a listagem de projetos foi exibida corretamente.

#### Atualizar projeto

Vamos atualizar um projeto usando a rota "delete project" para agilizar, verificando permissões antes de atualizar. Se tudo correr bem, teremos um retorno 204 vazio. A rota "update project" permitirá atualizar nome e descrição do projeto, finalizando mais uma etapa da aplicação.

### Membros

#### Membros da organização

Nesta aula, foi desenvolvida uma rota para obter membros de uma organização. Foram feitas consultas ao banco de dados para obter informações dos usuários e membros, organizando os dados de forma mais clara. Foi explicado o processo de mapeamento dos dados e a estrutura do array resultante. Além disso, houve uma correção de um erro na rota de atualização de projetos. Ao final, a rota de listagem de membros foi testada e verificada.

#### Atualizar membro

Nesta aula, foi criada uma rota para atualizar um membro, permitindo ao admin alterar a role do membro. A rota foi baseada na rota GetMembers e recebe o MemberId e a role no body. A resposta da rota é 204. A atualização só é permitida para membros da mesma organização, verificando o OrganizationId. A rota foi cadastrada como UpdateMember.

#### Remover membro

Vamos criar a função removeMember para deletar um membro da organização. Optei por "remove" em vez de "delete" para ser mais claro. A ideia é apenas remover o membro, não deletá-lo completamente. A rota de remoção está pronta, basta fazer um delete no data. A API está bem organizada e documentada. No front-end, faremos testes para garantir que tudo funcione corretamente.

### Convites

#### Criação de convites

Nesta aula, abordo a implementação da entidade de convites em uma aplicação SaaS. Exploro a lógica por trás dos convites, incluindo a possibilidade de convidar usuários já existentes ou novos. Destaco a importância de lidar com diferentes cenários, como usuários logados com e-mails diferentes. Demonstro a criação de convites no back-end, verificando regras como a associação automática de usuários por domínio de e-mail e a prevenção de convites duplicados. Ao final, realizo testes na API para garantir o funcionamento correto.

#### Detalhes do convite

Nesta aula, foi desenvolvida uma rota para obter detalhes de um convite específico. A rota `getInvite` foi criada para trazer informações como ID do convite, nome, email, cargo, data de criação, autor e organização. A rota não requer verificação de permissões, pois é acessível mesmo para usuários não logados. Os dados da organização estão contidos na chave estrangeira do convite. Ao final, a rota retorna os detalhes do convite ou uma mensagem de erro se o convite não for encontrado.

#### Listagem de convites

Nesta aula, criamos a rota `getInvites` para retornar todos os convites de uma organização. Definimos os campos a serem retornados, ordenamos por data de criação e selecionamos id, email, role, createdAt e autor. Tipamos a resposta como um array de objetos com os campos mencionados. A rota foi finalizada e está pronta para ser utilizada na aplicação.

#### Aceitar convite

Nesta aula, foi abordado o desenvolvimento de uma rota para aceitar convites de usuários. Foi explicado o processo de autenticação do usuário, verificação do convite recebido e associação do usuário a uma organização. Também foi mencionada a utilização de transações no Prisma para garantir a integridade dos dados. Ao final, é retornado um status 204 para indicar o sucesso da operação. O código foi detalhado passo a passo, mostrando a lógica por trás da implementação.

#### Rejeitar convite

Nesta aula, foi criada uma rota para rejeitar um convite de usuário, semelhante à rota de aceitar convites. São feitas verificações para garantir a existência do convite e do usuário, além de conferir se o convite pertence ao usuário correto. Ao final, é chamado o comando para deletar o convite. A rota é considerada simples de ser implementada, finalizando mais uma etapa do desenvolvimento da aplicação.

#### Deletar convite

Nesta aula, expliquei como criar uma rota para revogar um convite em uma aplicação. A revogação de convite é diferente da rejeição, pois é feita pelo administrador. Para revogar um convite, é necessário utilizar a rota "revoke invite" e fornecer o ID do convite a ser removido. Após a verificação da permissão do usuário e da existência do convite, é feita a exclusão do convite. É importante garantir que o usuário só possa excluir convites da sua própria organização.

#### Convites pendentes

Nesta aula, vamos criar a rota para listar os convites pendentes de um usuário.
