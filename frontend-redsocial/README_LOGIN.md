# Login implementado en RedSocial

## Qué se agregó
- Registro de usuarios en LocalStorage.
- Login validando correo y contraseña contra usuarios registrados.
- Formularios construidos con `react-hook-form`.
- Validación visual de errores por campo.
- Rutas protegidas con `ProtectedRoute`.
- Persistencia de sesión en LocalStorage.
- Cierre de sesión.
- Datos del usuario mostrados en Perfil y Configuración.
- Integración con backend usando `fetch`.
- Soporte para dos modos de autenticación:
  - `local`: usa `LocalStorage`
  - `api`: usa endpoints del backend

## Archivos clave
- `src/utils/auth.js`
- `src/components/ProtectedRoute.jsx`
- `src/pages/Login.jsx`
- `src/pages/Registro.jsx`
- `src/pages/Perfil.jsx`
- `src/pages/Configuracion.jsx`
- `src/services/authApi.js`
- `.env.example`

## Cómo probar en modo LocalStorage
1. Ejecuta `npm install`.
2. Ejecuta `npm run dev`.
3. Abre `/registro` y crea una cuenta.
4. Abre `/login` e inicia sesión con el mismo correo y contraseña.
5. Intenta entrar a `/perfil` sin login para probar la ruta protegida.

## Cómo probar en modo API
1. Crea un archivo `.env` en la raíz del proyecto.
2. Copia este contenido base:

```env
VITE_AUTH_MODE=api
VITE_API_URL=http://localhost:3000/api
VITE_LOGIN_ENDPOINT=/auth/login
VITE_REGISTER_ENDPOINT=/auth/register
```

3. Levanta el backend.
4. Ejecuta `npm run dev`.
5. Prueba el login desde `/login`.
