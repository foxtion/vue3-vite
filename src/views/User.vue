<template>
  <div class="user-page">
    <div class="container">
      <h1>用户详情</h1>
      <div class="user-card">
        <div class="user-header">
          <img src="/vite.svg" alt="Avatar" class="avatar" />
          <div class="user-info">
            <h2>用户 #{{ userId }}</h2>
            <p class="role">普通用户</p>
          </div>
        </div>
        <div class="user-details">
          <div class="detail-item">
            <span class="label">用户ID:</span>
            <span class="value">{{ userId }}</span>
          </div>
          <div class="detail-item">
            <span class="label">注册时间:</span>
            <span class="value">2024-01-01</span>
          </div>
          <div class="detail-item">
            <span class="label">状态:</span>
            <span class="value status-active">活跃</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

// 获取路由参数中的用户ID
const userId = computed(() => route.params.id)
</script>

<style scoped>
.user-page {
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

.user-card {
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.user-header {
  display: flex;
  align-items: center;
  padding: 30px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
}

.avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: #fff;
  padding: 10px;
  margin-right: 20px;
}

.user-info h2 {
  margin: 0 0 5px 0;
  font-size: 24px;
}

.role {
  margin: 0;
  opacity: 0.9;
}

.user-details {
  padding: 30px;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  padding: 15px 0;
  border-bottom: 1px solid #eee;
}

.detail-item:last-child {
  border-bottom: none;
}

.label {
  color: #666;
  font-weight: 500;
}

.value {
  color: #333;
}

.status-active {
  color: #67c23a;
  font-weight: bold;
}
</style>