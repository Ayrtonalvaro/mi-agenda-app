# Bienvenido a tu aplicacion de agenda

# Descripcion

App movil desarrollada en react native con el framework expo para poder gestionar recordatorios y eventos personales. La aplicacion cuenta con navegacion, almacemiento persistente y notificaciones

# Para ejecutar la aplicacion

1. Intalar dependecias

   ```bash
   npm install
   ```

2. Iniciar aplicacion 

   ```bash
   npx expo start
   ```


# Funcionalidades y estructura
## Componentes y estilos
Consta de una interfaz desarrollada con componentes reutilizables(CustomButton, InputField, EventItem) y el estilo definido por StyleSheet 

## Navegacion
La navegacion de la aplicacion esta desarrollada utilizando Stack Navigation, cuenta con un login, registro de usuario, home y la parte para la creacion del evento/recodatorio

## Autenticacion
Cuenta con un sistema de registro y login basado en AsyncStorage, valida las credenciales de ingreso y las rutas estan protegidas con el uso de navigation.replace

## Almacenamiento

Cuenta con presistencia total es decir los datos de usuario y la lista de ventos se mantienen al cerrar y reabrir la aplicacion y  cuenta con un crued basico para agregar y eliminar los eventos/recordatorios

## Notificaciones locales
La aplicacion tiene notificaciones locales implementadas por medio de expo-notification y recordatorio automattico es decir que al crear un nuevo evento la aplicacion programa una notificaicon local que se ejecuta a los 5 segundos de conformar el recordatoro/evneto

## Tecnologias utilizadas
- React native/expo

- TypeScript
- React navigation
- AsyncStorage
- Expo notifiacation

