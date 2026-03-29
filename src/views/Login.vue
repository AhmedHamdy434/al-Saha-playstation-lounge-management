<template>
  <div class="login-wrapper">
    <div class="login-card card">
      <div class="login-header">
        <Gamepad2 class="login-logo" />
        <h1>مرحباً بعودتك</h1>
        <p>سجل الدخول لإدارة الصالة</p>
      </div>

      <div class="demo-notice">
        <strong>نسخة تجريبية 🚀</strong>
        <p>Email: test@test.com</p>
        <p >Password: test123</p>
      </div>

      <form @submit.prevent="handleLogin" class="login-form">
        <div class="form-group">
          <label for="email">البريد الإلكتروني</label>
          <div class="input-icon-wrapper">
            <Mail class="input-icon" />
            <input 
              id="email" 
              type="email" 
              v-model="email" 
              required 
              placeholder="manager@lounge.com" 
              autocomplete="email" 
            />
          </div>
        </div>

        <div class="form-group">
          <label for="password">كلمة المرور</label>
          <div class="input-icon-wrapper">
            <Lock class="input-icon" />
            <input 
              id="password" 
              type="password" 
              v-model="password" 
              required 
              placeholder="••••••••" 
              autocomplete="current-password" 
            />
          </div>
        </div>

        <button type="submit" class="btn-primary login-btn" :disabled="loading">
          <Loader2 v-if="loading" class="spin-icon" />
          <span v-else>دخول</span>
        </button>

        <p v-if="error" class="error-msg">{{ error }}</p>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useAuth } from '../composables/useAuth';
import { useRouter } from 'vue-router';
import { Gamepad2, Mail, Lock, Loader2 } from 'lucide-vue-next';

const email = ref('test@test.com');
const password = ref('test123');
const error = ref('');
const loading = ref(false);

const { login } = useAuth();
const router = useRouter();

const handleLogin = async () => {
  error.value = '';
  loading.value = true;
  try {
    await login(email.value, password.value);
    router.push('/dashboard');
  } catch (err: any) {
    error.value = 'بيانات الاعتماد غير صالحة. تحقق من بريدك الإلكتروني وكلمة المرور.';
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.login-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 1rem;
  background: radial-gradient(circle at center, var(--color-bg-surface-hover), var(--color-bg-base));
  width: 100%;
}

.login-card {
  width: 100%;
  max-width: 400px;
  padding: 2.5rem 2rem;
  box-shadow: var(--shadow-md);
  animation: slideUp 0.4s ease-out;
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.login-header {
  text-align: center;
  margin-bottom: 2rem;
}

.login-logo {
  color: var(--color-primary);
  width: 48px;
  height: 48px;
  margin-bottom: 1rem;
}

.login-header h1 {
  margin-bottom: 0.5rem;
  font-size: 1.5rem;
}

.login-header p {
  color: var(--color-text-secondary);
  font-size: 0.875rem;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.demo-notice {
  background-color: rgba(14, 165, 233, 0.1);
  border: 1px solid rgba(14, 165, 233, 0.3);
  border-radius: var(--radius-md);
  padding: 1rem;
  margin-bottom: 1.5rem;
  text-align: center;
  color: var(--color-accent);
}

.demo-notice strong {
  display: block;
  margin-bottom: 0.25rem;
  margin-left: auto;
  width: fit-content;
  font-size: 1rem;
}

.demo-notice p {
  font-size: 0.875rem;
  margin: 0;
  margin-right: auto;
  width: fit-content;
}

.input-icon-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  right: 1rem;
  color: var(--color-text-secondary);
  width: 18px;
  height: 18px;
  pointer-events: none;
}

input {
  width: 100%;
  padding-right: 3rem !important;
  height: 2.75rem;
}

.login-btn {
  height: 2.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 0.5rem;
  font-size: 1rem;
}

.spin-icon {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.error-msg {
  color: var(--color-danger);
  font-size: 0.875rem;
  text-align: center;
  margin-top: 0.5rem;
}
</style>
