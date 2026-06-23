import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { EventItemData } from '../types/EventItemData';

const EVENTS_KEY = '@events_list';

interface EventsState {
  events: EventItemData[];
  loading: boolean;
  loadEvents: () => Promise<void>;
  addEvent: (event: EventItemData) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
  updateEvent: (id: string, updates: Partial<EventItemData>) => Promise<void>;
}

export const useEventsStore = create<EventsState>((set, get) => ({
  events: [],
  loading: false,

  loadEvents: async () => {
    set({ loading: true });
    try {
      const data = await AsyncStorage.getItem(EVENTS_KEY);
      const events: EventItemData[] = data ? JSON.parse(data) : [];
      set({ events, loading: false });
    } catch {
      set({ loading: false });
    }
  },

  addEvent: async (event: EventItemData) => {
    try {
      const { events } = get();
      const updated = [...events, event];
      await AsyncStorage.setItem(EVENTS_KEY, JSON.stringify(updated));
      set({ events: updated });
    } catch (e) {
      console.error('Error al guardar evento', e);
    }
  },

  deleteEvent: async (id: string) => {
    try {
      const { events } = get();
      const filtered = events.filter(e => e.id !== id);
      await AsyncStorage.setItem(EVENTS_KEY, JSON.stringify(filtered));
      set({ events: filtered });
    } catch (e) {
      console.error('Error al eliminar evento', e);
    }
  },

  updateEvent: async (id: string, updates: Partial<EventItemData>) => {
    try {
      const { events } = get();
      const updated = events.map(e => (e.id === id ? { ...e, ...updates } : e));
      await AsyncStorage.setItem(EVENTS_KEY, JSON.stringify(updated));
      set({ events: updated });
    } catch (e) {
      console.error('Error al actualizar evento', e);
    }
  },
}));
