import express from 'express'
import cors from 'cors'
import publicRoutes from './routes/public.js'
import privateRoutes from './routes/private.js'
import userRoutes from './routes/users.js'
import auth from './middlewares/auth.js'

const app = express()

app.use(cors())
app.use(express.json())

// Rotas públicas (login/cadastro de auth)
app.use(publicRoutes)

// Rotas de usuários (CRUD — usadas pelo frontend)
app.use(userRoutes)

// Rotas privadas (protegidas por JWT)
app.use(auth, privateRoutes)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Servidor Rodando na porta ${PORT} 🔥`))
