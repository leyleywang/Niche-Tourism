<script setup lang="ts">
import Navigation from './components/Navigation.vue'
</script>

<template>
  <div class="app">
    <main class="main-content">
      <router-view />
    </main>
    <Navigation />
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  background-color: #f5f5f5;
  color: #333;
}

.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  padding-top: 0;
  padding-bottom: 70px;
}
</style>