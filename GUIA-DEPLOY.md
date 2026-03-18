# 🚀 Guia de Deploy — Sistema de Usuários

## Estrutura dos projetos

```
sistemas-de-usuarios-backend/
├── middlewares/
│   └── auth.js
├── prisma/
│   └── schema.prisma   ← campo age adicionado
├── routes/
│   ├── public.js       ← /cadastro e /login
│   ├── private.js      ← /listar-usuarios (JWT)
│   └── users.js        ← /usuarios GET, POST, DELETE (novo)
├── server.js
└── package.json        ← cors adicionado + script "start"

sistema-de-usuarios-frontend/
├── src/
│   ├── pages/Home/
│   │   ├── index.jsx
│   │   └── style.css
│   ├── services/
│   │   └── api.js      ← usa VITE_API_URL
│   └── main.jsx
├── vite.config.js
└── .env.example
```

---

## PASSO 1 — Deploy do Backend no Render

1. Acesse https://render.com e faça login com GitHub
2. Clique em **New > Web Service**
3. Conecte o repositório `sistemas-de-usuarios-backend`
4. Configure:
   - **Name**: sistemas-de-usuarios-backend
   - **Runtime**: Node
   - **Build Command**: `npm install && npx prisma generate`
   - **Start Command**: `npm start`
5. Em **Environment Variables**, adicione:
   - `DATABASE_URL` = sua string do MongoDB (mongodb+srv://Matheus:SUA_SENHA@users.bqd4sbg.mongodb.net/mydb?appName=Users)
   - `JWT_SECRET` = qualquer texto secreto (ex: minha_chave_super_secreta_123)
6. Clique em **Create Web Service**
7. Aguarde o deploy — copie a URL gerada (ex: https://sistemas-de-usuarios-backend.onrender.com)

---

## PASSO 2 — Deploy do Frontend na Vercel

1. Acesse https://vercel.com e faça login com GitHub
2. Clique em **Add New > Project**
3. Importe o repositório `sistema-de-usuarios-frontend`
4. Em **Environment Variables**, adicione:
   - `VITE_API_URL` = URL do backend que você copiou no passo anterior
5. Clique em **Deploy**
6. Pronto! Sua URL do frontend será gerada automaticamente ✅

---

## ⚠️ Atenção importante

No `public.js` do backend há uma string de conexão MongoDB com senha no código:
```
//mongodb+srv://Matheus:pC5TgBo6Fa26o7QN@users.bqd4sbg.mongodb.net/
```
**Nunca suba senhas no código!** Use sempre variáveis de ambiente (DATABASE_URL no Render).
Considere trocar a senha do MongoDB em https://cloud.mongodb.com por segurança.

---

## Testando localmente

### Backend:
```bash
cd sistemas-de-usuarios-backend
npm install
npx prisma generate
# Crie um arquivo .env com:
# DATABASE_URL=mongodb+srv://Matheus:SENHA@users.bqd4sbg.mongodb.net/mydb?appName=Users
# JWT_SECRET=qualquer_segredo
npm start
```

### Frontend:
```bash
cd sistema-de-usuarios-frontend
npm install
# Crie um arquivo .env com:
# VITE_API_URL=http://localhost:3000
npm run dev
```
