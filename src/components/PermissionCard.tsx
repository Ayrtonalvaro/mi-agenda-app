import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PermissionInfo } from '../utils/permissions';
import { colors, typography, spacing, borderRadius, shadows } from '../theme';

interface Props {
  permission: PermissionInfo;
  onRequest: () => void;
}

const statusConfig: Record<string, { color: string; label: string }> = {
  granted: { color: colors.success, label: 'Concedido' },
  denied: { color: colors.danger, label: 'Denegado' },
  pending: { color: colors.warning, label: 'Pendiente' },
  unavailable: { color: colors.textTertiary, label: 'No disponible' },
};

export const PermissionCard = ({ permission, onRequest }: Props) => {
  const config = statusConfig[permission.status];
  const isGranted = permission.status === 'granted';

  return (
    <View style={[styles.card, isGranted && styles.cardGranted]}>
      <View style={styles.row}>
        <View style={[styles.iconContainer, { backgroundColor: config.color + '18' }]}>
          <Ionicons
            name={permission.icon as keyof typeof Ionicons.glyphMap}
            size={22}
            color={config.color}
          />
        </View>
        <View style={styles.info}>
          <Text style={styles.label}>{permission.label}</Text>
          <Text style={styles.description}>{permission.description}</Text>
        </View>
        <View style={[styles.badge, { backgroundColor: config.color + '18' }]}>
          <Text style={[styles.badgeText, { color: config.color }]}>{config.label}</Text>
        </View>
      </View>

      {permission.status === 'denied' && (
        <View style={styles.deniedRow}>
          <Ionicons name="alert-circle" size={14} color={colors.danger} />
          <Text style={styles.deniedMessage}>
            Sin este permiso no podrás usar esta funcionalidad
          </Text>
        </View>
      )}

      {permission.status !== 'granted' && permission.status !== 'unavailable' && (
        <TouchableOpacity
          style={[styles.button, { backgroundColor: config.color }]}
          onPress={onRequest}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>
            {permission.status === 'denied' ? 'Intentar de nuevo' : 'Solicitar permiso'}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.sm,
  },
  cardGranted: {
    borderColor: colors.success,
    borderWidth: 1.5,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  info: {
    flex: 1,
  },
  label: {
    ...typography.body,
    fontWeight: '600',
  },
  description: {
    ...typography.caption,
    marginTop: 2,
    color: colors.textSecondary,
  },
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  deniedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.md,
  },
  deniedMessage: {
    color: colors.danger,
    fontSize: 12,
    flex: 1,
  },
  button: {
    marginTop: spacing.md,
    paddingVertical: 10,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  buttonText: {
    color: colors.white,
    fontWeight: '600',
    fontSize: 14,
  },
});
