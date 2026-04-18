# Entrega completa: Manejo de formularios en React + Login RedSocial

## Qué incluye este zip
- `frontend-redsocial/`: app React con login y registro.
- `backend-redsocial/`: API Node + Express + MySQL corregida para autenticar.

## Cómo se aplicó el material de estudio
### 1) Formularios en React
Se trabajó el concepto de formularios para capturar datos del usuario, validar campos y enviar la información al login o al registro.

### 2) React Hook Form
Se implementaron los formularios de `Login.jsx` y `Registro.jsx` con `react-hook-form` para:
- registrar inputs
- validar correo
- validar longitud mínima de contraseña
- mostrar errores debajo de cada campo
- manejar el submit de forma más limpia

### 3) Ejercicio de login
Se resolvieron dos niveles:
- **4.5**: login con `LocalStorage`
- **5.0**: login contra la API backend real

## Flujo de prueba recomendado
### Backend
1. Entrar a `backend-redsocial`
2. Ejecutar `npm install`
3. Ejecutar `npm run init-db`
4. Ejecutar `npm run dev`

### Frontend
1. Entrar a `frontend-redsocial`
2. Ejecutar `npm install`
3. Crear archivo `.env` con:

```env
VITE_AUTH_MODE=api
VITE_API_URL=http://localhost:3000/api
VITE_LOGIN_ENDPOINT=/auth/login
VITE_REGISTER_ENDPOINT=/auth/register
```

4. Ejecutar `npm run dev`

## Flujo funcional
1. Registrar usuario en `/registro`
2. Ir a `/login`
3. Iniciar sesión
4. Entrar a `/perfil`
5. Probar cierre de sesión

## Archivos más importantes
### Frontend
- `src/pages/Login.jsx`
- `src/pages/Registro.jsx`
- `src/services/authApi.js`
- `src/utils/auth.js`
- `src/components/ProtectedRoute.jsx`

### Backend
- `src/controllers/authController.js`
- `src/routes/auth.js`
- `src/config/init-db.js`

## Observación
Como el backend no devuelve JWT, la sesión queda persistida en `localStorage` tras un login exitoso con la API.
