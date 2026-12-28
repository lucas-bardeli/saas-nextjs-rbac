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
