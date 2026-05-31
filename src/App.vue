<template>
  <div class="todo-container">
    <h1 class="title">待办事项</h1>
    
    <div class="add-todo">
      <input type="text" class="todo-input" placeholder="添加新的待办事项..." />
      <button class="add-btn">添加</button>
    </div>
    
    <div class="filter-tabs">
      <button class="filter-btn active">全部</button>
      <button class="filter-btn">未完成</button>
      <button class="filter-btn">已完成</button>
    </div>
    
    <ul class="todo-list">
      <li class="todo-item completed">
        <input type="checkbox" class="todo-checkbox" checked />
        <span class="todo-text">完成项目文档</span>
        <button class="delete-btn">×</button>
      </li>
      <li class="todo-item">
        <input type="checkbox" class="todo-checkbox" />
        <span class="todo-text">编写代码注释</span>
        <button class="delete-btn">×</button>
      </li>
      <li class="todo-item">
        <input type="checkbox" class="todo-checkbox" />
        <span class="todo-text">测试应用功能</span>
        <button class="delete-btn">×</button>
      </li>
      <li class="todo-item">
        <input type="checkbox" class="todo-checkbox" />
        <span class="todo-text">优化页面样式</span>
        <button class="delete-btn">×</button>
      </li>
    </ul>
    
    <div class="todo-footer">
      <span class="todo-count">剩余 3 项未完成</span>
      <button class="clear-btn">清除已完成</button>
    </div>
  </div>
</template>
