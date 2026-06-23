import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../types/User';

const USER_KEY = '@current_user';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  register: (username: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  loadUser: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  loading: true,

  loadUser: async () => {
    try {
      const data = await AsyncStorage.getItem(USER_KEY);
      const user = data ? JSON.parse(data) : null;
      set({ user, isAuthenticated: !!user, loading: false });
    } catch {
      set({ loading: false });
    }
  },

  login: async (username: string, password: string) => {
    try {
      const data = await AsyncStorage.getItem(USER_KEY);
      const storedUser: User | null = data ? JSON.parse(data) : null;

      if (storedUser && storedUser.username === username && storedUser.password === password) {
        set({ user: storedUser, isAuthenticated: true });
        return true;
      }
      return false;
    } catch {
      return false;
    }
  },

  register: async (username: string, password: string) => {
    try {
      const newUser: User = { username, password };
      await AsyncStorage.setItem(USER_KEY, JSON.stringify(newUser));
      set({ user: newUser, isAuthenticated: false });
      return true;
    } catch {
      return false;
    }
  },

  logout: async () => {
    try {
      await AsyncStorage.removeItem(USER_KEY);
      set({ user: null, isAuthenticated: false });
    } catch {
      console.error('Error al cerrar sesión');
    }
  },
}));
