import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert } from 'react-native';
import { getUser } from '../storage/storage';
import { Button } from '../components/Button';

export default function LoginScreen({ navigation }: any) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    const storedUser = await getUser();
    if (storedUser && storedUser.username === username && storedUser.password === password) {
      navigation.replace('Home');
    } else {
      Alert.alert("Error", "Usuario o contraseña incorrectos");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenido a tu agenda personal</Text>
      <TextInput style={styles.input} placeholder="Usuario" onChangeText={setUsername} />
      <TextInput style={styles.input} placeholder="Contraseña" secureTextEntry onChangeText={setPassword} />
      <Button title="Entrar" onPress={handleLogin} />
      <Button title="Ir a Registro" onPress={() => navigation.navigate('Register')} color="#888" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 5, marginBottom: 15 }
});