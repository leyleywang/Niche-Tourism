<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const navItems = [
  { path: '/', name: '首页', iconClass: 'icon icon-home' },
  { path: '/destinations', name: '旅行地', iconClass: 'icon icon-map' },
  { path: '/guides', name: '攻略', iconClass: 'icon icon-guide' },
  { path: '/my', name: '我的', iconClass: 'icon icon-user' }
]

const isActive = (path: string) => route.path === path
const navigateTo = (path: string) => router.push(path)
</script>

<template>
  <nav class="navigation">
    <div class="nav-items">
      <a
        v-for="item in navItems"
        :key="item.path"
        class="nav-item"
        :class="{ active: isActive(item.path) }"
        @click.prevent="navigateTo(item.path)"
      >
        <span class="nav-icon" :class="item.iconClass"></span>
        <span class="nav-name">{{ item.name }}</span>
      </a>
    </div>
  </nav>
</template>

<style scoped>
.navigation {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: white;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);
  z-index: 1000;
}

.nav-items {
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 8px 0;
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8px 16px;
  text-decoration: none;
  color: #666;
  transition: all 0.3s ease;
  cursor: pointer;
  border-radius: 8px;
}

.nav-item:hover {
  color: #3b82f6;
  background: #eff6ff;
}

.nav-item.active {
  color: #3b82f6;
}

.nav-item.active .nav-icon {
  color: #3b82f6;
}

.nav-icon {
  font-size: 24px;
  margin-bottom: 4px;
}

.nav-name {
  font-size: 12px;
  font-weight: 500;
}
</style>
