import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import CreateEventScreen from '../screens/CreateEventScreen';
import { logoutUser } from '../storage/storage'; 

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Home: undefined;
  CreateEvent: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator = () => {
  return (
    <Stack.Navigator 
      initialRouteName="Login"
      screenOptions={{
        headerStyle: {
          backgroundColor: '#4A90E2', 
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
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
              <TouchableOpacity 
                onPress={async () => {
                  await logoutUser();
                  navigation.replace('Login');
                }}
                style={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.2)', 
                  paddingHorizontal: 12, 
                  paddingVertical: 6, 
                  borderRadius: 15 
                }}
              >
                <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 13 }}>
                  Salir
                </Text>
              </TouchableOpacity>
            ),
          })} 
        />
        <Stack.Screen 
          name="CreateEvent" 
          component={CreateEventScreen} 
          options={{ title: 'Nuevo Recordatorio' }} 
        />
      </Stack.Group>
    </Stack.Navigator>
  );
};