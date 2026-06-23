import React from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePermissions } from '../hooks/usePermissions';
import { PermissionCard } from '../components/PermissionCard';
import { PermissionResource } from '../utils/permissions';
import { colors, typography, spacing, borderRadius, shadows } from '../theme';

export default function PermissionsScreen() {
  const { permissions, loading, request, grantedCount, totalCount } = usePermissions();

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Verificando permisos...</Text>
      </View>
    );
  }

  const resources = Object.keys(permissions) as PermissionResource[];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.headerIcon}>
          <Ionicons name="shield-checkmark" size={36} color={colors.white} />
        </View>
        <Text style={styles.title}>Permisos de la App</Text>
        <Text style={styles.subtitle}>
          {grantedCount} de {totalCount} permisos concedidos
        </Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${(grantedCount / totalCount) * 100}%` }]} />
        </View>
      </View>

      {resources.map(resource => (
        <PermissionCard
          key={resource}
          permission={permissions[resource]}
          onRequest={() => request(resource)}
        />
      ))}

      <Text style={styles.footer}>
        Estos permisos son necesarios para que la app funcione correctamente.
        Podés revocarlos en cualquier momento desde la Configuración del dispositivo.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  loadingText: {
    ...typography.bodySmall,
    marginTop: spacing.md,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  headerIcon: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    ...typography.h2,
    marginTop: spacing.lg,
  },
  subtitle: {
    ...typography.bodySmall,
    marginTop: spacing.xs,
  },
  progressBar: {
    width: '100%',
    height: 6,
    backgroundColor: colors.border,
    borderRadius: 3,
    marginTop: spacing.lg,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.success,
    borderRadius: 3,
  },
  footer: {
    ...typography.caption,
    textAlign: 'center',
    marginTop: spacing.lg,
    lineHeight: 18,
  },
});
