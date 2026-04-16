<script setup lang="ts">
// This starter template is using Vue 3 <script setup> SFCs
// Check out https://vuejs.org/api/sfc-script-setup.html#script-setup
</script>

<template>
  <div>
    <h1>{{ msg }}</h1>
    <div class="card">
      <button type="button" @click="count++">count is {{ count }}</button>
    </div>
  </div>
</template>

<script lang="ts">
export default {
  data() {
    return {
      msg: 'Hello Vue + TypeScript + Vite',
      count: 0,
    }
  },
}
</script>

<style scoped>
.card {
  padding: 1em;
}
</style>
