<template>
  <div class="home-page">
    <!-- 顶部导航栏 -->
    <header class="header">
      <div class="logo">Vue3 后台首页</div>
<div class="user-info">
        欢迎：{{ userInfo.username || '' }}
        <button @click="logout" class="logout-btn">退出登录</button>
      </div>
    </header>

    <!-- 主体内容 -->
    <main class="container">
      <div class="card">
        <h2>控制台</h2>
        <p>登录成功！这里是你的首页内容区域</p>
        <ul class="list">
          <li>用户管理</li>
          <li>数据统计</li>
          <li>系统设置</li>
        </ul>
      </div>
    </main>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useStore } from 'vuex'
import { ElLoading, ElMessage } from 'element-plus'

const router = useRouter()
const store = useStore()

// 用户信息
const userInfo = computed(() => store.state.userInfo)

// 退出登录
const logout = () => {
  // 显示loading
  const loading = ElLoading.service({
    lock: true,
    text: '退出登录中...',
    spinner: 'el-icon-loading',
    background: 'rgba(0, 0, 0, 0.7)'
  })

  try {
    // 清空登录状态
    localStorage.removeItem('token')
    // 跳回登录页
    router.push('/login')
    // 显示成功提示
    ElMessage.success('退出登录成功！')
  } catch (error) {
    console.error('退出登录失败：', error)
    // 显示错误提示
    ElMessage.error('退出登录失败')
  } finally {
    // 关闭loading
    loading.close()
  }
}
</script>

<style scoped>
/* 整体布局 */
.home-page {
  min-height: 100vh;
  background: #f5f7fa;
}

/* 顶部导航 */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  height: 60px;
  background: #2c3e50;
  color: white;
}

.logo {
  font-size: 18px;
  font-weight: bold;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 15px;
}

.logout-btn {
  padding: 6px 12px;
  background: #f56c6c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

/* 内容区域 */
.container {
  max-width: 1200px;
  margin: 30px auto;
  padding: 0 20px;
}

.card {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.list {
  margin-top: 20px;
  padding-left: 20px;
}

.list li {
  margin: 10px 0;
  font-size: 16px;
}
</style>
