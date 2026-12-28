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
