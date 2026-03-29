<template>
  <div class="history-page">
    <header class="page-header">
      <div>
        <h1>سجل الجلسات</h1>
        <p class="subtitle">سجل بجميع جلسات اللعب المكتملة</p>
      </div>
      <div class="summary-cards">
        <div class="summary-card">
          <div class="card-icon"><Activity /></div>
          <div class="summary-info">
            <span class="label">إجمالي الجلسات</span>
            <strong>{{ sessions.length }}</strong>
          </div>
        </div>
        <div class="summary-card">
          <div class="card-icon success"><DollarSign /></div>
          <div class="summary-info">
            <span class="label">إجمالي الأرباح</span>
            <strong>{{ totalEarned.toFixed(2) }} ر.س</strong>
          </div>
        </div>
      </div>
    </header>

    <div class="card table-card">
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>التاريخ</th>
              <th>الجهاز</th>
              <th>النوع</th>
              <th>المدة</th>
              <th class="text-left">إجمالي الأرباح</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="session in sessions" :key="session.id">
              <td>
                <div class="date-cell">
                  <Calendar class="cell-icon" />
                  <span>{{ formatDate(session.endTime) }}</span>
                </div>
              </td>
              <td><strong>{{ session.stationName }}</strong></td>
              <td>
                <span class="type-pill">
                  {{ session.sessionType === 'Single' ? 'فردي' : 'زوجي' }}
                </span>
              </td>
              <td>
                <div class="duration-cell">
                  <Clock class="cell-icon" />
                  <span>{{ Math.round(session.durationMinutes) }} دقيقة</span>
                </div>
              </td>
              <td class="text-right earn-cell">
                <strong>{{ session.totalCost.toFixed(2) }} ر.س</strong>
              </td>
            </tr>
            <tr v-if="sessions.length === 0">
              <td colspan="5" class="empty-row text-center">
                <div class="empty-state">
                  <HistoryIcon class="empty-icon" />
                  <p>لا توجد جلسات مسجلة بعد.</p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue';
import { useStations } from '../composables/useStations';
import { Activity, DollarSign, Calendar, Clock, History as HistoryIcon } from 'lucide-vue-next';

const { sessions, initRealtime, cleanup } = useStations();

const totalEarned = computed(() => {
  return sessions.value.reduce((total, s) => total + (s.totalCost || 0), 0);
});

const formatDate = (timestamp: any) => {
  if (!timestamp) return 'N/A';
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  return date.toLocaleString('ar-SA', {
    month: 'short', day: 'numeric',
    hour: 'numeric', minute: '2-digit'
  });
};

onMounted(() => {
  initRealtime();
});

onUnmounted(() => {
  cleanup();
});
</script>

<style scoped>
.history-page {
  padding: 2rem;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1.5rem;
}

.subtitle {
  color: var(--color-text-secondary);
  font-size: 0.875rem;
}

.summary-cards {
  display: flex;
  gap: 1rem;
}

.summary-card {
  background-color: var(--color-bg-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 1rem 1.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  min-width: 160px;
}

.card-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  background-color: rgba(79, 70, 229, 0.1);
  color: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
}

.card-icon.success {
  background-color: rgba(16, 185, 129, 0.1);
  color: var(--color-success);
}

.summary-info {
  display: flex;
  flex-direction: column;
}

.label {
  font-size: 0.75rem;
  text-transform: uppercase;
  color: var(--color-text-secondary);
  font-weight: 600;
  letter-spacing: 0.05em;
}

.summary-info strong {
  font-size: 1.25rem;
}

/* Table styling */
.table-card {
  padding: 0;
  overflow: hidden;
}

.table-responsive {
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  text-align: right;
}

.data-table th, .data-table td {
  padding: 1rem 1.5rem;
  border-bottom: 1px solid var(--color-border);
}

.data-table th {
  background-color: var(--color-bg-base);
  color: var(--color-text-secondary);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-weight: 600;
}

.data-table tbody tr {
  transition: background-color var(--transition-fast);
}

.data-table tbody tr:hover {
  background-color: rgba(255,255,255,0.02);
}

.text-left {
  text-align: left;
}

.text-center {
  text-align: center;
}

.date-cell, .duration-cell {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--color-text-secondary);
}

.cell-icon {
  width: 16px;
  height: 16px;
  opacity: 0.7;
}

.type-pill {
  padding: 0.2rem 0.6rem;
  border-radius: 12px;
  font-size: 0.75rem;
  background-color: var(--color-bg-surface-hover);
  color: var(--color-text-secondary);
  border: 1px solid var(--color-border);
}

.earn-cell {
  color: var(--color-success);
}

.empty-row td {
  padding: 3rem;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  color: var(--color-text-secondary);
}

.empty-icon {
  width: 48px;
  height: 48px;
  opacity: 0.2;
}
</style>
