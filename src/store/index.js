import { createStore } from 'vuex'
import { getUserInfo } from '@/api'

// 创建一个新的 store 实例并应用其配置
 const store = createStore({
  state() {
    return {
      // 状态数据
      count: 0,
      need:'新的数据',
      userInfo: {
        username: '',
        email: '',
        avatar: '',
        role: ''
      }
    };
  },
  mutations: {
    // 变更状态的方法
    increment(state) {
      state.count++;
    },
    setUserInfo(state, userInfo) {
      state.userInfo = userInfo
    }
  },
  actions: {
    // 异步操作的方法，如 API 调用等
    incrementIfOdd({ commit, state }, payload) {
      if ((state.count + payload) % 2 === 0) {
        commit('increment');
      }
    },
    async fetchUserInfo({ commit }) {
      try {
        const res = await getUserInfo()
        commit('setUserInfo', res.data || res)
      } catch (error) {
        console.error('获取用户信息失败：', error)
      }
    }
  },
  getters: {
    // 获取状态的方法，例如计算属性等
    evenOrOdd: state => state.count % 2 === 0 ? '偶数' : '奇数'
  },
  // 插件：用于持久化存储
  plugins: [
    // 持久化存储插件
    store => {
      // 初始化时从 localStorage 读取 state
      if (localStorage.getItem('store')) {
        store.replaceState(
          Object.assign(
            store.state,
            JSON.parse(localStorage.getItem('store'))
          )
        )
      }

      // 监听 state 变化并保存到 localStorage
      store.subscribe((mutation, state) => {
        localStorage.setItem('store', JSON.stringify(state))
      })
    }
  ]
});

export default store