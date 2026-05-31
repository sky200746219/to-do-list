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
import { reactive, computed, ref } from 'vue'
import TodoHeader from './components/TodoHeader.vue'
import TodoInput from './components/TodoInput.vue'
import TodoFilter from './components/TodoFilter.vue'
import TodoList from './components/TodoList.vue'
import TodoFooter from './components/TodoFooter.vue'

const todos = reactive([
  { id: 1, text: '完成项目文档', completed: true },
  { id: 2, text: '编写代码注释', completed: false },
  { id: 3, text: '测试应用功能', completed: false },
  { id: 4, text: '优化页面样式', completed: false }
])

const currentFilter = ref('all')

const filteredTodos = computed(() => {
  if (currentFilter.value === 'active') {
    return todos.filter(todo => !todo.completed)
  } else if (currentFilter.value === 'completed') {
    return todos.filter(todo => todo.completed)
  }
  return todos
})

const remainingCount = computed(() => {
  return todos.filter(todo => !todo.completed).length
})

const addTodo = (text) => {
  if (!text.trim()) return
  const newTodo = {
    id: Date.now(),
    text: text.trim(),
    completed: false
  }
  todos.push(newTodo)
}

const deleteTodo = (id) => {
  const index = todos.findIndex(todo => todo.id === id)
  if (index !== -1) {
    todos.splice(index, 1)
  }
}

const toggleTodo = (id) => {
  const todo = todos.find(t => t.id === id)
  if (todo) {
    todo.completed = !todo.completed
  }
}

const clearCompleted = () => {
  const completedTodos = todos.filter(todo => todo.completed)
  completedTodos.forEach(todo => {
    const index = todos.findIndex(t => t.id === todo.id)
    if (index !== -1) {
      todos.splice(index, 1)
    }
  })
}

const setFilter = (filter) => {
  currentFilter.value = filter
}
</script>
