import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  ActivityIndicator, Linking, Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AddressAutocomplete } from '../AddressAutocomplete';
import { colors, spacing, typography, borderRadius } from '../../theme';

interface Props {
  manualAddress: string;
  latitude: number | null;
  longitude: number | null;
  address: string | null;
  loadingLocation: boolean;
  locationSource: 'gps' | 'manual' | null;
  onManualAddressChange: (text: string) => void;
  onLocationSelect: (address: string, lat: number, lng: number) => void;
  onGetCurrentLocation: () => void;
  onClearLocation: () => void;
}

export const LocationSection = ({
  manualAddress,
  latitude,
  longitude,
  address,
  loadingLocation,
  locationSource,
  onManualAddressChange,
  onLocationSelect,
  onGetCurrentLocation,
  onClearLocation,
}: Props) => {
  const openInMaps = () => {
    if (latitude == null || longitude == null) return;
    const url = Platform.select({
      ios: `maps://?q=${latitude},${longitude}`,
      android: `geo:${latitude},${longitude}?q=${latitude},${longitude}`,
      default: `https://www.google.com/maps?q=${latitude},${longitude}`,
    });
    Linking.openURL(url);
  };

  return (
    <View style={styles.sectionCard}>
      <Text style={styles.sectionTitle}>Lugar del evento</Text>

      <View style={styles.locationRow}>
        <View style={styles.locationInputWrapper}>
          <AddressAutocomplete
            value={manualAddress}
            onChangeText={onManualAddressChange}
            onSelect={onLocationSelect}
          />
        </View>
        <TouchableOpacity
          style={styles.gpsButton}
          onPress={onGetCurrentLocation}
          disabled={loadingLocation}
        >
          {loadingLocation ? (
            <ActivityIndicator size="small" color={colors.primary} />
          ) : (
            <Ionicons name="locate-outline" size={22} color={colors.primary} />
          )}
        </TouchableOpacity>
      </View>

      {address && (latitude != null || locationSource === 'manual') && (
        <TouchableOpacity style={styles.coordsCard} onPress={openInMaps}>
          <Ionicons name="navigate" size={16} color={colors.info} />
          <Text style={styles.coordsText} numberOfLines={1}>
            {latitude != null && longitude != null
              ? `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`
              : address}
          </Text>
          <Ionicons name="open-outline" size={14} color={colors.info} />
        </TouchableOpacity>
      )}

      {address && (
        <TouchableOpacity onPress={onClearLocation} style={styles.removeRow}>
          <Ionicons name="close-circle" size={18} color={colors.danger} />
          <Text style={styles.removeText}>Eliminar ubicación</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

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
  locationRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  locationInputWrapper: {
    flex: 1,
  },
  gpsButton: {
    width: 50,
    height: 50,
    borderRadius: borderRadius.md,
    borderWidth: 1.5,
    borderColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.surface,
    marginTop: 6,
  },
  coordsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.infoLight,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.info + '30',
    marginTop: spacing.md,
  },
  coordsText: {
    fontSize: 12,
    color: colors.info,
    flex: 1,
    fontWeight: '500',
  },
  removeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: spacing.md,
    gap: spacing.xs,
  },
  removeText: {
    color: colors.danger,
    fontSize: 14,
    fontWeight: '600',
  },
});
