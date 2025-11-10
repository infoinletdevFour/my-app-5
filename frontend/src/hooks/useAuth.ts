import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { api } from '@/lib/api/api-client';

interface User {
  id: string;
  email: string;
  name: string;
  roles?: string[];
  avatar?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  checkRole: (roles: string[]) => boolean;
  refreshAuth: () => Promise<void>;
}

const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true });
        try {
          const response = await api.post('/auth/login', { email, password });
          const { user, token, refreshToken } = response.data;

          localStorage.setItem('token', token);
          localStorage.setItem('refreshToken', refreshToken);

          set({
            user,
            token,
            refreshToken,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      logout: async () => {
        try {
          await api.post('/auth/logout');
        } catch (error) {
          console.error('Logout error:', error);
        } finally {
          localStorage.removeItem('token');
          localStorage.removeItem('refreshToken');
          set({
            user: null,
            token: null,
            refreshToken: null,
            isAuthenticated: false,
          });
        }
      },

      checkRole: (roles: string[]) => {
        const { user } = get();
        if (!user || !user.roles) return false;
        return roles.some(role => user.roles?.includes(role));
      },

      refreshAuth: async () => {
        const refreshToken = get().refreshToken;
        if (!refreshToken) throw new Error('No refresh token');

        try {
          const response = await api.post('/auth/refresh', { refreshToken });
          const { user, token, refreshToken: newRefreshToken } = response.data;

          localStorage.setItem('token', token);
          localStorage.setItem('refreshToken', newRefreshToken);

          set({
            user,
            token,
            refreshToken: newRefreshToken,
            isAuthenticated: true,
          });
        } catch (error) {
          get().logout();
          throw error;
        }
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        refreshToken: state.refreshToken,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

export const useAuth = () => useAuthStore();
export const getAuthToken = () => localStorage.getItem('token');
export const refreshAuthToken = async () => {
  const store = useAuthStore.getState();
  await store.refreshAuth();
  return store.token;
};
export const clearAuthToken = () => {
  const store = useAuthStore.getState();
  store.logout();
};