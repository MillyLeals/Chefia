# Chefia 🍳👩‍🍳  
**Aplicação Web de Receitas**

Chefia é uma **aplicação web de receitas** desenvolvida com **React** e **Tailwind CSS**, que consome a API pública **TheMealDB**.  
O app permite buscar receitas, visualizar detalhes completos e navegar por uma interface **moderna, responsiva e intuitiva**.

---

## 🧠 Contexto do Projeto

Encontrar receitas de forma rápida e organizada nem sempre é simples, especialmente quando a interface não é clara ou responsiva.

O **Chefia** foi desenvolvido para oferecer uma **experiência simples e agradável**, focando em **usabilidade**, **componentização** e **consumo eficiente de APIs**.

---

## 💡 Solução Proposta

A aplicação permite que o usuário:

- Busque receitas por **nome** ou **ingrediente**
- Visualize receitas em **cards responsivos**
- Acesse **detalhes completos** de cada receita
- Navegue entre páginas de forma fluida

Tudo isso com uma interface moderna construída com **Tailwind CSS**.

---

## 🚀 Funcionalidades

- 🔍 Busca de receitas por nome ou ingrediente
- 🧾 Listagem de receitas em cards responsivos
- 📖 Visualização de detalhes da receita:
  - Imagem
  - Ingredientes
  - Modo de preparo
- ⏳ Tratamento de loading
- 🚫 Feedback visual quando nenhum resultado é encontrado
- 📱 Layout responsivo (desktop e mobile)

---

## 🛠️ Tecnologias Utilizadas

### Front-end
- **React**
- **JavaScript (ES6+)**
- **Tailwind CSS**

### Integrações
- **TheMealDB API** – API pública de receitas
- **React Router** – navegação entre páginas

---

## 📂 Estrutura do Projeto

chefia/
├── src/
│ ├── components/ # Header, SearchBar, RecipeCard
│ ├── pages/ # Home.jsx, RecipeDetails.jsx
│ ├── services/ # mealApi.js
│ ├── App.jsx
│ └── index.jsx
├── public/
├── package.json
└── tailwind.config.js


---

## ▶️ Como Rodar o Projeto Localmente

### 1️⃣ Clonar o repositório
```bash
git clone https://github.com/MillyLeals/chefia.git
cd chefia
2️⃣ Instalar as dependências
npm install
3️⃣ Executar o projeto
npm run dev
4️⃣ Acessar no navegador
http://localhost:5173
🎨 Layout e UX
Interface clean e moderna

Totalmente responsiva

Feedback visual durante carregamento

Mensagem clara quando não há resultados

Componentes reutilizáveis e bem organizados

📚 Aprendizados
Consumo de API pública com tratamento de erros

Gerenciamento de estado com React Hooks (useState, useEffect)

Navegação entre páginas com React Router

Componentização para código limpo e escalável

Criação de UI responsiva com Tailwind CSS


👩‍💻 Desenvolvido por
Andreza Leal
Formada em Sistemas de Informação
Foco em Desenvolvimento de Software e Inteligência Artificial

Tecnologias:
React • JavaScript • Tailwind CSS • Consumo de APIs
