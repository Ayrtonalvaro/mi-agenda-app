import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { EventItemData } from '../types/EventItemData';

interface Props {
  item: EventItemData;
  onDelete: (id: string) => void;
}

export const EventItem = ({ item, onDelete }: Props) => (
  <View style={styles.card}>
    <View style={styles.info}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.date}>📅 {item.date} - {item.time}</Text>
    </View>
    <TouchableOpacity onPress={() => onDelete(item.id)} style={styles.deleteBtn}>
      <Text style={styles.deleteText}>Eliminar</Text>
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    borderLeftWidth: 5,
    borderLeftColor: '#4A90E2',
  },
  info: { flex: 1 },
  title: { fontSize: 17, fontWeight: 'bold', color: '#333' },
  date: { fontSize: 14, color: '#666', marginTop: 4 },
  deleteBtn: { padding: 8 },
  deleteText: { color: '#FF3B30', fontWeight: 'bold' }
});