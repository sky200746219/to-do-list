<template>
  <div v-if="!isLoggedIn" class="login-wrapper">
    <LoginPage @login-success="handleLoginSuccess" />
  </div>

  <div v-else class="todo-wrapper">
    <div class="user-bar">
      <span class="user-info">欢迎，{{ currentUser.username }}</span>
      <button class="logout-btn" @click="handleLogout">退出登录</button>
    </div>
    <div class="todo-container">
      <TodoHeader />
      <TodoInput @add-todo="addTodo" />
      <TodoFilter
        :current-filter="currentFilter"
        @set-filter="setFilter"
      />
      <TodoList
        :todos="filteredTodos"
        @delete-todo="deleteTodo"
        @toggle-todo="toggleTodo"
      />
      <TodoFooter
        :remaining-count="remainingCount"
        @clear-completed="clearCompleted"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import TodoHeader from './components/TodoHeader.vue'
import TodoInput from './components/TodoInput.vue'
import TodoFilter from './components/TodoFilter.vue'
import TodoList from './components/TodoList.vue'
import TodoFooter from './components/TodoFooter.vue'
import LoginPage from './components/LoginPage.vue'

const API_BASE = 'http://localhost:3000/api'

const isLoggedIn = ref(false)
const currentUser = ref(null)

const todos = ref([])
const currentFilter = ref('all')

const filteredTodos = computed(() => {
  if (currentFilter.value === 'active') {
    return todos.value.filter(todo => !todo.completed)
  } else if (currentFilter.value === 'completed') {
    return todos.value.filter(todo => todo.completed)
  }
  return todos.value
})

const remainingCount = computed(() => {
  return todos.value.filter(todo => !todo.completed).length
})

const fetchTodos = async () => {
  try {
    const response = await fetch(`${API_BASE}/todos`)
    const data = await response.json()
    todos.value = data
  } catch (error) {
    console.error('Failed to fetch todos:', error)
  }
}

const addTodo = async (text) => {
  if (!text.trim()) return
  try {
    const response = await fetch(`${API_BASE}/todos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    })
    const newTodo = await response.json()
    todos.value.unshift(newTodo)
  } catch (error) {
    console.error('Failed to add todo:', error)
  }
}

const deleteTodo = async (id) => {
  try {
    await fetch(`${API_BASE}/todos/${id}`, { method: 'DELETE' })
    todos.value = todos.value.filter(todo => todo.id !== id)
  } catch (error) {
    console.error('Failed to delete todo:', error)
  }
}

const toggleTodo = async (id) => {
  try {
    const response = await fetch(`${API_BASE}/todos/${id}/toggle`, {
      method: 'PUT'
    })
    const updatedTodo = await response.json()
    const index = todos.value.findIndex(todo => todo.id === id)
    if (index !== -1) {
      todos.value[index] = updatedTodo
    }
  } catch (error) {
    console.error('Failed to toggle todo:', error)
  }
}

const clearCompleted = async () => {
  try {
    await fetch(`${API_BASE}/todos/clear-completed`, { method: 'DELETE' })
    todos.value = todos.value.filter(todo => !todo.completed)
  } catch (error) {
    console.error('Failed to clear completed todos:', error)
  }
}

const setFilter = (filter) => {
  currentFilter.value = filter
}

const handleLoginSuccess = (user) => {
  currentUser.value = user
  isLoggedIn.value = true
  fetchTodos()
}

const handleLogout = () => {
  localStorage.removeItem('user')
  isLoggedIn.value = false
  currentUser.value = null
  todos.value = []
}

onMounted(() => {
  const storedUser = localStorage.getItem('user')
  if (storedUser) {
    try {
      currentUser.value = JSON.parse(storedUser)
      isLoggedIn.value = true
      fetchTodos()
    } catch (e) {
      localStorage.removeItem('user')
    }
  }
})
</script>

<style scoped>
.login-wrapper {
  min-height: 100vh;
}

.todo-wrapper {
  min-height: 100vh;
  padding: 20px;
}

.user-bar {
  max-width: 500px;
  margin: 0 auto 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.user-info {
  color: #333;
  font-size: 14px;
  font-weight: 500;
}

.logout-btn {
  padding: 8px 16px;
  background: #f5f5f5;
  color: #666;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.logout-btn:hover {
  background: #e8e8e8;
  border-color: #ccc;
}

@media (max-width: 480px) {
  .todo-wrapper {
    padding: 10px;
  }

  .user-bar {
    padding: 10px 15px;
  }

  .user-info {
    font-size: 12px;
  }

  .logout-btn {
    padding: 6px 12px;
    font-size: 12px;
  }
}
</style>
