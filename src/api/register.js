import request from '@/utils/request'

/**
 * 注册接口
 * @param {Object} data - 注册参数 { username: '', password: '', email: '' }
 * @returns {Promise}
 */
export const register = (data) => {
  return request({
    url: '/register',
    method: 'post',
    data
  })
}