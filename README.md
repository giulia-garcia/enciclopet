### 🐶 Enciclopet

Aplicação Full Stack desenvolvida com **React + Vite** no frontend e **Node.js + Express** no backend.  
Possui sistema de autenticação com **JWT** e CRUD completo de cães, incluindo integração com a **TheDogAPI** para consulta de raças, informações e imagens.

---

### 1. Como rodar o projeto?

#### 🔧 Backend
- entrar na pasta: *cd backend*
- instalar dependências: *npm install*
- renomear o arquivo `.env.example` para `.env`
- rodar o servidor: *npm run dev*
- Backend roda em: **http://localhost:3000**

#### 🌐 Frontend
- entrar na pasta: *cd frontend*
- instalar dependências: *npm install*
- rodar o projeto: *npm run dev*
- Frontend roda em: **http://localhost:5173**

---

### 2. Tecnologias Utilizadas

#### Backend
- **Node.js** — ambiente JavaScript no servidor  
- **Express** — criação de rotas e APIs REST  
- **bcryptjs** — hash seguro de senhas  
- **jsonwebtoken (JWT)** — autenticação baseada em tokens  
- **dotenv** — leitura do arquivo `.env`  
- **cors** — permite comunicação entre front e back  
- **nodemon** — reinicia o servidor automaticamente  
- **fs (File System)** — leitura e gravação dos arquivos JSON usados como “banco de dados”

#### Frontend
- **React** — construção da interface e componentes  
- **Vite** — ambiente rápido de desenvolvimento e build  
- **React Router DOM** — navegação e rotas protegidas  
- **axios** — requisições HTTP ao backend e à TheDogAPI  
- **CSS / Google Fonts** — estilização do layout  

---

### 3. Funcionalidades da Aplicação

- **Login**  
Autenticação de usuário utilizando **JWT**. O backend valida o e-mail/senha, gera um token assinado e o frontend armazena no `localStorage` para acessar rotas protegidas.

- **Cadastro de Usuário**  
Cadastro com validação de campos e **senha criptografada com bcrypt** antes de ser armazenada no arquivo `users.json`.

- **CRUD de Cães**  
- Criar novos cães com nome e raça  
- Raças consultadas em tempo real na **TheDogAPI**  
- Edição do nome do pet  
- Exclusão de registros

- **Consultas na TheDogAPI**  
O frontend busca informações da raça selecionada: temperamento, origem, expectativa de vida etc.  
API oficial: https://docs.thedogapi.com/

- **Dashboard**  
Lista todos os cães cadastrados.  
Os dados são armazenados no arquivo `pets.json`, que funciona como nosso "banco de dados" simples usando o `fs` do Node.

- **Rotas do React**  
- `/login`  
- `/register`  
- `/dashboard`  
- `/dashboard/create`  
- `/dashboard/edit/:id`  

Todas protegidas e organizadas com React Router.

---

### 📸 Screenshots

Aqui estão algumas telas da aplicação:

#### 🔐 Tela de Login
![Login](./screens/login.png)

#### 📝 Tela de Registro
![Registro](./screens/register.png)

#### 🐾 Dashboard com lista de cães
![Dashboard](./screens/dashboard.png)

#### ➕ Página de Criar Pet
![Criar Pet](./screens/create-pet.png)