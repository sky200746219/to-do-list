<template>
  <div class="todo-container">
    <TodoHeader />
    <TodoInput />
    <TodoFilter />
    <TodoList :todos="todos" />
    <TodoFooter :remaining-count="remainingCount" />
  </div>
</template>

<script setup>
import TodoHeader from './components/TodoHeader.vue'
import TodoInput from './components/TodoInput.vue'
import TodoFilter from './components/TodoFilter.vue'
import TodoList from './components/TodoList.vue'
import TodoFooter from './components/TodoFooter.vue'

const todos = [
  { text: '完成项目文档', completed: true },
  { text: '编写代码注释', completed: false },
  { text: '测试应用功能', completed: false },
  { text: '优化页面样式', completed: false }
]

const remainingCount = 3
</script>
