import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],

  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@/components': resolve(__dirname, 'src/components'),
      '@/assets': resolve(__dirname, 'src/assets')
    }
  },

  server: {
    host: '0.0.0.0',
    port: 3000,
    open: true,
    proxy: {
      '/api': {
        // target: 'http://127.0.0.1:5000', // 后端服务地址
        target: 'http://10472edf.r12.cpolar.top', // 后端cpolar地址
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
        secure: true // 必须开启，允许cpolar的https证书
      }
    },
    // 关键修复：允许你的cpolar域名
    allowedHosts: [
      "79f4a7cf.r12.cpolar.top",
      "localhost",
      "127.0.0.1",
      "192.168.0.101"
    ],// 你的前端cpolar地址
      
    cors: true
  },

  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    }
  }
})