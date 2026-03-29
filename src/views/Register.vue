<template>
  <div class="register-page">
    <div class="register-box">
      <h2>用户注册</h2>

      <!-- 注册表单 -->
      <form @submit.prevent="handleRegister">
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

        <div class="form-item">
          <label>确认密码</label>
          <input
            v-model="form.confirmPassword"
            type="password"
            placeholder="请确认密码"
          />
        </div>

        <div class="form-item">
          <label>邮箱</label>
          <input
            v-model="form.email"
            type="email"
            placeholder="请输入邮箱"
          />
        </div>

        <!-- 错误提示 -->
        <div class="error-tip" v-if="errorMsg">{{ errorMsg }}</div>

        <!-- 注册按钮 -->
        <button type="submit" class="register-btn">注册</button>
      </form>

      <!-- 已有账号，去登录 -->
      <div class="login-link">
        <span>已有账号？</span>
        <router-link to="/login">去登录</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { register } from '../api/register'
import { ElLoading, ElMessage } from 'element-plus'
const router = useRouter()

// 表单数据
const form = ref({
  username: '',
  password: '',
  confirmPassword: '',
  email: ''
})

// 错误提示
const errorMsg = ref('')

// 注册提交
const handleRegister = async () => {
  // 简单校验
  if (!form.value.username || !form.value.password || !form.value.confirmPassword || !form.value.email) {
    errorMsg.value = '请填写完整信息'
    return
  }

  if (form.value.password !== form.value.confirmPassword) {
    errorMsg.value = '两次密码输入不一致'
    return
  }

  // 简单的邮箱格式校验
  const emailRegex = /^[\w-]+(\.[\w-]+)*@[\w-]+(\.[\w-]+)+$/
  if (!emailRegex.test(form.value.email)) {
    errorMsg.value = '邮箱格式不正确'
    return
  }

  errorMsg.value = ''

  // 显示loading
  const loading = ElLoading.service({
    lock: true,
    text: '注册中...',
    spinner: 'el-icon-loading',
    background: 'rgba(0, 0, 0, 0.7)'
  })

  try {
    // 调用注册接口
    await register(form.value)
    // 显示成功提示
    ElMessage.success('注册成功，请登录！')
    // 跳转到登录页
    router.push('/login')
  } catch (error) {
    console.error('注册失败：', error)
    // 显示错误提示
    ElMessage.error('注册失败，请检查输入')
  } finally {
    // 关闭loading
    loading.close()
  }
}
</script>

<style lang="scss" scoped>
/* 页面整体样式 */
.register-page {
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f7fa;
}

/* 注册盒子 */
.register-box {
  width: 400px;
  padding: 40px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
}

.register-box h2 {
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

/* 注册按钮 */
.register-btn {
  width: 100%;
  height: 44px;
  background-color: #42b983;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
}

.register-btn:hover {
  opacity: 0.9;
}

/* 登录链接 */
.login-link {
  margin-top: 20px;
  text-align: center;
  color: #666;
}

.login-link a {
  color: #409eff;
  text-decoration: none;
}

.login-link a:hover {
  text-decoration: underline;
}
</style>