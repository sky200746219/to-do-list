<template>
  <ul class="todo-list">
    <TodoItem
      v-for="todo in todos"
      :key="todo.id"
      :todo="todo"
      @delete="emit('delete-todo', todo.id)"
      @toggle="emit('toggle-todo', todo.id)"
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

const emit = defineEmits(['delete-todo', 'toggle-todo'])
</script>

<style scoped>
.todo-list {
  list-style: none;
  margin-bottom: 20px;
}
</style>
