import request from '@/utils/request'

/**
 * 登录接口（获取 Token）
 * @param {Object} data - 登录参数 { username: '', password: '' }
 * @returns {Promise}
 */
export const login = (data) => {
  return request({
    url: '/api/login',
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
    url: '/api/getUserInfo',
    method: 'get'
  })
}