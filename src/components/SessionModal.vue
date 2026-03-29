<template>
  <div v-if="showStartModal" class="modal-overlay" @click.self="$emit('close')">
    <div class="modal card">
      <h3>بدء {{ selectedStation?.name }}</h3>
      <p class="modal-desc">اختر نوع الجلسة</p>
      
      <div class="type-selector">
        <button 
          class="type-btn" 
          :class="{ active: sessionType === 'Single' }"
          @click="sessionType = 'Single'"
        >
          <User class="type-icon-lg" />
          <span>لاعب فردي</span>
        </button>
        <button 
          class="type-btn" 
          :class="{ active: sessionType === 'Multi' }"
          @click="sessionType = 'Multi'"
        >
          <Users class="type-icon-lg" />
          <span>لاعبين متعددين</span>
        </button>
      </div>

      <div class="modal-actions">
        <button class="btn-ghost" @click="$emit('close')">إلغاء</button>
        <button class="btn-primary" @click="$emit('confirm', sessionType)" :disabled="!sessionType">بدء</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, type PropType } from 'vue';
import { User, Users } from 'lucide-vue-next';
import type { Station } from '../composables/useStations';

defineProps({
  showStartModal: {
    type: Boolean,
    required: true
  },
  selectedStation: {
    type: Object as PropType<Station | null>,
    default: null
  }
});

defineEmits(['close', 'confirm']);

const sessionType = ref<'Single' | 'Multi'>('Single');
</script>

<style scoped>
/* Modal */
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
  max-width: 450px;
  animation: scaleUp var(--transition-fast);
}

@keyframes scaleUp {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}

.modal-desc {
  color: var(--color-text-secondary);
  margin-bottom: 1.5rem;
}

.type-selector {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 2rem;
}

.type-btn {
  background-color: var(--color-bg-base);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 1.5rem 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  color: var(--color-text-secondary);
  transition: all var(--transition-fast);
}

.type-btn:hover {
  border-color: rgba(79, 70, 229, 0.5);
  color: var(--color-text-primary);
}

.type-btn.active {
  background-color: rgba(79, 70, 229, 0.1);
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.type-icon-lg {
  width: 32px;
  height: 32px;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
}
</style>
