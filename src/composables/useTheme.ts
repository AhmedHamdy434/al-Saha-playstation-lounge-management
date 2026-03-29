import { ref, watch } from 'vue';

const isDark = ref(true);

const storedTheme = localStorage.getItem('theme');
if (storedTheme) {
  isDark.value = storedTheme === 'dark';
} else {
  isDark.value = window.matchMedia('(prefers-color-scheme: dark)').matches;
}

const applyTheme = () => {
  if (isDark.value) {
    document.documentElement.removeAttribute('data-theme');
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
  }
};

// Apply on initial load
if (typeof document !== 'undefined') {
  applyTheme();
}

watch(isDark, () => {
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light');
  applyTheme();
});

export const useTheme = () => {
  const toggleTheme = () => {
    isDark.value = !isDark.value;
  };
  
  return { isDark, toggleTheme };
};
