import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

interface AppState {
  isLoading: boolean;
  error: string | null;
  notification: { type: 'success' | 'error' | 'info'; message: string } | null;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  showNotification: (type: 'success' | 'error' | 'info', message: string) => void;
  clearNotification: () => void;
}

export const useAppStore = create<AppState>()(
  devtools(
    (set) => ({
      isLoading: false,
      error: null,
      notification: null,

      setLoading: (loading) => set({ isLoading: loading }),
      setError: (error) => set({ error }),
      showNotification: (type, message) => set({ notification: { type, message } }),
      clearNotification: () => set({ notification: null }),
    }),
    {
      name: 'app-store',
    }
  )
);