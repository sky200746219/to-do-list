import express from 'express'
import mysql from 'mysql2/promise'
import cors from 'cors'

const app = express()
const PORT = 3000

app.use(cors())
app.use(express.json())

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '200746219QQA',
  database: 'todo_db',
  port: 3306,
  charset: 'utf8mb4'
})

app.get('/api/todos', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT id, text, completed, created_at, updated_at FROM todos ORDER BY created_at DESC')
    const todos = rows.map(row => ({
      ...row,
      completed: Boolean(row.completed)
    }))
    res.json(todos)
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
    const [rows] = await pool.query('SELECT id, text, completed, created_at, updated_at FROM todos WHERE id = ?', [result.insertId])
    const newTodo = {
      ...rows[0],
      completed: Boolean(rows[0].completed)
    }
    res.status(201).json(newTodo)
  } catch (error) {
    console.error('Error creating todo:', error)
    res.status(500).json({ error: 'Failed to create todo' })
  }
})

app.put('/api/todos/:id/toggle', async (req, res) => {
  try {
    const { id } = req.params
    const [todos] = await pool.query('SELECT id, text, completed, created_at, updated_at FROM todos WHERE id = ?', [id])
    if (todos.length === 0) {
      return res.status(404).json({ error: 'Todo not found' })
    }
    const newCompleted = !todos[0].completed
    await pool.query('UPDATE todos SET completed = ? WHERE id = ?', [newCompleted, id])
    const [rows] = await pool.query('SELECT id, text, completed, created_at, updated_at FROM todos WHERE id = ?', [id])
    const updatedTodo = {
      ...rows[0],
      completed: Boolean(rows[0].completed)
    }
    res.json(updatedTodo)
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

app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body

    if (!username || !password) {
      return res.status(400).json({ error: '用户名和密码不能为空' })
    }

    const [rows] = await pool.query(
      'SELECT id, username, password FROM password WHERE username = ?',
      [username]
    )

    if (rows.length === 0) {
      return res.status(401).json({ error: '用户名或密码错误' })
    }

    const user = rows[0]

    if (password !== user.password) {
      return res.status(401).json({ error: '用户名或密码错误' })
    }

    res.json({
      success: true,
      message: '登录成功',
      user: {
        id: user.id,
        username: user.username
      }
    })
  } catch (error) {
    console.error('Error during login:', error)
    res.status(500).json({ error: '登录失败，请稍后重试' })
  }
})

async function testConnection() {
  try {
    const connection = await pool.getConnection()
    console.log('✅ MySQL connection successful')
    connection.release()
  } catch (error) {
    console.error('❌ MySQL connection failed:', error)
    process.exit(1)
  }
}

testConnection().then(() => {
  app.listen(PORT, () => {
    console.log(`✅ Server is running on http://localhost:${PORT}`)
  })
}).catch(error => {
  console.error('❌ Server startup failed:', error)
  process.exit(1)
})
