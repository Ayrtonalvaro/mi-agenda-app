import React, { useEffect, useRef } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as Notifications from 'expo-notifications';
import { AppNavigator } from './src/navigation/AppNavigator';
import { useAuthStore } from './src/stores/authStore';
import {
  requestPermissionSilent,
  PermissionResource,
} from './src/utils/permissions';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

const PERMISSIONS_TO_REQUEST: PermissionResource[] = [
  'camera',
  'gallery',
  'location',
  'contacts',
  'calendar',
];

async function requestAllPermissions() {
  for (const resource of PERMISSIONS_TO_REQUEST) {
    await requestPermissionSilent(resource);
    await new Promise(resolve => setTimeout(resolve, 500));
  }
}

export default function App() {
  const loadUser = useAuthStore(state => state.loadUser);
  const requestedRef = useRef(false);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  useEffect(() => {
    if (requestedRef.current) return;
    requestedRef.current = true;

    const setup = async () => {
      await Notifications.requestPermissionsAsync();
      await requestAllPermissions();
    };
    setup();
  }, []);

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
