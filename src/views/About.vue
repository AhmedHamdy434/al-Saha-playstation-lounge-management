<template>
  <div class="about-page">
    <header class="page-header text-center">
      <div class="logo-container">
        <Gamepad2 class="huge-logo" />
      </div>
      <h1>الساحة 🎮</h1>
      <p class="subtitle">النظام الاستثنائي لإدارة صالات البلايستيشن والكافيهات الذكية</p>
    </header>

    <div class="features-grid">
      <div class="feature-card card">
        <div class="icon-wrapper realtime-icon">
          <Activity class="feature-icon" />
        </div>
        <h3>تتبع حي ومباشر</h3>
        <p>شاهد أجهزتك أثناء عملها وثواني الجلسات تتزايد أمامك مباشرة، بفضل تقنيات المزامنة اللحظية فائقة السرعة.</p>
      </div>
      
      <div class="feature-card card">
        <div class="icon-wrapper pricing-icon">
          <DollarSign class="feature-icon" />
        </div>
        <h3>تسعير مرن وحساب آلي</h3>
        <p>حدد تكلفة الساعة لكل جهاز على حدة بدقة متناهية، وسيتولى النظام إجراء العمليات الحسابية تلقائياً لتوفير وقتك وجهدك.</p>
      </div>

      <div class="feature-card card">
        <div class="icon-wrapper history-icon">
          <History class="feature-icon" />
        </div>
        <h3>سجل شامل وملخصات</h3>
        <p>لا تفقد أي إيرادات! أرباحك وجلساتك محفوظة بأمان تام في السجل لتستعرضها متى شئت ولتراقب النمو المالي لصالتك.</p>
      </div>
    </div>
    
    <div class="tech-stack card text-center">
      <h3>عن التطبيق 💡</h3>
      <p>تم تصميم <strong>الساحة</strong> لتخليص أصحاب الصالات من تعقيد الحسابات الورقية والنظم القديمة البطيئة. يوفر النظام تجربة وتصميم بصري (UI) لا يُضاهى، يدعم اللغتين العربية والاتجاه من اليمين لليسار بالكامل، مع دعمه الحصري للوضع الداكن المريح للعين والفاتح المنعش للتركيز!</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Gamepad2, Activity, DollarSign, History } from 'lucide-vue-next';
</script>

<style scoped>
.about-page {
  padding: 2rem;
  max-width: 1000px;
  margin: 0 auto;
  width: 100%;
}

.page-header {
  margin-bottom: 3.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.logo-container {
  background: linear-gradient(135deg, rgba(79, 70, 229, 0.2), rgba(14, 165, 233, 0.2));
  padding: 1.5rem;
  border-radius: 50%;
  margin-bottom: 1.5rem;
  box-shadow: var(--shadow-glow);
}

.huge-logo {
  width: 64px;
  height: 64px;
  color: var(--color-accent);
}

.page-header h1 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  color: var(--color-text-primary);
}

.page-header .subtitle {
  font-size: 1.1rem;
  color: var(--color-text-secondary);
  max-width: 500px;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.feature-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 2rem 1.5rem;
  transition: transform var(--transition-fast);
  border-top: 3px solid transparent;
}

.feature-card:hover {
  transform: translateY(-5px);
  border-color: var(--color-primary);
  box-shadow: var(--shadow-md);
}

.icon-wrapper {
  width: 56px;
  height: 56px;
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
}

.realtime-icon {
  background-color: rgba(239, 68, 68, 0.1);
  color: var(--color-danger);
}

.pricing-icon {
  background-color: rgba(16, 185, 129, 0.1);
  color: var(--color-success);
}

.history-icon {
  background-color: rgba(14, 165, 233, 0.1);
  color: var(--color-accent);
}

.feature-icon {
  width: 28px;
  height: 28px;
}

.feature-card h3 {
  font-size: 1.25rem;
  margin-bottom: 1rem;
  color: var(--color-text-primary);
}

.feature-card p {
  color: var(--color-text-secondary);
  font-size: 0.95rem;
  line-height: 1.6;
}

.tech-stack {
  padding: 3rem 2rem;
  background: linear-gradient(to right, rgba(26, 29, 36, 0.5), rgba(0, 0, 0, 0.1));
}

.tech-stack h3 {
  margin-bottom: 1rem;
  color: var(--color-primary);
  font-size: 1.5rem;
}

.tech-stack p {
  font-size: 1.05rem;
  line-height: 1.8;
  color: var(--color-text-primary);
  max-width: 800px;
  margin: 0 auto;
}

.text-center {
  text-align: center;
}
</style>
