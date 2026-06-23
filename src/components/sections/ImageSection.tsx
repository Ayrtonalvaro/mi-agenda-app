import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { requestCameraPermission, requestGalleryPermission } from '../../utils/permissions';
import { colors, spacing, typography, borderRadius } from '../../theme';

interface Props {
  imageUri: string | null;
  onImageSelect: (uri: string) => void;
  onImageRemove: () => void;
}

export const ImageSection = ({ imageUri, onImageSelect, onImageRemove }: Props) => {
  const pickFromGallery = async () => {
    const status = await requestGalleryPermission();
    if (status !== 'granted') return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets?.[0]) {
      onImageSelect(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const status = await requestCameraPermission();
    if (status !== 'granted') return;

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets?.[0]) {
      onImageSelect(result.assets[0].uri);
    }
  };

  const showImageOptions = () => {
    Alert.alert('Agregar imagen', 'Seleccioná una opción', [
      { text: 'Tomar foto', onPress: takePhoto },
      { text: 'Elegir de galería', onPress: pickFromGallery },
      { text: 'Cancelar', style: 'cancel' },
    ]);
  };

  return (
    <View style={styles.sectionCard}>
      <Text style={styles.sectionTitle}>Imagen</Text>

      <TouchableOpacity style={styles.imagePicker} onPress={showImageOptions}>
        {imageUri ? (
          <Image source={{ uri: imageUri }} style={styles.imagePreview} />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Ionicons name="camera-outline" size={32} color={colors.primary} />
            <Text style={styles.imagePickerText}>Agregar foto</Text>
            <Text style={styles.imagePickerHint}>Tomá una foto o elegí de galería</Text>
          </View>
        )}
      </TouchableOpacity>

      {imageUri && (
        <TouchableOpacity onPress={onImageRemove} style={styles.removeRow}>
          <Ionicons name="close-circle" size={18} color={colors.danger} />
          <Text style={styles.removeText}>Eliminar foto</Text>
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
  imagePicker: {
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    backgroundColor: colors.background,
  },
  imagePreview: {
    width: '100%',
    height: 200,
    borderRadius: borderRadius.md,
    resizeMode: 'cover',
  },
  imagePlaceholder: {
    borderWidth: 2,
    borderColor: colors.border,
    borderStyle: 'dashed',
    borderRadius: borderRadius.md,
    padding: spacing.xxl,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  imagePickerText: {
    ...typography.body,
    color: colors.primary,
    fontWeight: '600',
  },
  imagePickerHint: {
    ...typography.caption,
    color: colors.textTertiary,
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
