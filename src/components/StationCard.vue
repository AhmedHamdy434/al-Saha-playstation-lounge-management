<template>
  <div 
    class="card station-card"
    :class="{ 'is-busy': station.status === 'Busy' }"
  >
    <div class="card-top">
      <div class="station-info">
        <h3>{{ station.name }}</h3>
        <span class="rate">{{ station.hourlyRate.toFixed(2) }} ر.س/ساعة</span>
      </div>
      <div class="status-badge" :class="station.status.toLowerCase()">
        {{ station.status === 'Busy' ? 'مشغول' : 'متاح' }}
      </div>
    </div>

    <div class="card-body">
      <div v-if="station.status === 'Busy'" class="timer-section">
        <span class="time-label">مدة الجلسة</span>
        <div class="time-display">{{ formattedTimer }}</div>
        <div class="session-type">
          <Gamepad2 v-if="station.sessionType === 'Multi'" class="type-icon" />
          <User v-else class="type-icon" />
          <span>{{ station.sessionType === 'Single' ? 'فردي' : 'زوجي' }}</span>
        </div>
      </div>
      <div v-else class="empty-state">
        <MonitorPlay class="idle-icon" />
        <p>جاهز للعب</p>
      </div>
    </div>

    <div class="card-actions">
      <button 
        v-if="station.status === 'Available'"
        class="btn-primary action-btn"
        @click="$emit('start', station)"
      >
        <Play class="btn-icon" />
        بدء الجلسة
      </button>
      <button 
        v-else
        class="btn-danger action-btn stop-btn"
        @click="$emit('stop', station)"
      >
        <Square class="btn-icon" />
        إنهاء الجلسة
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, type PropType } from 'vue';
import { Play, Square, MonitorPlay, Gamepad2, User } from 'lucide-vue-next';
import type { Station } from '../composables/useStations';

const props = defineProps({
  station: {
    type: Object as PropType<Station>,
    required: true
  },
  timer: {
    type: Number,
    default: 0
  }
});

defineEmits(['start', 'stop']);

const formattedTimer = computed(() => {
  const seconds = props.timer;
  if (!seconds || isNaN(seconds)) return '00:00:00';
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return [h, m, s].map(v => v < 10 ? '0' + v : v).join(':');
});
</script>

<style scoped>
.station-card {
  display: flex;
  flex-direction: column;
  transition: all var(--transition-normal);
  border: 1px solid var(--color-border);
  position: relative;
  overflow: hidden;
}

.station-card:hover {
  transform: translateY(-2px);
  border-color: rgba(255, 255, 255, 0.1);
}

.station-card.is-busy {
  border-color: rgba(14, 165, 233, 0.3);
  box-shadow: var(--shadow-glow);
}

.station-card.is-busy::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 2px;
  background: linear-gradient(90deg, var(--color-primary), var(--color-accent));
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1.5rem;
}

.station-info h3 {
  margin-bottom: 0.25rem;
  font-size: 1.25rem;
}

.rate {
  color: var(--color-text-secondary);
  font-size: 0.875rem;
  font-weight: 500;
}

.status-badge {
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.status-badge.available {
  background-color: rgba(16, 185, 129, 0.15);
  color: var(--color-success);
}

.status-badge.busy {
  background-color: rgba(14, 165, 233, 0.15);
  color: var(--color-accent);
}

.card-body {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 120px;
  background-color: rgba(0,0,0,0.2);
  border-radius: var(--radius-md);
  margin-bottom: 1.5rem;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  color: var(--color-text-secondary);
}

.idle-icon {
  width: 32px;
  height: 32px;
  opacity: 0.5;
}

.timer-section {
  text-align: center;
}

.time-label {
  font-size: 0.75rem;
  color: var(--color-text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.time-display {
  font-size: 2.25rem;
  font-weight: 700;
  font-family: monospace;
  color: var(--color-accent);
  text-shadow: 0 0 10px rgba(14, 165, 233, 0.3);
  margin: 0.25rem 0;
}

.session-type {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: var(--color-text-primary);
  background-color: rgba(255,255,255,0.05);
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  width: fit-content;
  margin: 0 auto;
}

.type-icon {
  width: 14px;
  height: 14px;
}

.card-actions {
  display: flex;
}

.action-btn {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem;
}

.stop-btn {
  background-color: transparent;
  border: 1px solid var(--color-danger);
  color: var(--color-danger);
}
.stop-btn:hover {
  background-color: var(--color-danger);
  color: white;
  box-shadow: var(--shadow-glow-danger);
}

.btn-icon {
  width: 18px;
  height: 18px;
}
</style>
