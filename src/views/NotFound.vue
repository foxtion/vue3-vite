<template>
  <div class="not-found">
    <div class="content">
      <h1>404</h1>
      <p>抱歉，您访问的页面不存在</p>
      <router-link to="/home" class="back-home">返回首页</router-link>
    </div>
  </div>
</template>

<script setup>
// 404 页面组件
</script>

<style scoped>
.not-found {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f7fa;
}

.content {
  text-align: center;
}

.content h1 {
  font-size: 120px;
  color: #409eff;
  margin: 0;
  line-height: 1;
}

.content p {
  font-size: 20px;
  color: #666;
  margin: 20px 0 30px;
}

.back-home {
  display: inline-block;
  padding: 12px 30px;
  background: #409eff;
  color: #fff;
  text-decoration: none;
  border-radius: 4px;
  font-size: 16px;
  transition: background 0.3s;
}

.back-home:hover {
  background: #66b1ff;
}
</style>