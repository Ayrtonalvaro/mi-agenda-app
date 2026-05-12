import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Text } from 'react-native';
import * as Notifications from 'expo-notifications';
import { Button } from '../components/Button';
import { saveEvent } from '../storage/storage';

export default function CreateEventScreen({ navigation }: any) {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');

  const scheduleNotification = async (taskName: string) => {
    await Notifications.scheduleNotificationAsync({
      content: { title: "Recordatorio de Evento", body: `Es hora de: ${taskName}` },
      trigger: { 
      type: 'timeInterval', 
      seconds: 5, 
      repeats: false 
    } as Notifications.TimeIntervalTriggerInput, 
  });
  };

  const handleSave = async () => {
    if (!title) return;
    const newEvent = { id: Date.now().toString(), title, date, description: '', time: '10:00' };
    await saveEvent(newEvent);
    await scheduleNotification(title);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Crear Nuevo Evento</Text>
      <TextInput style={styles.input} placeholder="Nombre del evento" onChangeText={setTitle} />
      <TextInput style={styles.input} placeholder="Fecha (Ej: 2026-05-10)" onChangeText={setDate} />
      <Button title="Guardar y Notificar" onPress={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 5, marginBottom: 15 }
});