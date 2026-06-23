import React from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius } from '../../theme';

interface Props {
  addToCalendar: boolean;
  onToggle: (value: boolean) => void;
}

export const CalendarSection = ({ addToCalendar, onToggle }: Props) => (
  <View style={styles.sectionCard}>
    <View style={styles.calendarRow}>
      <View style={styles.calendarRowInfo}>
        <View style={[styles.calendarIcon, { backgroundColor: colors.primary + '15' }]}>
          <Ionicons name="calendar-outline" size={22} color={colors.primary} />
        </View>
        <View style={styles.calendarRowText}>
          <Text style={styles.calendarLabel}>Agregar al calendario</Text>
          <Text style={styles.calendarHint}>Se creará un evento en tu calendario nativo</Text>
        </View>
      </View>
      <Switch
        value={addToCalendar}
        onValueChange={onToggle}
        trackColor={{ false: colors.border, true: colors.primary + '50' }}
        thumbColor={addToCalendar ? colors.primary : '#f4f3f4'}
      />
    </View>
  </View>
);

const styles = StyleSheet.create({
  sectionCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    marginBottom: spacing.lg,
  },
  calendarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  calendarRowInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
  },
  calendarIcon: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  calendarRowText: {
    flex: 1,
  },
  calendarLabel: {
    ...typography.body,
    fontWeight: '600',
  },
  calendarHint: {
    ...typography.caption,
    marginTop: 2,
  },
});
