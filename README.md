Chefia – App de Receitas

Chefia é uma aplicação web de receitas feita com React e Tailwind CSS, consumindo a API pública TheMealDB. 
O app permite buscar receitas, ver detalhes, ingredientes e modo de preparo de forma simples e responsiva.

Funcionalidades:

Buscar receitas por nome ou ingrediente.

Listar receitas em cards responsivos.

Visualizar detalhes de cada receita:

Imagem

Ingredientes

Modo de preparo

Tratamento de loading e nenhum resultado encontrado.

Interface moderna, responsiva e componentizada com Tailwind CSS.

Tecnologias Utilizadas:

React – biblioteca de interface.

Tailwind CSS – estilização rápida e responsiva.

JavaScript (ES6+) – lógica e gerenciamento de estado.

TheMealDB API – API pública de receitas.

React Router – navegação entre lista e detalhes.

Estrutura do Projeto: 
chefia/
│
├─ src/
│   ├─ components/   # Header, SearchBar, RecipeCard
│   ├─ pages/        # Home.jsx, RecipeDetails.jsx
│   ├─ services/     # mealApi.js, translateAI.js
│   ├─ App.jsx
│   └─ index.jsx
│
├─ public/
├─ package.json
└─ tailwind.config.js

Como Rodar Localmente:

Clone o repositório:

git clone https://github.com/MillyLeals/chefia.git
cd chefia

Instale as dependências:

npm install

Rode o projeto:

npm run dev

Abra no navegador:

http://localhost:5173

Layout e UX

Interface clean e moderna, otimizada para desktop e mobile.

Feedback visual durante loading e quando nenhum resultado é encontrado.

Cards de receitas e detalhes componentizados e estilizados com Tailwind CSS.

Aprendizados

Consumo de API pública e tratamento de erros.

Gerenciamento de estado com React (useState e useEffect).

Componentização para código limpo e reutilizável.

UI/UX responsiva com Tailwind CSS.

Link da API

TheMealDB
 – API gratuita de receitas.

Badges de Tecnologias

![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)