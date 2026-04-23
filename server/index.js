import express from 'express'
import cors from 'cors'
import routes from './routes.js'
import { saveDB } from './database.js'

const app = express()
const PORT = process.env.PORT || 3000

// Middlewares
app.use(express.json())
app.use(cors())

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

// Debug
app.get('/debug/db', (req, res) => {
  import('./database.js').then(({ default: db }) => {
    const all = db.diagnostics.getAll()
    res.json({ total: all.length, data: all })
  })
})

// Rotas da API
app.use('/api', routes)

// Error handling
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ error: err.message })
})

const server = app.listen(PORT, () => {
  console.log(`
🚀 Servidor local iniciado!
📍 URL: http://localhost:${PORT}
💾 Banco de dados: SQLite (sql.js)
📦 Arquivo: /server/psy.db
  `)
})

// Salva o banco ao sair
process.on('SIGINT', () => {
  saveDB()
  server.close(() => {
    console.log('✅ Banco de dados salvo e servidor encerrado')
    process.exit(0)
  })
})
