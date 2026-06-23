# MiAgenditaApp

App móvil desarrollada en React Native con Expo para gestionar recordatorios y eventos personales.

## Requisitos

- Node.js >= 18
- Expo CLI
- Dispositivo físico con Expo Go o emulador Android/iOS

## Instalación y ejecución

```bash
npm install
npx expo start
```

Escaneá el QR con Expo Go (Android) o la cámara (iOS). Presioná `w` para web.

## Tests

```bash
npm test
```

27 tests en 3 suites (componentes, lógica de negocio, hooks).

---

## Funcionalidades implementadas

### 1. Autenticación (Zustand + AsyncStorage)
Registro y login con persistencia en AsyncStorage. El estado de sesión se maneja globalmente con el store `useAuthStore`.

### 2. CRUD de eventos (Zustand + AsyncStorage)
Agregar, eliminar y listar eventos con persistencia. Estado global con `useEventsStore`.

### 3. Cámara y Galería
- Tomar foto con `expo-camera` o seleccionar de galería con `expo-image-picker`
- Solicita permiso antes de acceder a cada recurso
- Preview de la imagen seleccionada
- La imagen se guarda asociada al evento y se muestra como thumbnail en la lista

### 4. Ubicación (GPS)
- Obtener ubicación actual con `expo-location`
- Reverse geocoding para mostrar dirección aproximada
- Input manual para escribir una dirección sin GPS
- Al tocar la dirección abre Google Maps / Apple Maps con las coordenadas
- Se puede eliminar la ubicación

### 5. Contactos
- Seleccionar contacto de la agenda con `Contacts.presentContactPickerAsync()`
- Muestra nombre y teléfono del contacto seleccionado
- Se asocia al evento y se muestra en la tarjeta

### 6. Calendario del dispositivo
- Toggle "Agregar al calendario del dispositivo"
- Usa `expo-calendar` para crear un evento en el calendario nativo
- Guarda el `calendarEventId` y muestra un icono verde en la tarjeta

### 7. Notificaciones locales
Recordatorio automático 5 segundos después de crear un evento (`expo-notifications`).

### 8. Permisos
Pantalla de gestión de permisos con:
- **Cámara** (`expo-camera`)
- **Galería** (`expo-image-picker`)
- **Ubicación** (`expo-location`)
- **Contactos** (`expo-contacts`)
- **Calendario** (`expo-calendar`)

Cada permiso maneja los estados: concedido, denegado, pendiente. Si se deniega permanentemente, redirige a Configuración.

### 9. Estado Global (Zustand)

| Store | Archivo | Estado | Acciones |
|-------|---------|--------|----------|
| `useAuthStore` | `src/stores/authStore.ts` | `user`, `isAuthenticated`, `loading` | `login()`, `register()`, `logout()`, `loadUser()` |
| `useEventsStore` | `src/stores/eventsStore.ts` | `events[]`, `loading` | `loadEvents()`, `addEvent()`, `deleteEvent()`, `updateEvent()`

---

## Estructura del proyecto

```
src/
├── __tests__/
│   ├── components/EventItem.test.tsx    (6 tests)
│   ├── hooks/usePermissions.test.tsx    (5 tests)
│   └── utils/eventValidation.test.ts    (15 tests)
├── components/
│   ├── Button.tsx
│   ├── EventItem.tsx
│   ├── InputField.tsx
│   └── PermissionCard.tsx
├── hooks/
│   └── usePermissions.ts
├── navigation/
│   └── AppNavigator.tsx
├── screens/
│   ├── CreateEventScreen.tsx
│   ├── HomeScreen.tsx
│   ├── LoginScreen.tsx
│   ├── PermissionsScreen.tsx
│   └── RegisterScreen.tsx
├── storage/
│   └── storage.ts
├── stores/
│   ├── authStore.ts
│   └── eventsStore.ts
├── types/
│   ├── EventItemData.ts
│   └── User.ts
└── utils/
    ├── eventValidation.ts
    └── permissions.ts
```

## Tecnologías

- React Native / Expo SDK 54
- TypeScript
- React Navigation (native-stack)
- Zustand (estado global)
- AsyncStorage (persistencia)
- expo-camera, expo-image-picker, expo-location
- expo-contacts, expo-calendar
- expo-notifications
- Jest + @testing-library/react-native
