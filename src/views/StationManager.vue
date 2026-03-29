<template>
  <div class="crud-page">
    <header class="page-header">
      <div>
        <h1>إدارة الأجهزة</h1>
        <p class="subtitle">إعداد وإدارة أجهزة الألعاب</p>
      </div>
      <button class="btn-primary" @click="openAddModal">
        <Plus class="btn-icon" />
        إضافة جهاز
      </button>
    </header>

    <div class="card table-card">
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>اسم الجهاز</th>
              <th>السعر بالساعة (ر.س)</th>
              <th>الحالة</th>
              <th class="text-left">الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="station in stations" :key="station.id">
              <td><strong>{{ station.name }}</strong></td>
              <td>{{ station.hourlyRate.toFixed(2) }} ر.س</td>
              <td>
                <span class="status-pill" :class="station.status.toLowerCase()">
                  {{ station.status === 'Busy' ? 'مشغول' : 'متاح' }}
                </span>
              </td>
              <td class="text-left actions-cell">
                <button class="icon-btn edit-btn" @click="openEditModal(station)" title="تعديل">
                  <Edit2 />
                </button>
                <button class="icon-btn delete-btn" @click="confirmDelete(station)" title="حذف" :disabled="station.status === 'Busy'">
                  <Trash2 />
                </button>
              </td>
            </tr>
            <tr v-if="stations.length === 0">
              <td colspan="4" class="empty-row text-center">
                <div class="empty-state">
                  <Gamepad2 class="empty-icon" />
                  <p>لا توجد أجهزة مضافة بعد.</p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal for Add/Edit -->
    <StationModal 
      :show="showModal"
      :isEditing="isEditing"
      :initialData="formData"
      @close="closeModal"
      @save="saveStation"
    />

    <!-- Delete Confirmation Modal -->
    <ConfirmModal 
      :show="showDeleteModal"
      title="تأكيد حذف الجهاز"
      :message="`هل أنت متأكد من حذف جهاز <strong>${stationToDelete?.name || ''}</strong>؟`"
      confirmText="حذف الجهاز"
      @close="closeDeleteModal"
      @confirm="executeDelete"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, reactive } from 'vue';
import { useStations, type Station } from '../composables/useStations';
import { Plus, Edit2, Trash2, Gamepad2 } from 'lucide-vue-next';
import StationModal from '../components/StationModal.vue';
import ConfirmModal from '../components/ConfirmModal.vue';

const { stations, initRealtime, cleanup, addStation, updateStation, deleteStation } = useStations();

const showModal = ref(false);
const showDeleteModal = ref(false);
const isEditing = ref(false);
const editingId = ref<string | null>(null);
const stationToDelete = ref<Station | null>(null);

const formData = reactive({
  name: '',
  hourlyRate: 5
});

const openAddModal = () => {
  isEditing.value = false;
  editingId.value = null;
  formData.name = '';
  formData.hourlyRate = 5;
  showModal.value = true;
};

const openEditModal = (station: Station) => {
  isEditing.value = true;
  editingId.value = station.id!;
  formData.name = station.name;
  formData.hourlyRate = station.hourlyRate;
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
};

const saveStation = async (payload: {name: string, hourlyRate: number}) => {
  try {
    if (isEditing.value && editingId.value) {
      await updateStation(editingId.value, payload.name, payload.hourlyRate);
    } else {
      await addStation(payload.name, payload.hourlyRate);
    }
    closeModal();
  } catch (error: any) {
    console.error("Error saving station:", error);
    alert(`فشل في حفظ الجهاز: ${error.message}`);
  }
};

const confirmDelete = (station: Station) => {
  if (station.status === 'Busy') {
    alert('لا يمكن حذف جهاز قيد الاستخدام حالياً.');
    return;
  }
  stationToDelete.value = station;
  showDeleteModal.value = true;
};

const closeDeleteModal = () => {
  showDeleteModal.value = false;
  stationToDelete.value = null;
};

const executeDelete = async () => {
  if (stationToDelete.value) {
    try {
      if(stationToDelete.value.id) await deleteStation(stationToDelete.value.id);
      closeDeleteModal();
    } catch (error: any) {
      console.error("Error deleting station:", error);
      alert(`فشل في حذف الجهاز: ${error.message}`);
    }
  }
};

onMounted(() => {
  initRealtime();
});

onUnmounted(() => {
  cleanup();
});
</script>

<style scoped>
.crud-page {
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
}

.subtitle {
  color: var(--color-text-secondary);
  font-size: 0.875rem;
}

.btn-icon {
  width: 18px;
  height: 18px;
  margin-left: 0.5rem;
  display: inline-block;
  vertical-align: middle;
}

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

.status-pill {
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
}

.status-pill.available {
  background-color: rgba(16, 185, 129, 0.1);
  color: var(--color-success);
}

.status-pill.busy {
  background-color: rgba(14, 165, 233, 0.1);
  color: var(--color-accent);
}

.actions-cell {
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
}

.icon-btn {
  background: transparent;
  color: var(--color-text-secondary);
  padding: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-sm);
}

.icon-btn svg {
  width: 18px;
  height: 18px;
}

.edit-btn:hover {
  color: var(--color-accent);
  background-color: rgba(14, 165, 233, 0.1);
}

.delete-btn:hover:not(:disabled) {
  color: var(--color-danger);
  background-color: rgba(239, 68, 68, 0.1);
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
