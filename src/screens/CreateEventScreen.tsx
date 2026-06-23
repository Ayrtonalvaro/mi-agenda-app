import React, { useState } from 'react';
import { View, StyleSheet, Text, Alert, ScrollView } from 'react-native';
import * as Location from 'expo-location';
import * as Contacts from 'expo-contacts';
import * as Calendar from 'expo-calendar';
import * as Notifications from 'expo-notifications';
import { Button } from '../components/Button';
import { InputField } from '../components/InputField';
import { ImageSection } from '../components/sections/ImageSection';
import { LocationSection } from '../components/sections/LocationSection';
import { ContactSection } from '../components/sections/ContactSection';
import { CalendarSection } from '../components/sections/CalendarSection';
import { useEventsStore } from '../stores/eventsStore';
import {
  requestLocationPermission,
  requestContactsPermission,
  requestCalendarPermission,
} from '../utils/permissions';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { colors, spacing, typography, borderRadius, shadows } from '../theme';

type CreateEventScreenProps = NativeStackScreenProps<RootStackParamList, 'CreateEvent'>;

export default function CreateEventScreen({ navigation }: CreateEventScreenProps) {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [address, setAddress] = useState<string | null>(null);
  const [manualAddress, setManualAddress] = useState('');
  const [loadingLocation, setLoadingLocation] = useState(false);
  const [locationSource, setLocationSource] = useState<'gps' | 'manual' | null>(null);
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [addToCalendar, setAddToCalendar] = useState(false);
  const [saving, setSaving] = useState(false);

  const addEvent = useEventsStore(state => state.addEvent);

  const getCurrentLocation = async () => {
    const status = await requestLocationPermission();
    if (status !== 'granted') return;

    setLoadingLocation(true);
    try {
      const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      setLatitude(pos.coords.latitude);
      setLongitude(pos.coords.longitude);

      const geocode = await Location.reverseGeocodeAsync({
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
      });

      let addressText = '';
      if (geocode.length > 0) {
        const g = geocode[0];
        const parts = [g.street, g.city, g.region, g.country].filter(Boolean);
        addressText = parts.join(', ');
      }
      setManualAddress(addressText);
      setAddress(addressText);
      setLocationSource('gps');
    } catch {
      Alert.alert('Error', 'No se pudo obtener la ubicación. Verificá que el GPS esté activado.');
    } finally {
      setLoadingLocation(false);
    }
  };

  const handleManualAddressChange = (text: string) => {
    setManualAddress(text);
    setAddress(text || null);
    setLatitude(null);
    setLongitude(null);
    setLocationSource(text ? 'manual' : null);
  };

  const clearLocation = () => {
    setManualAddress('');
    setAddress(null);
    setLatitude(null);
    setLongitude(null);
    setLocationSource(null);
  };

  const selectContact = async () => {
    const status = await requestContactsPermission();
    if (status !== 'granted') return;

    const contact = await Contacts.presentContactPickerAsync();
    if (contact) {
      setContactName(contact.name ?? '');
      const phone = contact.phoneNumbers?.[0]?.number;
      setContactPhone(phone ?? '');
    }
  };

  const clearContact = () => {
    setContactName('');
    setContactPhone('');
  };

  const createCalendarEvent = async (): Promise<string | undefined> => {
    if (!addToCalendar || !title) return;

    const status = await requestCalendarPermission();
    if (status !== 'granted') return;

    const calendars = await Calendar.getCalendarsAsync(Calendar.EntityTypes.EVENT);
    const calendar = calendars.find(c => c.allowsModifications) ?? calendars[0];
    if (!calendar) {
      Alert.alert('Error', 'No se encontró un calendario disponible en el dispositivo.');
      return;
    }

    const startDate = date ? new Date(`${date}T10:00:00`) : new Date();
    const endDate = new Date(startDate);
    endDate.setHours(endDate.getHours() + 1);

    return Calendar.createEventAsync(calendar.id, {
      title,
      notes: description || undefined,
      location: address || undefined,
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    });
  };

  const scheduleNotification = async (taskName: string) => {
    await Notifications.scheduleNotificationAsync({
      content: { title: 'Recordatorio de Evento', body: `Es hora de: ${taskName}` },
      trigger: {
        type: 'timeInterval',
        seconds: 5,
        repeats: false,
      } as Notifications.TimeIntervalTriggerInput,
    });
  };

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'El nombre del evento es obligatorio');
      return;
    }

    setSaving(true);

    const calendarEventId = await createCalendarEvent();

    const newEvent = {
      id: Date.now().toString(),
      title: title.trim(),
      date,
      description,
      time: '10:00',
      ...(imageUri ? { imageUri } : {}),
      ...(latitude != null ? { latitude } : {}),
      ...(longitude != null ? { longitude } : {}),
      ...(address ? { address } : {}),
      ...(contactName ? { contactName } : {}),
      ...(contactPhone ? { contactPhone } : {}),
      ...(calendarEventId ? { calendarEventId } : {}),
    };
    await addEvent(newEvent);
    await scheduleNotification(title.trim());
    setSaving(false);
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Información básica</Text>

        <InputField
          label="Nombre del evento"
          placeholder="Ej: Cumpleaños de Juan"
          value={title}
          onChangeText={setTitle}
          icon="pencil-outline"
        />

        <InputField
          label="Fecha"
          placeholder="Ej: 2026-05-10"
          value={date}
          onChangeText={setDate}
          icon="calendar-outline"
        />

        <InputField
          label="Descripción"
          placeholder="Descripción opcional del evento"
          value={description}
          onChangeText={setDescription}
          icon="document-text-outline"
          multiline
          numberOfLines={3}
        />
      </View>

      <ImageSection
        imageUri={imageUri}
        onImageSelect={setImageUri}
        onImageRemove={() => setImageUri(null)}
      />

      <LocationSection
        manualAddress={manualAddress}
        latitude={latitude}
        longitude={longitude}
        address={address}
        loadingLocation={loadingLocation}
        locationSource={locationSource}
        onManualAddressChange={handleManualAddressChange}
        onLocationSelect={(addr, lat, lng) => {
          setManualAddress(addr);
          setAddress(addr);
          setLatitude(lat);
          setLongitude(lng);
          setLocationSource('manual');
        }}
        onGetCurrentLocation={getCurrentLocation}
        onClearLocation={clearLocation}
      />

      <ContactSection
        contactName={contactName}
        contactPhone={contactPhone}
        onSelectContact={selectContact}
        onClearContact={clearContact}
      />

      <CalendarSection
        addToCalendar={addToCalendar}
        onToggle={setAddToCalendar}
      />

      <View style={styles.spacer} />

      <Button
        title="Guardar y Notificar"
        onPress={handleSave}
        loading={saving}
        variant="primary"
        size="lg"
      />

      <View style={styles.bottomSpacer} />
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
  sectionCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    marginBottom: spacing.lg,
    ...shadows.sm,
  },
  sectionTitle: {
    ...typography.h3,
    marginBottom: spacing.lg,
    color: colors.primary,
  },
  spacer: {
    height: spacing.sm,
  },
  bottomSpacer: {
    height: 40,
  },
});
