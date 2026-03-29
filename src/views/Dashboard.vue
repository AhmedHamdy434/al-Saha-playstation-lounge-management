<template>
  <div class="dashboard-page">
    <header class="page-header">
      <div>
        <h1>لوحة التحكم</h1>
        <p class="subtitle">نظرة عامة حية للأجهزة</p>
      </div>
      <div class="header-actions">
        <div class="stat-badge">
          <span class="dot live"></span>
          <span>{{ activeStations }} نشط</span>
        </div>
      </div>
    </header>

    <div class="station-grid">
      <StationCard 
        v-for="station in stations"
        :key="station.id"
        :station="station"
        :timer="timers[station.id!] || 0"
        @start="openStartModal"
        @stop="handleStopSession"
      />
    </div>

    <!-- Start Session Modal -->
    <SessionModal 
      :showStartModal="showStartModal" 
      :selectedStation="selectedStation" 
      @close="closeStartModal" 
      @confirm="confirmStartSession" 
    />

    <!-- Stop Confirmation Modal -->
    <ConfirmModal 
      :show="showStopModal"
      title="تأكيد إنهاء الجلسة"
      :message="`هل أنت متأكد من إنهاء الجلسة لجهاز <strong>${stationToStop?.name || ''}</strong>؟`"
      confirmText="إنهاء الجلسة"
      @close="closeStopModal"
      @confirm="confirmStopSession"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useStations, type Station } from '../composables/useStations';
import StationCard from '../components/StationCard.vue';
import SessionModal from '../components/SessionModal.vue';
import ConfirmModal from '../components/ConfirmModal.vue';

const { stations, initRealtime, cleanup, startSession, stopSession } = useStations();

const showStartModal = ref(false);
const showStopModal = ref(false);
const selectedStation = ref<Station | null>(null);
const stationToStop = ref<Station | null>(null);
const timers = ref<Record<string, number>>({});
let intervalId: number;

const activeStations = computed(() => stations.value.filter(s => s.status === 'Busy').length);

const openStartModal = (station: Station) => {
  selectedStation.value = station;
  showStartModal.value = true;
};

const closeStartModal = () => {
  showStartModal.value = false;
  selectedStation.value = null;
};

const confirmStartSession = async (type: 'Single' | 'Multi') => {
  if (selectedStation.value && selectedStation.value.id) {
    await startSession(selectedStation.value.id, type);
    closeStartModal();
  }
};

const handleStopSession = (station: Station) => {
  stationToStop.value = station;
  showStopModal.value = true;
};

const closeStopModal = () => {
  showStopModal.value = false;
  stationToStop.value = null;
};

const confirmStopSession = async () => {
  if (stationToStop.value) {
    await stopSession(stationToStop.value);
    closeStopModal();
  }
};

const updateTimers = () => {
  const now = new Date().getTime();
  const newTimers: Record<string, number> = {};
  
  stations.value.forEach(station => {
    if (station.status === 'Busy' && station.startTime && station.id) {
      const startTime = station.startTime?.toDate ? station.startTime.toDate().getTime() : new Date(station.startTime).getTime();
      newTimers[station.id] = Math.floor((now - startTime) / 1000);
    }
  });
  
  timers.value = newTimers;
};

onMounted(() => {
  initRealtime();
  intervalId = window.setInterval(updateTimers, 1000);
});

onUnmounted(() => {
  cleanup();
  if (intervalId) clearInterval(intervalId);
});
</script>

<style scoped>
.dashboard-page {
  padding: 2rem;
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 2rem;
}

.subtitle {
  color: var(--color-text-secondary);
  font-size: 0.875rem;
}

.stat-badge {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background-color: rgba(16, 185, 129, 0.1);
  color: var(--color-success);
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: 600;
  font-size: 0.875rem;
}

.dot.live {
  width: 8px;
  height: 8px;
  background-color: var(--color-success);
  border-radius: 50%;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
  70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(16, 185, 129, 0); }
  100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
}

.station-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 1.5rem;
}
</style>
