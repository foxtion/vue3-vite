import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  // 插件配置
  plugins: [vue()],

  // 路径别名配置
  resolve: {
    alias: {
      // 将 @ 映射到 src 目录
      '@': resolve(__dirname, 'src'),
      // 可以根据需要添加更多别名
      '@/components': resolve(__dirname, 'src/components'),
      '@/assets': resolve(__dirname, 'src/assets')
    }
  },

  // 开发服务器配置
  server: {
    // 允许局域网访问页面
    host:'0.0.0.0',
    // 端口号
    port: 3000,
    // 自动打开浏览器
    open: true,
    // 代理配置（解决开发环境跨域问题）
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:5000', // 后端服务地址
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  },

  // 构建配置
  build: {
    // 输出目录
    outDir: 'dist',
    // 静态资源存放目录
    assetsDir: 'assets',
    // 是否生成 source map
    sourcemap: false,
    // 构建时清空掉 console 和 debugger
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    }
  }
})