<template>
  <div class="footer">
    <div class="footer-content">
      <p>&copy; 2024 Vue3 Admin. All rights reserved.</p>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 60px;
  background: #fff;
  box-shadow: 0 -2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
}

.footer-content {
  text-align: center;
  color: #666;
  font-size: 14px;
}
</style>