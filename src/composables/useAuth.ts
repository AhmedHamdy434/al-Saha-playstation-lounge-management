import { ref } from 'vue';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged,type User } from 'firebase/auth';
import { auth } from '../firebase';
import { useRouter } from 'vue-router';

// Global state for auth
const user = ref<User | null>(null);
const isLoading = ref(true);

export function useAuth() {
  const router = useRouter();

  const initAuth = () => {
    onAuthStateChanged(auth, (currentUser) => {
      user.value = currentUser;
      isLoading.value = false;
    });
  };

  const login = async (email: string, pass: string) => {
    try {
      await signInWithEmailAndPassword(auth, email, pass);
    } catch (error: any) {
      throw new Error(error.message);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      router.push('/login');
    } catch (error: any) {
      console.error(error);
    }
  };

  return {
    user,
    isLoading,
    login,
    logout,
    initAuth
  };
}
