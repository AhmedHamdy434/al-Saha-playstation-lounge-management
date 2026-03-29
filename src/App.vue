<template>
  <div class="app-container" :class="{ 'has-sidebar': !isLoginPage }">
    <!-- Mobile Header -->
    <header v-if="!isLoginPage" class="mobile-header">
      <button class="burger-menu" @click="isSidebarOpen = true">
        <Menu class="menu-icon" />
      </button>
    </header>

    <!-- Sidebar -->
    <SideBar :isLoginPage="isLoginPage" :isOpen="isSidebarOpen" @close="isSidebarOpen = false" />

    <!-- Main Content -->
    <main class="main-content">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>
</template>

<script setup lang="ts">
import SideBar from './layout/SideBar.vue';
import { useRoute } from 'vue-router';
import { computed, ref, watch } from 'vue';
import { Menu } from 'lucide-vue-next';

const route = useRoute();
const isLoginPage = computed(() => route.path === '/login');
const isSidebarOpen = ref(false);

watch(() => route.path, () => {
  isSidebarOpen.value = false;
});
</script>

<style scoped>
.app-container {
  display: flex;
  min-height: 100vh;
}

/* Main Content Styling */
.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  position: relative;
  transition: margin-right var(--transition-fast);
}

.app-container.has-sidebar .main-content {
  margin-right: 260px;
}

.mobile-header {
  display: none;
  position: absolute;
  top: 2rem;
  right: 0;
  z-index: 20;
  height: 60px;
}

.burger-menu {
  background: transparent;
  color: var(--color-text-primary);
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-md);
}

.burger-menu:hover {
  background-color: var(--color-bg-surface-hover);
}

.menu-icon {
  width: 24px;
  height: 24px;
}

@media (max-width: 768px) {
  .sidebar {
    transform: translateX(100%);
    transition: transform var(--transition-normal);
  }
  
  .app-container.has-sidebar .main-content {
    margin-right: 0;
  }

  .mobile-header {
    display: flex;
  }
}
</style>
