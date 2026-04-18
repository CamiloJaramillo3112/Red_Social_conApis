# Login conectado al backend real

## Endpoints detectados en tu backend
- POST `/api/auth/register`
- POST `/api/auth/login`

## Campos que exige la API
### Registro
```json
{
  "nombre": "Estudiante CESDE",
  "email": "alumno@cesde.edu.co",
  "contrasena": "claveSegura123",
  "fecha_nacimiento": "2000-05-15",
  "genero": "Hombre"
}
```

### Login
```json
{
  "email": "alumno@cesde.edu.co",
  "contrasena": "claveSegura123"
}
```

## Respuesta del login
```json
{
  "msg": "Inicio de sesión exitoso",
  "usuario": {
    "id": 1,
    "nombre": "Estudiante CESDE",
    "email": "alumno@cesde.edu.co"
  }
}
```

## Importante
Tu backend actual **no devuelve JWT/token**. Por eso el frontend guarda la sesión del usuario en `localStorage`, usando los datos devueltos por la API.

## Archivo `.env`
Crea un archivo `.env` en la raíz del frontend con esto:

```env
VITE_AUTH_MODE=api
VITE_API_URL=http://localhost:3000/api
VITE_LOGIN_ENDPOINT=/auth/login
VITE_REGISTER_ENDPOINT=/auth/register
```

## Cómo correr backend
1. Entra a la carpeta del backend.
2. Ejecuta `npm install`
3. Ejecuta `npm run init-db`
4. Ejecuta `npm run dev`

## Cómo correr frontend
1. Entra a la carpeta del frontend.
2. Ejecuta `npm install`
3. Ejecuta `npm run dev`

## Flujo correcto
1. Regístrate en `/registro`
2. El sistema te envía a `/login`
3. Inicia sesión con el mismo correo y contraseña
4. Entra a `/perfil`
