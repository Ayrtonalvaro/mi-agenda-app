import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, Alert, KeyboardAvoidingView,
  Platform, ScrollView, Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../components/Button';
import { InputField } from '../components/InputField';
import { useAuthStore } from '../stores/authStore';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { colors, typography, spacing, borderRadius } from '../theme';

type RegisterScreenProps = NativeStackScreenProps<RootStackParamList, 'Register'>;

export default function RegisterScreen({ navigation }: RegisterScreenProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ username?: string; password?: string; confirm?: string }>({});
  const register = useAuthStore(state => state.register);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const validate = () => {
    const e: typeof errors = {};
    if (!username.trim()) e.username = 'Ingresá un nombre de usuario';
    if (!password.trim()) e.password = 'Ingresá una contraseña';
    else if (password.length < 4) e.password = 'Mínimo 4 caracteres';
    if (password !== confirmPassword) e.confirm = 'Las contraseñas no coinciden';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleRegister = async () => {
    if (!validate()) return;
    setLoading(true);
    const success = await register(username, password);
    setLoading(false);
    if (success) {
      Alert.alert('Cuenta creada', 'Ahora podés iniciar sesión', [
        { text: 'OK', onPress: () => navigation.navigate('Login') },
      ]);
    } else {
      Alert.alert('Error', 'Ese usuario ya existe. Probá con otro nombre.');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Animated.View
          style={[
            styles.headerSection,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >
          <View style={styles.logoContainer}>
            <Ionicons name="person-add" size={32} color={colors.white} />
          </View>
          <Text style={styles.title}>Crear Cuenta</Text>
          <Text style={styles.subtitle}>Registrate para empezar a organizarte</Text>
        </Animated.View>

        <Animated.View
          style={[
            styles.formSection,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >
          <View style={styles.formCard}>
            <InputField
              label="Usuario"
              placeholder="Elegí un nombre de usuario"
              value={username}
              onChangeText={(t) => { setUsername(t); setErrors(prev => ({ ...prev, username: undefined })); }}
              icon="person-outline"
              error={errors.username}
            />

            <InputField
              label="Contraseña"
              placeholder="Mínimo 4 caracteres"
              value={password}
              secureTextEntry
              onChangeText={(t) => { setPassword(t); setErrors(prev => ({ ...prev, password: undefined })); }}
              icon="lock-closed-outline"
              error={errors.password}
            />

            <InputField
              label="Confirmar contraseña"
              placeholder="Repetí la contraseña"
              value={confirmPassword}
              secureTextEntry
              onChangeText={(t) => { setConfirmPassword(t); setErrors(prev => ({ ...prev, confirm: undefined })); }}
              icon="lock-closed-outline"
              error={errors.confirm}
            />

            <Button
              title="Crear cuenta"
              onPress={handleRegister}
              loading={loading}
              variant="primary"
              size="lg"
              style={styles.registerButton}
            />

            <View style={styles.loginRow}>
              <Text style={styles.loginText}>¿Ya tenés cuenta? </Text>
              <Button
                title="Iniciar sesión"
                onPress={() => navigation.goBack()}
                variant="ghost"
                size="sm"
                fullWidth={false}
              />
            </View>
          </View>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xxxl,
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  logoContainer: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: colors.secondary,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
      },
      android: { elevation: 8 },
    }),
  },
  title: {
    ...typography.h1,
    marginTop: spacing.lg,
  },
  subtitle: {
    ...typography.bodySmall,
    marginTop: spacing.xs,
  },
  formSection: {
    width: '100%',
  },
  formCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.xl,
    padding: spacing.xxl,
    ...Platform.select({
      ios: {
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
      },
      android: { elevation: 4 },
    }),
  },
  registerButton: {
    marginTop: spacing.sm,
  },
  loginRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.lg,
  },
  loginText: {
    ...typography.bodySmall,
  },
});
