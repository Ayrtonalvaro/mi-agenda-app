import { Camera } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import * as Contacts from 'expo-contacts';
import * as Calendar from 'expo-calendar';
import { Alert, Linking, Platform } from 'react-native';

export type PermissionResource =
  | 'camera'
  | 'gallery'
  | 'location'
  | 'contacts'
  | 'calendar';

export interface PermissionInfo {
  resource: PermissionResource;
  label: string;
  icon: string;
  description: string;
  status: 'granted' | 'denied' | 'pending' | 'unavailable';
  canAskAgain: boolean;
}

export type PermissionMap = Record<PermissionResource, PermissionInfo>;

const initialPermissions: PermissionMap = {
  camera: { resource: 'camera', label: 'Cámara', icon: 'camera', description: 'Tomar fotos y grabar videos', status: 'pending', canAskAgain: true },
  gallery: { resource: 'gallery', label: 'Galería', icon: 'images', description: 'Acceder a fotos y videos guardados', status: 'pending', canAskAgain: true },
  location: { resource: 'location', label: 'Ubicación', icon: 'location', description: 'Obtener tu ubicación en eventos', status: 'pending', canAskAgain: true },
  contacts: { resource: 'contacts', label: 'Contactos', icon: 'people', description: 'Invitar contactos a eventos', status: 'pending', canAskAgain: true },
  calendar: { resource: 'calendar', label: 'Calendario', icon: 'calendar', description: 'Agregar eventos al calendario', status: 'pending', canAskAgain: true },
};

export function getInitialPermissions(): PermissionMap {
  return JSON.parse(JSON.stringify(initialPermissions));
}

export async function checkPermissions(): Promise<PermissionMap> {
  const result = getInitialPermissions();

  const cameraStatus = await Camera.getCameraPermissionsAsync();
  result.camera.status = cameraStatus.granted ? 'granted' : 'denied';
  result.camera.canAskAgain = cameraStatus.canAskAgain;

  const galleryStatus = await ImagePicker.getMediaLibraryPermissionsAsync();
  result.gallery.status = galleryStatus.granted ? 'granted' : 'denied';
  result.gallery.canAskAgain = galleryStatus.canAskAgain;

  const locationStatus = await Location.getForegroundPermissionsAsync();
  result.location.status = locationStatus.granted ? 'granted' : 'denied';
  result.location.canAskAgain = locationStatus.canAskAgain;

  const contactsStatus = await Contacts.getPermissionsAsync();
  result.contacts.status = contactsStatus.granted ? 'granted' : 'denied';
  result.contacts.canAskAgain = contactsStatus.canAskAgain;

  const calendarStatus = await Calendar.getCalendarPermissionsAsync();
  result.calendar.status = calendarStatus.granted ? 'granted' : 'denied';
  result.calendar.canAskAgain = calendarStatus.canAskAgain;

  return result;
}

export async function requestCameraPermission(silent = false): Promise<PermissionInfo['status']> {
  const { status, canAskAgain } = await Camera.requestCameraPermissionsAsync();
  if (status !== 'granted' && !canAskAgain) {
    if (!silent) showSettingsAlert('cámara');
    return 'denied';
  }
  return status === 'granted' ? 'granted' : 'denied';
}

export async function requestGalleryPermission(silent = false): Promise<PermissionInfo['status']> {
  const { status, canAskAgain } = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (status !== 'granted' && !canAskAgain) {
    if (!silent) showSettingsAlert('galería');
    return 'denied';
  }
  return status === 'granted' ? 'granted' : 'denied';
}

export async function requestLocationPermission(silent = false): Promise<PermissionInfo['status']> {
  const { status, canAskAgain } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted' && !canAskAgain) {
    if (!silent) showSettingsAlert('ubicación');
    return 'denied';
  }
  return status === 'granted' ? 'granted' : 'denied';
}

export async function requestContactsPermission(silent = false): Promise<PermissionInfo['status']> {
  const { status, canAskAgain } = await Contacts.requestPermissionsAsync();
  if (status !== 'granted' && !canAskAgain) {
    if (!silent) showSettingsAlert('contactos');
    return 'denied';
  }
  return status === 'granted' ? 'granted' : 'denied';
}

export async function requestCalendarPermission(silent = false): Promise<PermissionInfo['status']> {
  const { status, canAskAgain } = await Calendar.requestCalendarPermissionsAsync();
  if (status !== 'granted' && !canAskAgain) {
    if (!silent) showSettingsAlert('calendario');
    return 'denied';
  }
  return status === 'granted' ? 'granted' : 'denied';
}

export async function requestPermission(resource: PermissionResource, silent = false): Promise<PermissionInfo['status']> {
  switch (resource) {
    case 'camera': return requestCameraPermission(silent);
    case 'gallery': return requestGalleryPermission(silent);
    case 'location': return requestLocationPermission(silent);
    case 'contacts': return requestContactsPermission(silent);
    case 'calendar': return requestCalendarPermission(silent);
  }
}

export async function requestPermissionSilent(resource: PermissionResource): Promise<PermissionInfo['status']> {
  return requestPermission(resource, true);
}

function showSettingsAlert(resourceName: string) {
  Alert.alert(
    'Permiso denegado permanentemente',
    `El permiso de ${resourceName} fue denegado. Para usarlo, debés habilitarlo manualmente en Configuración > ${Platform.OS === 'ios' ? 'Privacidad' : 'Permisos de aplicaciones'}.`,
    [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Abrir Configuración', onPress: () => Linking.openSettings() },
    ]
  );
}
