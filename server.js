const express = require('express')
const mysql = require('mysql2/promise')
const cors = require('cors')
const dbConfig = require('./database/db.config.js')

const app = express()
const PORT = 3000

app.use(cors())
app.use(express.json())

let pool

async function initDB() {
  pool = mysql.createPool(dbConfig)
  return pool
}

app.get('/api/todos', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM todos ORDER BY created_at DESC')
    res.json(rows)
  } catch (error) {
    console.error('Error fetching todos:', error)
    res.status(500).json({ error: 'Failed to fetch todos' })
  }
})

app.post('/api/todos', async (req, res) => {
  try {
    const { text } = req.body
    if (!text || !text.trim()) {
      return res.status(400).json({ error: 'Text is required' })
    }
    const [result] = await pool.query(
      'INSERT INTO todos (text, completed) VALUES (?, ?)',
      [text.trim(), false]
    )
    const [rows] = await pool.query('SELECT * FROM todos WHERE id = ?', [result.insertId])
    res.status(201).json(rows[0])
  } catch (error) {
    console.error('Error creating todo:', error)
    res.status(500).json({ error: 'Failed to create todo' })
  }
})

app.put('/api/todos/:id/toggle', async (req, res) => {
  try {
    const { id } = req.params
    const [todos] = await pool.query('SELECT * FROM todos WHERE id = ?', [id])
    if (todos.length === 0) {
      return res.status(404).json({ error: 'Todo not found' })
    }
    const newCompleted = !todos[0].completed
    await pool.query('UPDATE todos SET completed = ? WHERE id = ?', [newCompleted, id])
    const [rows] = await pool.query('SELECT * FROM todos WHERE id = ?', [id])
    res.json(rows[0])
  } catch (error) {
    console.error('Error toggling todo:', error)
    res.status(500).json({ error: 'Failed to toggle todo' })
  }
})

app.delete('/api/todos/:id', async (req, res) => {
  try {
    const { id } = req.params
    const [result] = await pool.query('DELETE FROM todos WHERE id = ?', [id])
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Todo not found' })
    }
    res.json({ message: 'Todo deleted successfully' })
  } catch (error) {
    console.error('Error deleting todo:', error)
    res.status(500).json({ error: 'Failed to delete todo' })
  }
})

app.delete('/api/todos/clear-completed', async (req, res) => {
  try {
    await pool.query('DELETE FROM todos WHERE completed = ?', [true])
    res.json({ message: 'Completed todos cleared successfully' })
  } catch (error) {
    console.error('Error clearing completed todos:', error)
    res.status(500).json({ error: 'Failed to clear completed todos' })
  }
})

initDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`)
    })
  })
  .catch(err => {
    console.error('Failed to initialize database:', err)
    process.exit(1)
  })
