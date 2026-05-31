<template>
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
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import TodoHeader from './components/TodoHeader.vue'
import TodoInput from './components/TodoInput.vue'
import TodoFilter from './components/TodoFilter.vue'
import TodoList from './components/TodoList.vue'
import TodoFooter from './components/TodoFooter.vue'

const API_BASE = 'http://localhost:3000/api'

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

onMounted(() => {
  fetchTodos()
})
</script>
