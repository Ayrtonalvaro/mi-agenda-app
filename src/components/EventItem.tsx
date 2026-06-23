import React, { useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Linking, Platform, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { EventItemData } from '../types/EventItemData';
import { colors, spacing, borderRadius, shadows, typography } from '../theme';

interface Props {
  item: EventItemData;
  onDelete: (id: string) => void;
  onPress?: (item: EventItemData) => void;
}

const openInMaps = (lat: number, lng: number) => {
  const url = Platform.select({
    ios: `maps://?q=${lat},${lng}`,
    android: `geo:${lat},${lng}?q=${lat},${lng}`,
    default: `https://www.google.com/maps?q=${lat},${lng}`,
  });
  Linking.openURL(url);
};

const getInitials = (name: string) => {
  return name.charAt(0).toUpperCase();
};

const getRandomColor = (str: string) => {
  const palette = ['#6C63FF', '#FF6584', '#10B981', '#F59E0B', '#3B82F6', '#8B5CF6', '#EC4899'];
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return palette[Math.abs(hash) % palette.length];
};

export const EventItem = ({ item, onDelete, onPress }: Props) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.97,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View style={[{ transform: [{ scale: scaleAnim }] }]}>
      <TouchableOpacity
        style={styles.card}
        onPress={() => onPress?.(item)}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        activeOpacity={0.95}
      >
        <View style={styles.leftAccent} />

        <View style={styles.content}>
          <View style={styles.topRow}>
            {item.imageUri ? (
              <Image source={{ uri: item.imageUri }} style={styles.image} />
            ) : (
              <View style={[styles.imagePlaceholder, { backgroundColor: getRandomColor(item.title) + '20' }]}>
                <Ionicons name="calendar-outline" size={20} color={getRandomColor(item.title)} />
              </View>
            )}

            <View style={styles.info}>
              <View style={styles.titleRow}>
                <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
                {item.calendarEventId && (
                  <View style={styles.calendarBadge}>
                    <Ionicons name="calendar" size={12} color={colors.success} />
                  </View>
                )}
              </View>
              <View style={styles.dateRow}>
                <Ionicons name="time-outline" size={12} color={colors.textTertiary} />
                <Text style={styles.dateText}>{item.date} · {item.time}</Text>
              </View>
            </View>

            <TouchableOpacity
              onPress={() => onDelete(item.id)}
              style={styles.deleteBtn}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons name="trash-outline" size={18} color={colors.danger} />
            </TouchableOpacity>
          </View>

          {item.description ? (
            <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
          ) : null}

          <View style={styles.metaRow}>
            {item.address ? (
              <TouchableOpacity
                style={styles.metaItem}
                onPress={() => item.latitude != null && item.longitude != null && openInMaps(item.latitude, item.longitude)}
              >
                <View style={[styles.metaIcon, { backgroundColor: colors.infoLight }]}>
                  <Ionicons name="location-sharp" size={12} color={colors.info} />
                </View>
                <Text style={styles.metaText} numberOfLines={1}>{item.address}</Text>
              </TouchableOpacity>
            ) : null}

            {item.contactName ? (
              <View style={styles.metaItem}>
                <View style={[styles.metaIcon, { backgroundColor: colors.warningLight }]}>
                  <Ionicons name="person" size={12} color={colors.warning} />
                </View>
                <Text style={styles.metaText} numberOfLines={1}>
                  {item.contactName}
                </Text>
              </View>
            ) : null}
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    flexDirection: 'row',
    marginBottom: spacing.md,
    ...shadows.md,
    overflow: 'hidden',
  },
  leftAccent: {
    width: 4,
    backgroundColor: colors.primary,
  },
  content: {
    flex: 1,
    padding: spacing.lg,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    marginRight: spacing.md,
  },
  imagePlaceholder: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    marginRight: spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  title: {
    ...typography.h3,
    flex: 1,
  },
  calendarBadge: {
    backgroundColor: colors.successLight,
    borderRadius: borderRadius.full,
    padding: 3,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  dateText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  deleteBtn: {
    padding: spacing.xs,
    marginLeft: spacing.sm,
  },
  description: {
    ...typography.bodySmall,
    marginTop: spacing.sm,
    lineHeight: 18,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    maxWidth: '48%',
  },
  metaIcon: {
    width: 22,
    height: 22,
    borderRadius: borderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 12,
    color: colors.textSecondary,
    flex: 1,
  },
});
