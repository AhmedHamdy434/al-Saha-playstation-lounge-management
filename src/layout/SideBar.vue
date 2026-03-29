<template>
  <div v-if="!isLoginPage">
    <!-- Overlay for mobile -->
    <div class="sidebar-overlay" :class="{ 'is-open': isOpen }" @click="$emit('close')"></div>

    <aside class="sidebar" :class="{ 'is-open': isOpen }">
      <div class="sidebar-header">
        <Gamepad2 class="logo-icon" />
        <h2>الساحة</h2>
      </div>

      <nav class="sidebar-nav">
        <router-link v-for="link in links" :key="link.path" :to="link.path" class="nav-item">
          <component :is="link.icon" class="nav-icon" />
          <span>{{ link.name }}</span>
        </router-link>
      </nav>

      <div class="sidebar-footer">
        <button @click="toggleTheme" class="btn-ghost footer-action-btn">
          <Moon v-if="!isDark" class="nav-icon" />
          <Sun v-else class="nav-icon" />
          <span>{{ isDark ? 'الوضع الفاتح' : 'الوضع الداكن' }}</span>
        </button>
        <button @click="handleLogout" class="btn-ghost footer-action-btn logout-btn">
          <LogOut class="nav-icon" />
          <span>تسجيل الخروج</span>
        </button>
      </div>
    </aside>
  </div>
</template>

<script setup lang="ts">
import { Gamepad2, LayoutDashboard, Settings, History, LogOut, Sun, Moon, Info } from 'lucide-vue-next';
import { useAuth } from '../composables/useAuth';
import { useTheme } from '../composables/useTheme';

const { isDark, toggleTheme } = useTheme();

const props = defineProps({
  isLoginPage: {
    type: Boolean,
    default: false
  },
  isOpen: {
    type: Boolean,
    default: false
  }
});
defineEmits(['close']);
const { logout } = useAuth();

const links = [
    {
        name: 'لوحة التحكم',
        path: '/dashboard',
        icon: LayoutDashboard
    },
    {
        name: 'الأجهزة',
        path: '/devices',
        icon: Settings
    },
    {
        name: 'السجل',
        path: '/history',
        icon: History
    },
    {
        name: 'عن الساحة',
        path: '/about',
        icon: Info
    }
]
const handleLogout = async () => {
  await logout();
};
</script>

<style scoped>
/* Sidebar Styling */
.sidebar {
  width: 260px;
  background-color: var(--color-bg-surface);
  border-left: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  position: fixed;
  top: 0;
  bottom: 0;
  right: 0;
  z-index: 40;
}

.sidebar-header {
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  border-bottom: 1px solid var(--color-border);
}

.logo-icon {
  color: var(--color-primary);
  width: 28px;
  height: 28px;
}

.sidebar-header h2 {
  margin: 0;
  font-size: 1.25rem;
  background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.sidebar-nav {
  flex: 1;
  padding: 1.5rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  color: var(--color-text-secondary);
  border-radius: var(--radius-md);
  font-weight: 500;
  transition: all var(--transition-fast);
}

.nav-item:hover {
  background-color: var(--color-bg-surface-hover);
  color: var(--color-text-primary);
}

.nav-item.router-link-active {
  background-color: rgba(79, 70, 229, 0.1);
  color: var(--color-primary);
  font-weight: 600;
}

.nav-icon {
  width: 20px;
  height: 20px;
}

.sidebar-footer {
  padding: 1.5rem 1rem;
  border-top: 1px solid var(--color-border);
}

.footer-action-btn {
  width: 100%;
  text-align: right;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.5rem;
}

.logout-btn {
  margin-bottom: 0;
  color: var(--color-danger);
}
.logout-btn:hover {
  background-color: rgba(239, 68, 68, 0.1);
  color: var(--color-danger);
}

.sidebar-overlay {
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 30;
  opacity: 0;
  transition: opacity var(--transition-normal);
}

@media (max-width: 768px) {
  .sidebar {
    transform: translateX(100%);
    transition: transform var(--transition-normal);
  }
  
  .sidebar.is-open {
    transform: translateX(0);
  }

  .sidebar-overlay.is-open {
    display: block;
    opacity: 1;
  }
}
</style>