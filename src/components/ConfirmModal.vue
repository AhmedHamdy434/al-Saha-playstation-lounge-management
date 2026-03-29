<template>
  <div v-if="show" class="modal-overlay" @click.self="$emit('close')">
    <div class="modal card">
      <div class="icon-warning">
        <AlertCircle class="warning-icon" />
      </div>
      <h3>{{ title }}</h3>
      <p class="modal-desc" v-html="message"></p>

      <div class="modal-actions mt-4">
        <button class="btn-ghost" @click="$emit('close')">إلغاء</button>
        <button class="btn-danger" @click="$emit('confirm')">{{ confirmText }}</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { AlertCircle } from 'lucide-vue-next';

defineProps({
  show: {
    type: Boolean,
    required: true
  },
  title: {
    type: String,
    default: 'تأكيد'
  },
  message: {
    type: String,
    required: true
  },
  confirmText: {
    type: String,
    default: 'تأكيد'
  }
});

defineEmits(['close', 'confirm']);
</script>

<style scoped>
/* Modal overlay styling */
.modal-overlay {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background-color: rgba(0,0,0,0.75);
  backdrop-filter: blur(4px);
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal {
  width: 100%;
  max-width: 400px;
  text-align: center;
  animation: scaleUp var(--transition-fast);
}

@keyframes scaleUp {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}

.icon-warning {
  width: 64px;
  height: 64px;
  margin: 4px auto;
  background-color: rgba(239, 68, 68, 0.1);
  color: var(--color-danger);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.warning-icon {
  width: 32px;
  height: 32px;
}

.modal-desc {
  color: var(--color-text-secondary);
  font-size: 1rem;
  margin-top: 0.5rem;
}

.mt-4 {
  margin-top: 2rem;
}

.modal-actions {
  display: flex;
  justify-content: center;
  gap: 2rem;
}
</style>
