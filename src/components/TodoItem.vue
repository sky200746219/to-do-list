<template>
  <li class="todo-item" :class="{ completed: todo.completed }">
    <input
      type="checkbox"
      class="todo-checkbox"
      :checked="todo.completed"
      @change="emit('toggle')"
    />
    <span class="todo-text">{{ todo.text }}</span>
    <button class="delete-btn" @click="emit('delete')">×</button>
  </li>
</template>

<script setup>
defineProps({
  todo: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['delete', 'toggle'])
</script>

<style scoped>
.todo-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  background: #f9f9f9;
  border-radius: 8px;
  margin-bottom: 10px;
  transition: all 0.3s;
}

.todo-item:hover {
  background: #f0f0f0;
}

.todo-item.completed {
  opacity: 0.6;
}

.todo-item.completed .todo-text {
  text-decoration: line-through;
  color: #999;
}

.todo-checkbox {
  width: 20px;
  height: 20px;
  cursor: pointer;
  accent-color: #667eea;
}

.todo-text {
  flex: 1;
  color: #333;
  font-size: 16px;
}

.delete-btn {
  width: 28px;
  height: 28px;
  background: none;
  border: none;
  color: #ff6b6b;
  font-size: 22px;
  cursor: pointer;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.3s;
}

.delete-btn:hover {
  background: rgba(255, 107, 107, 0.1);
}
</style>
