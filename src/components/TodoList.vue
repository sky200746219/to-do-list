<template>
  <ul class="todo-list">
    <TodoItem
      v-for="(todo, index) in todos"
      :key="index"
      :text="todo.text"
      :is-completed="todo.completed"
    />
  </ul>
</template>

<script setup>
import TodoItem from './TodoItem.vue'

defineProps({
  todos: {
    type: Array,
    required: true
  }
})
</script>

<style scoped>
.todo-list {
  list-style: none;
  margin-bottom: 20px;
}
</style>
