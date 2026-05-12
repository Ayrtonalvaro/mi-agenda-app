import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../types/User';
import { EventItemData } from '../types/EventItemData';

const KEYS = {
  USER: '@current_user',
  EVENTS: '@events_list',
};


export const saveUser = async (user: User) => {
  try {
    await AsyncStorage.setItem(KEYS.USER, JSON.stringify(user));
  } catch (e) {
    console.error("Error al guardar usuario", e);
  }
};



export const getUser = async (): Promise<User | null> => {
  try {
    const data = await AsyncStorage.getItem(KEYS.USER);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    return null;
  }
};

export const logoutUser = async () => {
  try {
    await AsyncStorage.removeItem('@current_user');
  } catch (e) {
    console.error("Error al cerrar sesión", e);
  }
};


export const getEvents = async (): Promise<EventItemData[]> => {
  try {
    const data = await AsyncStorage.getItem(KEYS.EVENTS);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
};


export const saveEvent = async (newEvent: EventItemData) => {
  try {
    const existingEvents = await getEvents();
    const updatedEvents = [...existingEvents, newEvent];
    await AsyncStorage.setItem(KEYS.EVENTS, JSON.stringify(updatedEvents));
  } catch (e) {
    console.error("Error al guardar evento", e);
  }
};


export const deleteEvent = async (id: string) => {
  try {
    const existingEvents = await getEvents();
    const filteredEvents = existingEvents.filter(event => event.id !== id);
    await AsyncStorage.setItem(KEYS.EVENTS, JSON.stringify(filteredEvents));
  } catch (e) {
    console.error("Error al eliminar evento", e);
  }
};