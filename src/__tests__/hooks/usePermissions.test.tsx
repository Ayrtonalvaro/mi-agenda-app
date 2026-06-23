import { renderHook, act, waitFor } from '@testing-library/react-native';
import { usePermissions } from '../../hooks/usePermissions';

const mockCameraGet = jest.fn();
const mockImagePickerGet = jest.fn();
const mockLocationGet = jest.fn();
const mockContactsGet = jest.fn();
const mockCalendarGet = jest.fn();

const mockCameraRequest = jest.fn();
const mockImagePickerRequest = jest.fn();
const mockLocationRequest = jest.fn();
const mockContactsRequest = jest.fn();
const mockCalendarRequest = jest.fn();

jest.mock('expo-camera', () => ({
  Camera: {
    getCameraPermissionsAsync: (...args: unknown[]) => mockCameraGet(...args),
    requestCameraPermissionsAsync: (...args: unknown[]) => mockCameraRequest(...args),
  },
}));

jest.mock('expo-image-picker', () => ({
  getMediaLibraryPermissionsAsync: (...args: unknown[]) => mockImagePickerGet(...args),
  requestMediaLibraryPermissionsAsync: (...args: unknown[]) => mockImagePickerRequest(...args),
}));

jest.mock('expo-location', () => ({
  getForegroundPermissionsAsync: (...args: unknown[]) => mockLocationGet(...args),
  requestForegroundPermissionsAsync: (...args: unknown[]) => mockLocationRequest(...args),
}));

jest.mock('expo-contacts', () => ({
  getPermissionsAsync: (...args: unknown[]) => mockContactsGet(...args),
  requestPermissionsAsync: (...args: unknown[]) => mockContactsRequest(...args),
}));

jest.mock('expo-calendar', () => ({
  getCalendarPermissionsAsync: (...args: unknown[]) => mockCalendarGet(...args),
  requestCalendarPermissionsAsync: (...args: unknown[]) => mockCalendarRequest(...args),
}));

jest.mock('react-native/Libraries/Alert/Alert', () => ({
  alert: jest.fn(),
}));

jest.mock('react-native/Libraries/Linking/Linking', () => ({
  openSettings: jest.fn(),
  openURL: jest.fn(),
}));

function mockAllPermissions(status: 'granted' | 'denied', canAskAgain = true) {
  const response = { granted: status === 'granted', canAskAgain, status };
  mockCameraGet.mockResolvedValue(response);
  mockImagePickerGet.mockResolvedValue(response);
  mockLocationGet.mockResolvedValue(response);
  mockContactsGet.mockResolvedValue(response);
  mockCalendarGet.mockResolvedValue(response);
}

beforeEach(() => {
  jest.clearAllMocks();
});

describe('usePermissions', () => {
  it('inicializa y carga los permisos al montarse', async () => {
    mockAllPermissions('granted');

    const { result } = await renderHook(() => usePermissions());

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.allGranted).toBe(true);
    expect(result.current.grantedCount).toBe(5);
    expect(result.current.totalCount).toBe(5);
  });

  it('detecta correctamente cuando hay permisos denegados', async () => {
    mockCameraGet.mockResolvedValue({ granted: false, canAskAgain: true, status: 'denied' });
    mockImagePickerGet.mockResolvedValue({ granted: true, canAskAgain: true, status: 'granted' });
    mockLocationGet.mockResolvedValue({ granted: true, canAskAgain: true, status: 'granted' });
    mockContactsGet.mockResolvedValue({ granted: true, canAskAgain: true, status: 'granted' });
    mockCalendarGet.mockResolvedValue({ granted: true, canAskAgain: true, status: 'granted' });

    const { result } = await renderHook(() => usePermissions());

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.allGranted).toBe(false);
    expect(result.current.grantedCount).toBe(4);
    expect(result.current.permissions.camera.status).toBe('denied');
  });

  it('request actualiza el estado del permiso cuando se solicita', async () => {
    mockAllPermissions('denied');
    mockCameraRequest.mockResolvedValue({ granted: true, canAskAgain: true, status: 'granted' });

    const { result } = await renderHook(() => usePermissions());

    await waitFor(() => expect(result.current.loading).toBe(false));

    await act(async () => {
      await result.current.request('camera');
    });

    expect(mockCameraRequest).toHaveBeenCalled();
    expect(result.current.permissions.camera.status).toBe('granted');
  });

  it('refresh vuelve a cargar todos los permisos', async () => {
    mockAllPermissions('granted');

    const { result } = await renderHook(() => usePermissions());

    await waitFor(() => expect(result.current.loading).toBe(false));

    mockAllPermissions('denied');

    await act(async () => {
      await result.current.refresh();
    });

    expect(result.current.allGranted).toBe(false);
  });

  it('getPermissionInfo retorna la info correcta de un permiso', async () => {
    mockAllPermissions('granted');

    const { result } = await renderHook(() => usePermissions());

    await waitFor(() => expect(result.current.loading).toBe(false));

    const info = result.current.getPermissionInfo('camera');
    expect(info.label).toBe('Cámara');
    expect(info.status).toBe('granted');
  });
});
