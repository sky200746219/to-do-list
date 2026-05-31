<template>
  <div class="todo-footer">
    <span class="todo-count">剩余 {{ remainingCount }} 项未完成</span>
    <button class="clear-btn" @click="emit('clear-completed')">清除已完成</button>
  </div>
</template>

<script setup>
defineProps({
  remainingCount: {
    type: Number,
    required: true
  }
})

const emit = defineEmits(['clear-completed'])
</script>

<style scoped>
.todo-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

.todo-count {
  color: #666;
  font-size: 14px;
}

.clear-btn {
  padding: 8px 16px;
  background: none;
  border: 1px solid #ddd;
  color: #666;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.clear-btn:hover {
  background: #f5f5f5;
  border-color: #ccc;
}
</style>
