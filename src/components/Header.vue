<template>
    <div class="headerall">
        <div class="header">
            <div class="header-left">
            <img src="../../public/vite.svg" alt="Logo" class="logo" />
            <span class="logo-text">Vue3 Admin</span>
            </div>
            <div class="header-right">
                <el-dropdown @command="handleCommand">
                    <div class="avatar">
                        <img :src="user.avatar" alt="Avatar" class="avatar-img" />
                        <span class="username">{{ user.name }}</span>
                        <i class="el-icon-arrow-down"></i>
                    </div>
                    <template #dropdown>
                        <el-dropdown-menu>
                            <el-dropdown-item command="profile">个人信息</el-dropdown-item>
                            <el-dropdown-item command="modify-password">修改密码</el-dropdown-item>
                            <el-dropdown-item command="logout">退出登录</el-dropdown-item>
                        </el-dropdown-menu>
                    </template>
                </el-dropdown>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { computed } from 'vue'
import { useStore } from 'vuex'
import { ElLoading, ElMessage } from 'element-plus'

const router = useRouter()
const store = useStore()
// 用户信息
const userInfo = computed(() => store.state.userInfo)

const user = {
  name: 'Admin',
  avatar: '../../public/vite.svg'
}

const handleCommand = (command) => {
  switch (command) {
    case 'profile':
      router.push('/profile')
      break
    case 'modify-password':
      router.push('/modify-password')
      break
    case 'logout':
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
      break
  }
}
</script>

<style scoped>
.headerall{
    height: 60px;
}
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 60px;
  background: #fff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 0 20px;
}

.header-left {
  display: flex;
  align-items: center;
}

.logo {
  height: 40px;
  margin-right: 10px;
}

.logo-text {
  font-size: 18px;
  font-weight: bold;
  color: #333;
}

.header-right {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.avatar {
  display: flex;
  align-items: center;
  gap: 10px;
}

.avatar-img {
  width: 32px;
  height: 32px;
  border-radius: 50%;
}

.username {
  font-size: 14px;
  color: #666;
}

.el-icon-arrow-down {
  font-size: 12px;
}

.el-dropdown {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.el-dropdown-link {
  display: flex;
  align-items: center;
  gap: 10px;
}

.el-icon-arrow-down {
  font-size: 12px;
}
</style>