// 1. 导入必要的依赖
import { createRouter, createWebHistory, createWebHashHistory } from 'vue-router'
// 导入路由组件（推荐使用懒加载，优化首屏加载速度）
const Home = () => import('@/views/Home.vue')
const About = () => import('@/views/About.vue')
const User = () => import('@/views/User.vue')
const NotFound = () => import('@/views/NotFound.vue')
const Login = () => import('@/views/Login.vue')
const Register = () => import('@/views/Register.vue')
const ModifyPassword = () => import('@/views/ModifyPassword.vue')
const Profile = () => import('@/views/Profile.vue')
// 2. 定义路由规则
const routes = [
  // 重定向：默认打开页面跳转到首
      {
    path: '/',
    redirect: '/login'
  },
{
    path: '/login',
    component: Login,
    meta: { hideHeader: true, hideFooter: true }
  },
  {
    path: '/register',
    component: Register,
    meta: { hideHeader: true, hideFooter: true }
  },
  {
    path: '/home',
    component: Home
  },
{
    path: '/modify-password',
    component: ModifyPassword,
    meta: {
      title: '修改密码',
      requiresAuth: true
    }
  },
  {
    path: '/profile',
    component: Profile,
    meta: {
      title: '个人信息',
      requiresAuth: true
    }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/login'
  },

  // 关于页路由
  {
    path: '/about',
    name: 'About',
    component: About,
    meta: {
      title: '关于我们',
      requiresAuth: false
    }
  },
  // 动态路由（带参数）
  {
    path: '/user/:id', // :id 是动态参数
    name: 'User',
    component: User,
    meta: {
      title: '用户详情',
      requiresAuth: true // 需要登录才能访问
    },
    // 路由参数校验
    props: route => ({
      id: Number(route.params.id) // 将参数转为数字类型
    })
  },
  // 404 页面（必须放在最后）
  {
    path: '/:pathMatch(.*)*', // 匹配所有未定义的路由
    name: 'NotFound',
    component: NotFound,
    meta: {
      title: '页面不存在'
    }
  }
]

// 3. 创建路由实例
const router = createRouter({
  // 路由模式：
  // - createWebHistory: history 模式（无 #，需要后端配置）
  // - createWebHashHistory: hash 模式（带 #，无需后端配置）
  history: createWebHistory(import.meta.env.BASE_URL), // BASE_URL 对应 vite.config.js 中的 base 配置
  // history: createWebHashHistory(), // 若用 hash 模式，替换上面一行
  routes, // 传入路由规则
  // 滚动行为：切换路由时的滚动位置
  scrollBehavior(to, from, savedPosition) {
    // 如果有保存的滚动位置（如浏览器后退），回到该位置
    if (savedPosition) {
      return savedPosition
    } else {
      // 否则回到顶部
      return { top: 0 }
    }
  }
})

// 4. 路由守卫（全局前置守卫）：用于权限控制、页面标题设置等
router.beforeEach((to, from, next) => {
  // 设置页面标题
  if (to.meta.title) {
    document.title = to.meta.title
  }
  // 权限校验：如果路由需要登录，且用户未登录，跳转到登录页
  if (to.meta.requiresAuth && !localStorage.getItem('token')) {
    next('/login') // 跳转到登录页
  } else {
    next() // 正常放行
  }
})

// 5. 导出路由实例，供 main.js 使用
export default router