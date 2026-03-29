import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // 导入路由
import store from './store/index'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

const app = createApp(App)
app.use(router) // 注册路由
app.use(store); // 使用store插件
app.use(ElementPlus) //使用element插件
app.mount('#app')
