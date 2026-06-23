import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useRef } from 'react';
import {
  FlatList, StyleSheet, View, Text, TouchableOpacity,
  ActivityIndicator, RefreshControl, Animated, Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { EventItem } from '../components/EventItem';
import { EmptyState } from '../components/EmptyState';
import { useEventsStore } from '../stores/eventsStore';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { colors, spacing, typography, borderRadius, shadows } from '../theme';

type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const events = useEventsStore(state => state.events);
  const loadEvents = useEventsStore(state => state.loadEvents);
  const deleteEvent = useEventsStore(state => state.deleteEvent);
  const loading = useEventsStore(state => state.loading);
  const [refreshing, setRefreshing] = React.useState(false);
  const fabAnim = useRef(new Animated.Value(1)).current;

  useFocusEffect(useCallback(() => { loadEvents(); }, [loadEvents]));

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadEvents();
    setRefreshing(false);
  }, [loadEvents]);

  const onDeleteWithAnimation = (id: string) => {
    deleteEvent(id);
  };

  const fabPress = () => {
    Animated.sequence([
      Animated.timing(fabAnim, { toValue: 0.8, duration: 100, useNativeDriver: true }),
      Animated.spring(fabAnim, { toValue: 1, friction: 3, useNativeDriver: true }),
    ]).start();
    navigation.navigate('CreateEvent');
  };

  const todayEvents = events.filter(e => {
    const today = new Date().toISOString().split('T')[0];
    return e.date === today;
  });

  const renderHeader = () => {
    if (events.length === 0) return null;
    return (
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Ionicons name="list-outline" size={20} color={colors.primary} />
          <Text style={styles.statNumber}>{events.length}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="today-outline" size={20} color={colors.secondary} />
          <Text style={styles.statNumber}>{todayEvents.length}</Text>
          <Text style={styles.statLabel}>Hoy</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="calendar-outline" size={20} color={colors.success} />
          <Text style={styles.statNumber}>
            {events.filter(e => e.calendarEventId).length}
          </Text>
          <Text style={styles.statLabel}>En calendario</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {loading && events.length === 0 ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.loadingText}>Cargando eventos...</Text>
        </View>
      ) : events.length === 0 ? (
        <View style={styles.emptyContainer}>
          <EmptyState
            icon="calendar-outline"
            title="No tenés eventos todavía"
            subtitle="Creá tu primer recordatorio para empezar a organizar tu día"
            actionLabel="Crear evento"
            onAction={() => navigation.navigate('CreateEvent')}
          />
        </View>
      ) : (
        <FlatList
          data={events}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <EventItem item={item} onDelete={onDeleteWithAnimation} />
          )}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={renderHeader}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={colors.primary}
              colors={[colors.primary, colors.secondary]}
            />
          }
        />
      )}

      <Animated.View
        style={[
          styles.fab,
          { transform: [{ scale: fabAnim }] },
        ]}
      >
        <TouchableOpacity
          style={styles.fabButton}
          onPress={fabPress}
          activeOpacity={0.8}
        >
          <Ionicons name="add" size={28} color={colors.white} />
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    padding: spacing.lg,
    paddingBottom: 100,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    ...typography.bodySmall,
    marginTop: spacing.md,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    alignItems: 'center',
    gap: spacing.xs,
    ...shadows.sm,
  },
  statNumber: {
    ...typography.h2,
    color: colors.text,
  },
  statLabel: {
    ...typography.caption,
    color: colors.textTertiary,
  },
  fab: {
    position: 'absolute',
    bottom: spacing.xxl,
    right: spacing.xl,
    ...Platform.select({
      ios: {
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
      },
      android: { elevation: 8 },
    }),
  },
  fabButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
