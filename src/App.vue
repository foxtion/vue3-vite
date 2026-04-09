<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'

const route = useRoute()
const isMounted = ref(false)


onMounted(() => {
  isMounted.value = true
})
</script>

<template>
 <div id="app">
    <header class="header" :class="{ hidden: $route.path === '/login' || $route.path === '/register' }">
    </header>

    <router-view />

    <footer class="footer" :class="{ hidden: $route.path === '/login' || $route.path === '/register' }">
    </footer>
    </div>
</template>

<style>
@import './assets/style/index.css';
#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
