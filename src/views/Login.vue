<template>
  <div class="login-page">
    <div class="login-box">
      <h2>用户登录</h2>

      <!-- 登录表单 -->
      <form @submit.prevent="handleLogin">
        <div class="form-item">
          <label>账号</label>
          <input
            v-model="form.username"
            type="text"
            placeholder="请输入账号"
            autocomplete="off"
          />
        </div>

        <div class="form-item">
          <label>密码</label>
          <input
            v-model="form.password"
            type="password"
            placeholder="请输入密码"
          />
        </div>

        <!-- 错误提示 -->
        <div class="error-tip" v-if="errorMsg">{{ errorMsg }}</div>

        <!-- 登录按钮 -->
        <button type="submit" class="login-btn">登录</button>
      </form>

      <!-- 注册链接 -->
      <div class="register-link">
        <span>没有账号？</span>
        <router-link to="/register">去注册</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '../api'
import { useStore } from 'vuex'
import { ElLoading, ElMessage } from 'element-plus'

const router = useRouter()
const store = useStore()

// 表单数据
const form = ref({
  username: '',
  password: ''
})

// 错误提示
const errorMsg = ref('')

// 登录提交
const handleLogin = async () => {
  // 简单校验
  if (!form.value.username || !form.value.password) {
    alert('请输入用户名和密码')
    return
  }

  // 显示loading
  const loading = ElLoading.service({
    lock: true,
    text: '登录中...',
    spinner: 'el-icon-loading',
    background: 'rgba(0, 0, 0, 0.7)'
  })

  try {
    // 调用登录接口
    const res = await login(form.value)
    // 登录成功：存储 Token 到本地
    localStorage.setItem('token', res.token)
    // 获取用户信息并存储到vuex
    await store.dispatch('fetchUserInfo')
    // 跳转到首页（路由名称需和你的路由配置一致）
    router.push('/home')
    // 显示成功提示
    ElMessage.success(res.message)
  } catch (error) {
    console.error('登录失败：', error)
    // 显示错误提示
    ElMessage.error(error.message || '登录失败，请检查用户名和密码')
  } finally {
    // 关闭loading
    loading.close()
  }
}
</script>

<style lang="scss" scoped>
/* 页面整体样式 */
.login-page {
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f7fa;
}

/* 登录盒子 */
.login-box {
  width: 400px;
  padding: 40px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
}

.login-box h2 {
  text-align: center;
  margin-bottom: 30px;
  color: #333;
}

/* 表单项 */
.form-item {
  margin-bottom: 20px;
}

.form-item label {
  display: block;
  margin-bottom: 8px;
  color: #666;
}

.form-item input {
  width: 100%;
  height: 40px;
  padding: 0 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  outline: none;
  box-sizing: border-box;
}

.form-item input:focus {
  border-color: #42b983;
}

/* 错误提示 */
.error-tip {
  color: #f56c6c;
  font-size: 12px;
  margin-bottom: 15px;
  text-align: center;
}

/* 登录按钮 */
.login-btn {
  width: 100%;
  height: 44px;
  background-color: #42b983;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
}

.login-btn:hover {
  opacity: 0.9;
}

/* 注册链接 */
.register-link {
  margin-top: 20px;
  text-align: center;
  color: #666;
}

.register-link a {
  color: #409eff;
  text-decoration: none;
}

.register-link a:hover {
  text-decoration: underline;
}
</style>