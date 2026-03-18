import express from 'express'
import { PrismaClient } from '@prisma/client'

const router = express.Router()
const prisma = new PrismaClient()

// Listar todos os usuários
router.get('/usuarios', async (req, res) => {
  try {
    const users = await prisma.user.findMany({ omit: { password: true } })
    res.status(200).json(users)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Erro ao listar usuários' })
  }
})

// Criar usuário
router.post('/usuarios', async (req, res) => {
  try {
    const { name, age, email } = req.body
    if (!name || !age || !email) {
      return res.status(400).json({ message: 'Preencha todos os campos' })
    }
    const user = await prisma.user.create({
      data: { name, age: parseInt(age), email }
    })
    res.status(201).json(user)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Erro ao criar usuário' })
  }
})

// Deletar usuário
router.delete('/usuarios/:id', async (req, res) => {
  try {
    const { id } = req.params
    await prisma.user.delete({ where: { id } })
    res.status(200).json({ message: 'Usuário deletado com sucesso' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Erro ao deletar usuário' })
  }
})

export default router
