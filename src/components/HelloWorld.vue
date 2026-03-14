<script setup>
import { ref } from 'vue'
import { useStore } from 'vuex';

defineProps({
  msg: String,
})
const count = ref(0)
console.log(this,'this')

const store = useStore();

// 访问 state
const state = store.state;

// 访问 getters
const doubleCount = store.getters.doubleCount;
console.log(state,'state')

// 调用 actions 或 mutations
// store.dispatch('increment');
// store.commit('increment');

</script>

<template>
  <h1>{{ msg }}</h1>

  <div class="card">
    <button type="button" @click="count++">count is {{ count }}</button>
    <p>
      Edit
      <code>components/HelloWorld.vue</code> to test HMR
    </p>
  </div>

  <p>
    Check out
    <a href="https://vuejs.org/guide/quick-start.html#local" target="_blank"
      >create-vue</a
    >, the official Vue + Vite starter
  </p>
  <p>
    Learn more about IDE Support for Vue in the
    <a
      href="https://vuejs.org/guide/scaling-up/tooling.html#ide-support"
      target="_blank"
      >Vue Docs Scaling up Guide</a
    >.
  </p>
  <p class="read-the-docs">Click on the Vite and Vue logos to learn more</p>
</template>

<style scoped>
.read-the-docs {
  color: #888;
}
</style>
