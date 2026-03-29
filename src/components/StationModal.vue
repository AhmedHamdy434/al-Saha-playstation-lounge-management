<template>
  <div v-if="show" class="modal-overlay" @click.self="$emit('close')">
    <div class="modal card">
      <h3>{{ isEditing ? 'تعديل الجهاز' : 'إضافة جهاز جديد' }}</h3>
      
      <form @submit.prevent="handleSubmit" class="station-form">
        <div class="form-group">
          <label for="name">اسم الجهاز / التخصيص</label>
          <input 
            id="name" 
            v-model="localData.name" 
            required 
            placeholder="مثال: غرفة PS5 VIP"
          />
        </div>
        
        <div class="form-group">
          <label for="rate">السعر بالساعة (ر.س)</label>
          <input 
            id="rate" 
            type="number" 
            step="0.5" 
            min="0" 
            v-model.number="localData.hourlyRate" 
            required 
            placeholder="5.00"
          />
        </div>

        <div class="modal-actions mt-4">
          <button type="button" class="btn-ghost" @click="$emit('close')">إلغاء</button>
          <button type="submit" class="btn-primary">حفظ الجهاز</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, watch, type PropType } from 'vue';

const props = defineProps({
  show: {
    type: Boolean,
    required: true
  },
  isEditing: {
    type: Boolean,
    default: false
  },
  initialData: {
    type: Object as PropType<{name: string, hourlyRate: number}>,
    required: true
  }
});

const emit = defineEmits(['close', 'save']);

const localData = reactive({
  name: '',
  hourlyRate: 5
});

watch(
  () => props.show,
  (newVal) => {
    if (newVal) {
      localData.name = props.initialData.name;
      localData.hourlyRate = props.initialData.hourlyRate;
    }
  }
);

const handleSubmit = () => {
  emit('save', { ...localData });
};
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

.station-form {
  margin-top: 1.5rem;
}

.mt-4 {
  margin-top: 2rem;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
}
</style>
