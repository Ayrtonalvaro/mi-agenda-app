import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius } from '../../theme';

interface Props {
  contactName: string;
  contactPhone: string;
  onSelectContact: () => void;
  onClearContact: () => void;
}

export const ContactSection = ({ contactName, contactPhone, onSelectContact, onClearContact }: Props) => (
  <View style={styles.sectionCard}>
    <Text style={styles.sectionTitle}>Contacto relacionado</Text>

    {contactName ? (
      <View style={styles.contactCard}>
        <View style={styles.contactAvatar}>
          <Text style={styles.contactInitials}>
            {contactName.charAt(0).toUpperCase()}
          </Text>
        </View>
        <View style={styles.contactInfo}>
          <Text style={styles.contactName}>{contactName}</Text>
          {contactPhone ? (
            <Text style={styles.contactPhone}>{contactPhone}</Text>
          ) : null}
        </View>
        <TouchableOpacity onPress={onClearContact} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Ionicons name="close-circle" size={22} color={colors.danger} />
        </TouchableOpacity>
      </View>
    ) : (
      <TouchableOpacity style={styles.contactButton} onPress={onSelectContact}>
        <View style={styles.contactButtonIcon}>
          <Ionicons name="person-add-outline" size={22} color={colors.primary} />
        </View>
        <View style={styles.contactButtonText}>
          <Text style={styles.contactButtonLabel}>Seleccionar contacto</Text>
          <Text style={styles.contactButtonHint}>Elegí de tu agenda telefónica</Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
      </TouchableOpacity>
    )}
  </View>
);

const styles = StyleSheet.create({
  sectionCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.h3,
    marginBottom: spacing.lg,
    color: colors.primary,
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.background,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  contactButtonIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
  },
  contactButtonText: {
    flex: 1,
  },
  contactButtonLabel: {
    ...typography.body,
    fontWeight: '600',
    color: colors.primary,
  },
  contactButtonHint: {
    ...typography.caption,
    marginTop: 2,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.background,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.primary + '30',
  },
  contactAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contactInitials: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '700',
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    ...typography.body,
    fontWeight: '600',
  },
  contactPhone: {
    ...typography.caption,
    marginTop: 2,
  },
});
