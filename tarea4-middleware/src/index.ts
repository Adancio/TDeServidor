import express from 'express'
import { allowRoles } from './middlewares/allowRoles'

const app = express()
const PORT = 3000

// Ruta pública — sin middleware
app.get('/', (req, res) => {
  res.json({ message: 'Public route' })
})

// admin
app.get('/admin', allowRoles(['admin']), (req, res) => {
  res.json({ message: 'Welcome admin' })
})

// reports
app.get('/reports', allowRoles(['admin', 'manager']), (req, res) => {
  res.json({ message: 'Reports area' })
})

// inventory
app.get('/inventory', allowRoles(['employee', 'manager']), (req, res) => {
  res.json({ message: 'Inventory area' })
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
