<template>
  <div class="add-todo">
    <input
      v-model="inputText"
      type="text"
      class="todo-input"
      placeholder="添加新的待办事项..."
      @keyup.enter="handleAdd"
    />
    <button class="add-btn" @click="handleAdd">添加</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['add-todo'])

const inputText = ref('')

const handleAdd = () => {
  if (inputText.value.trim()) {
    emit('add-todo', inputText.value)
    inputText.value = ''
  }
}
</script>

<style scoped>
.add-todo {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.todo-input {
  flex: 1;
  padding: 12px 16px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  outline: none;
  transition: border-color 0.3s;
}

.todo-input:focus {
  border-color: #667eea;
}

.add-btn {
  padding: 12px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.add-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

@media (max-width: 480px) {
  .add-todo {
    flex-direction: column;
  }
}
</style>
