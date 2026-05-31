<template>
  <div class="filter-tabs">
    <button
      class="filter-btn"
      :class="{ active: currentFilter === 'all' }"
      @click="emit('set-filter', 'all')"
    >
      全部
    </button>
    <button
      class="filter-btn"
      :class="{ active: currentFilter === 'active' }"
      @click="emit('set-filter', 'active')"
    >
      未完成
    </button>
    <button
      class="filter-btn"
      :class="{ active: currentFilter === 'completed' }"
      @click="emit('set-filter', 'completed')"
    >
      已完成
    </button>
  </div>
</template>

<script setup>
defineProps({
  currentFilter: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['set-filter'])
</script>

<style scoped>
.filter-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #eee;
}

.filter-btn {
  padding: 8px 16px;
  background: #f5f5f5;
  color: #666;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.filter-btn:hover {
  background: #e8e8e8;
}

.filter-btn.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}
</style>
