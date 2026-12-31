# Web (Front-End)

Nesse módulo você irá criar todo o front-end do projeto. Setup do Next.js, estilização com shadcn, rotas da aplicação, server actions, server components, hooks customizados, OAuth Github, componentização e parallel/interception routes foram os principais pontos abordados.

### Setup do projeto Next.js

Nesta aula, configuramos um projeto Next em um monorepo, utilizando a versão 15 do Next. Utilizamos o comando `pnpm create next-app` com algumas configurações específicas, como TypeScript e Tailwind CSS. Também ajustamos o ESLint e o TypeScript config para o projeto, garantindo que tudo funcione corretamente. Ao final, limpamos o projeto removendo arquivos e ajustando a configuração da fonte para a fonte "Inter".

### Setup do shadcn/ui

Nesta aula, configuramos o Chats NY para a interface, utilizando componentes pré-estilizados. Focamos nas funcionalidades, não no CSS. Configuramos as variáveis CSS, temas Light e Dark, e instalamos componentes como alert, button, input, label e separator. Exploramos arquivos criados pelo Chats NY e ajustamos dependências. Apesar das mudanças no React 19, os componentes continuam funcionando. Demonstramos a utilização do botão "Sign In" com o estilo do Chats NY.

## Páginas de autenticação

Neste trecho da aula, focamos na criação da parte de autenticação da aplicação. Criamos uma pasta chamada "auth" para conter as páginas relacionadas à autenticação, com um layout específico centralizado. Desenvolvemos a página de sign-in com formulário, inputs para email e senha, e um botão para submeter o formulário. Utilizamos classes para estilização e importamos um ícone do GitHub. Demonstramos como obter e importar ícones SVG. Ajustamos a cor do ícone conforme o tema da aplicação.

### Cadastro e recuperação

O resumo da aula aborda a criação de páginas de cadastro e recuperação de senha em uma aplicação, com destaque para a página de cadastro (signup) que inclui campos como nome de usuário e confirmação de senha. Além disso, são feitas modificações nos botões e links para melhorar a experiência do usuário. Por fim, é mencionada a criação da página de recuperação de senha (forgot password) com um campo de e-mail e a navegação entre as páginas de forma fluída.

## Utilizando Server Actions

Neste projeto, exploramos o uso de Server Actions no React, integrados a frameworks como Next.js e Astro. Server Actions permitem executar ações do lado do servidor em resposta a interações do usuário, sem enviar todo o código JavaScript para o cliente. Cada Server Action se torna uma rota HTTP, permitindo operações sensíveis, como acesso a banco de dados. No entanto, é importante manter a reatividade do React e separar back-end e front-end para facilitar manutenção e testes. Server Actions não substituem conceitos tradicionais do React.

### Setup do cliente HTTP (ky)

Neste trecho da aula, foi abordado o processo de envio de dados de um formulário para uma API utilizando a fetch API nativa do JavaScript. Foi discutido o uso do Axios em comparação com a fetch API, destacando as vantagens e desvantagens de cada uma. Foi apresentado o projeto KY, que permite utilizar funcionalidades do Axios com a fetch API. Também foi demonstrado como criar uma instância da API, fazer uma requisição POST e tratar os dados de resposta. Ao final, foi mostrado como organizar as requisições HTTP em arquivos separados para manter a estrutura do projeto mais organizada.

### Usando o hook useActionState

Nesta aula, foi apresentado o hook do React chamado `useActionState`, que permite retornar informações de uma Action para exibição na página. Foi explicado como monitorar a execução de uma Action em tempo real, mostrando o resultado e possíveis mensagens de erro. Foi destacada a importância de usar um client-component para lidar com ações assíncronas. Foi demonstrado o uso do hook `useActionState` para atualizar o estado da interface com base no resultado de uma form action.

### Estados de erro do formulário

Nesta aula, foi abordada a padronização e implementação de mensagens de erro e validação na parte de autenticação. Foi utilizado o Zod para validação dos dados, criando um esquema de validação para email e senha. As mensagens de erro foram tratadas manualmente, exibindo-as na interface do usuário. Também foi tratado o retorno de erros da API, exibindo mensagens personalizadas de acordo com o tipo de erro. Por fim, foi implementado um alerta para exibir mensagens de erro ao usuário.

### Evitando reset do formulário

O React 19 introduziu o reset automático de formulários ao enviar, o que pode causar perda de dados. Uma solução é controlar o estado do formulário diretamente no componente, evitando o uso de useActionState. O uso de useTransition pode substituir a manipulação manual de isLoading. A função requestFormReset do React DOM pode ser usada para resetar manualmente um formulário. A transição para essas novas práticas pode gerar dúvidas, mas o código resultante é mais claro e evita o reset automático.

### Criando hook useFormState

Neste trecho, discutimos a criação de um hook personalizado para formulários no React, chamado de `useFormState`. Exploramos a importância de evitar conflitos com hooks existentes, como `useFormState` do React. Detalhamos a estrutura do novo hook, que recebe uma ação e um estado inicial, e destacamos a necessidade de manter a consistência entre o estado inicial e o retorno da promise. Demonstramos a implementação do hook, a importância de manter a ordem dos parâmetros e a utilização do `as const` para garantir a tipagem correta do retorno. Ao final, testamos o novo hook com sucesso.

## Realizando login do usuário

Neste trecho da aula, foi abordado o processo de autenticação em uma aplicação utilizando cookies no Next.js. Foi explicado como salvar um token no cookie, a importância de redirecionar o usuário após o login e como verificar se o usuário já está autenticado para evitar acesso a determinadas páginas. Também foi mencionado o uso de funções como `redirect` e `useRouter` para redirecionamento de páginas. O instrutor demonstrou a resolução de problemas em tempo real, mostrando a lógica por trás das ações realizadas.

## Autenticação via GitHub

Nesta aula, abordamos a implementação do login com o GitHub, tanto no cadastro quanto no login. Foi criada uma função `signInWithGitHub` para lidar com a autenticação, utilizando as credenciais do GitHub do arquivo `.env`. Foi explicado o processo de redirecionamento para a autenticação no GitHub e a troca do código por um token de acesso. Também foi demonstrado como lidar com a resposta do GitHub no back-end e salvar o token nos cookies para redirecionar o usuário de volta à aplicação.
