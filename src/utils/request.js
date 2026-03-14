import axios from 'axios'

// 创建 Axios 实例
const service = axios.create({
  // 从 Vite 环境变量读取接口前缀（确保 .env.development 配置正确）
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000, // 请求超时时间
  headers: {
    'Content-Type': 'application/json;charset=utf-8'
  }
})

// 请求拦截器：仅非登录接口携带 Token
service.interceptors.request.use(
  (config) => {
    // 核心修复：登录接口（/login）不携带 Token，其他接口自动加 Token
    if (config.url !== '/login') {
      const token = localStorage.getItem('token')
      if (token) {
        // 按后端要求格式设置 Token（Bearer + 空格 + Token）
        config.headers.Authorization = `Bearer ${token}`
      }
    }
    return config
  },
  (error) => {
    console.error('请求拦截器错误：', error)
    return Promise.reject(error)
  }
)

// 响应拦截器：区分登录接口和其他接口的 401 错误
service.interceptors.response.use(
  (response) => {
    const res = response.data
    // 统一处理后端返回格式（假设后端返回 { code: 200, message: '', data: {} }）
    if (res.code !== 200) {
      // 非 200 状态码提示业务错误
      alert(res.message || '请求失败')
      return Promise.reject(res)
    }
    // 成功则返回完整响应数据
    return res
  },
  (error) => {
    console.error('响应拦截器错误：', error)
    
    // 核心修复：区分不同接口的 401 错误
    if (error.response?.status === 401) {
      // 1. 登录接口的 401：仅提示账号/密码错误，不跳转、不删 Token
      if (error.config.url === '/login') {
        alert(error.response.data?.message || '账号或密码错误，请重新输入')
      } 
      // 2. 其他接口的 401：Token 过期/无效，清除 Token 并跳转登录页
      else {
        localStorage.removeItem('token')
        alert('Token 已过期或无效，请重新登录')
        // 跳转到登录页（适配 Vue3 路由，若用 Vue Router 可替换为 router.push('/login')）
        window.location.href = '/login'
      }
    } 
    // 其他错误（如 404、500）统一提示
    else {
      alert(error.message || '服务器错误，请稍后重试')
    }
    
    return Promise.reject(error)
  }
)

export default service