# QuickLocate2

## Proyecto Final de Programación de Dispositivos Móviles

QuickLocate2 es una aplicación móvil desarrollada con Ionic, Angular y Capacitor como proyecto final de la asignatura Programación de Dispositivos Móviles.

## Tecnologías utilizadas

- Ionic Framework
- Angular
- Capacitor
- TypeScript
- HTML
- SCSS
- Leaflet
- OpenStreetMap

## Funcionalidades

- Inicio de sesión
- Registro de usuarios
- Geolocalización
- Visualización de mapas
- Noticias
- Favoritos
- Perfil de usuario
- Detección del estado de la red
- Navegación entre pantallas

## Ejecutar en el navegador

Usa Node.js 24 y ejecuta estos comandos desde la raíz del repositorio.

```bash
npm ci
npm start
```

Abre http://localhost:4200.

## Compilación para Android

```bash
npm run build
npx cap sync android
npx cap open android
```

Para compilar la app nativa, usa Android Studio con el SDK de Android configurado.

## Captura

![Pantalla de inicio de sesión de QuickLocate2 en la versión web](docs/capturas/acceso.png)

## Seguridad y privacidad

La cuenta se registra en el mismo navegador o dispositivo en el que se usará. QuickLocate2 comprueba la contraseña con PBKDF2 y una sal individual, y conserva los datos de la cuenta en el almacenamiento local. Usa datos y contraseñas ficticios en este proyecto académico. Las cuentas antiguas se actualizan al abrir la aplicación y es necesario volver a iniciar sesión.

## Autor

Jorge Luis De Jesus De Jesus

Universidad Abierta para Adultos (UAPA)

Proyecto Final de Programación de Dispositivos Móviles
