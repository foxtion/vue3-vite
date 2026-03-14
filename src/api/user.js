import request from '@/utils/request'

/**
 * 登录接口（获取 Token）
 * @param {Object} data - 登录参数 { username: '', password: '' }
 * @returns {Promise}
 */
export const login = (data) => {
  return request({
    url: '/login', // 接口路径（拼接 baseURL 后为 http://127.0.0.1:5000/login）
    method: 'post',
    data
  })
}

/**
 * 获取用户信息（需要 Token 认证）
 * @returns {Promise}
 */
export const getUserInfo = () => {
  return request({
    url: '/api/user/info',
    method: 'get'
  })
}