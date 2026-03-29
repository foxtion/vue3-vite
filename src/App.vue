<script setup>
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
</script>

<template>
  <div id="app">
    <Header v-if="!$route.meta.hideHeader" />
    <router-view />
    <Footer v-if="!$route.meta.hideHeader" />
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
