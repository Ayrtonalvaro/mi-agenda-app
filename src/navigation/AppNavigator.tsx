import React from 'react';
import { TouchableOpacity, Text, View, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import CreateEventScreen from '../screens/CreateEventScreen';
import PermissionsScreen from '../screens/PermissionsScreen';
import { useAuthStore } from '../stores/authStore';
import { colors, typography, spacing, borderRadius } from '../theme';

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Home: undefined;
  CreateEvent: undefined;
  Permissions: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator = () => {
  const logout = useAuthStore(state => state.logout);

  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.primary,
        },
        headerTintColor: colors.white,
        headerTitleStyle: {
          fontWeight: '700',
          fontSize: 18,
        },
        headerShadowVisible: false,
        ...Platform.select({
          ios: {
            headerBlurEffect: 'regular',
          },
        }),
      }}
    >
      <Stack.Group screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
      </Stack.Group>

      <Stack.Group>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={({ navigation }) => ({
            title: 'Mis Recordatorios',
            headerBackVisible: false,
            headerRight: () => (
              <View style={styles.headerRight}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('Permissions')}
                  style={styles.headerBtn}
                >
                  <Ionicons name="shield-checkmark" size={20} color={colors.white} />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={async () => {
                    await logout();
                    navigation.replace('Login');
                  }}
                  style={styles.headerBtn}
                >
                  <Ionicons name="log-out-outline" size={20} color={colors.white} />
                </TouchableOpacity>
              </View>
            ),
          })}
        />
        <Stack.Screen
          name="CreateEvent"
          component={CreateEventScreen}
          options={{
            title: 'Nuevo Recordatorio',
            headerStyle: {
              backgroundColor: colors.primary,
            },
          }}
        />
        <Stack.Screen
          name="Permissions"
          component={PermissionsScreen}
          options={{
            title: 'Permisos',
          }}
        />
      </Stack.Group>
    </Stack.Navigator>
  );
};

const styles = {
  headerRight: {
    flexDirection: 'row' as const,
    gap: spacing.sm,
  },
  headerBtn: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    width: 34,
    height: 34,
    borderRadius: borderRadius.full,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  },
};
