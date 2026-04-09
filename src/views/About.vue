<template>
  <div class="about-page">
    <div class="container">
      <h1>关于我们</h1>
      <div class="content">
        <p>欢迎使用 Vue3 Admin 管理系统！</p>
        <p>这是一个基于 Vue 3 + Vite + Element Plus 构建的现代化后台管理系统。</p>
        <div class="features">
          <h3>主要特性</h3>
          <ul>
            <li>Vue 3 组合式 API</li>
            <li>Vite 快速构建工具</li>
            <li>Element Plus 组件库</li>
            <li>Vuex 状态管理</li>
            <li>Vue Router 路由管理</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// 关于页面组件
</script>

<style scoped>
.about-page {
  padding: 40px 20px;
  min-height: calc(100vh - 120px);
}

.container {
  max-width: 800px;
  margin: 0 auto;
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
}

.content {
  background: #fff;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.content p {
  color: #666;
  line-height: 1.8;
  margin-bottom: 15px;
}

.features {
  margin-top: 30px;
}

.features h3 {
  color: #333;
  margin-bottom: 15px;
}

.features ul {
  list-style: none;
  padding: 0;
}

.features li {
  padding: 10px 0;
  color: #666;
  border-bottom: 1px solid #eee;
}

.features li:before {
  content: "✓ ";
  color: #67c23a;
  font-weight: bold;
  margin-right: 8px;
}
</style>