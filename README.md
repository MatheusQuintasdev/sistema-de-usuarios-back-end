# 🔐 Sistema de Autenticação de Usuários — REST API

API REST de autenticação de usuários desenvolvida com Node.js, Express, Prisma ORM e MongoDB. O sistema permite cadastro, login com geração de token JWT e acesso a rotas protegidas.

---

## 🚀 Tecnologias

- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [Prisma ORM](https://www.prisma.io/)
- [MongoDB Atlas](https://www.mongodb.com/atlas)
- [JSON Web Token (JWT)](https://jwt.io/)
- [Bcrypt](https://www.npmjs.com/package/bcrypt)

---

## 📋 Funcionalidades

- ✅ Cadastro de usuários com senha criptografada (bcrypt)
- ✅ Login com geração de token JWT
- ✅ Rotas públicas (cadastro e login)
- ✅ Rotas privadas protegidas por autenticação JWT
- ✅ CRUD de usuários

---

## 🔧 Como rodar localmente

### Pré-requisitos

- Node.js instalado
- Conta no [MongoDB Atlas](https://www.mongodb.com/atlas)

### Instalação

```bash
# Clone o repositório
git clone https://github.com/MatheusQuintasdev/sistema-de-usuarios-back-end.git

# Entre na pasta
cd sistema-de-usuarios-back-end

# Instale as dependências
npm install
```

### Configuração

Crie um arquivo `.env` na raiz do projeto com base no `.env.example`:

```env
DATABASE_URL="mongodb+srv://usuario:senha@cluster.mongodb.net/nome-do-banco?appName=NomeApp"
JWT_SECRET="sua-chave-secreta"
```

### Rodando o projeto

```bash
# Gere o Prisma Client
npx prisma generate

# Inicie o servidor
npm run dev
```

O servidor estará disponível em `http://localhost:3000`

---

## 📌 Endpoints

### Rotas Públicas

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/cadastro` | Cadastra um novo usuário |
| POST | `/login` | Autentica o usuário e retorna um token JWT |

### Exemplo de requisição — Cadastro

```json
POST /cadastro
{
  "name": "Matheus",
  "email": "matheus@email.com",
  "password": "senha123"
}
```

### Exemplo de requisição — Login

```json
POST /login
{
  "email": "matheus@email.com",
  "password": "senha123"
}
```

### Rotas Privadas (requer token JWT no header)

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/listar-usuarios` | Lista todos os usuários cadastrados |

Para acessar rotas privadas, envie o token no header:

```
Authorization: Bearer seu-token-jwt
```

---

## 📁 Estrutura do Projeto

```
├── middlewares/
│   └── auth.js          # Middleware de autenticação JWT
├── routes/
│   ├── public.js        # Rotas públicas (cadastro e login)
│   ├── private.js       # Rotas privadas
│   └── users.js         # Rotas de usuários (CRUD)
├── .env.example         # Exemplo de variáveis de ambiente
├── schema.prisma        # Schema do banco de dados
└── server.js            # Entrada da aplicação
```

---

## 👨‍💻 Autor

Feito por **Matheus Quintas** — estudante de ADS na FIAP, focado em desenvolvimento backend.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Matheus%20Quintas-blue?style=flat&logo=linkedin)](https://www.linkedin.com/in/matheus-quintass)
[![GitHub](https://img.shields.io/badge/GitHub-MatheusQuintasdev-black?style=flat&logo=github)](https://github.com/MatheusQuintasdev)
