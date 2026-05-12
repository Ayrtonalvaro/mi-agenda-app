import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button } from '../components/Button';
import { deleteEvent, getEvents } from '../storage/storage';
import { EventItemData } from '../types/EventItemData';

export default function HomeScreen({ navigation }: any) {
  const [events, setEvents] = useState<EventItemData[]>([]);

  const loadEvents = async () => {
    const data = await getEvents();
    setEvents(data);
  };

  useFocusEffect(useCallback(() => { loadEvents(); }, []));

  const handleDelete = async (id: string) => {
    await deleteEvent(id);
    loadEvents();
  };

  return (
    <View style={styles.container}>
  
      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemTitle}>{item.title}</Text>
            <Text>{item.date} - {item.time}</Text>
            <TouchableOpacity onPress={() => handleDelete(item.id)}>
              <Text style={{ color: 'red', marginTop: 5 }}>Eliminar</Text>
            </TouchableOpacity>
          </View>
        )}
      />
      <Button title="+ Nuevo Evento" onPress={() => navigation.navigate('CreateEvent')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  item: { padding: 15, backgroundColor: '#f9f9f9', marginBottom: 10, borderRadius: 5, borderWidth: 1, borderColor: '#eee' },
  itemTitle: { fontWeight: 'bold', fontSize: 18 }
});