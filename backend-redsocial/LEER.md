# Backend RedSocial listo para el login con React

## Qué se corrigió
- Se agregó el script `npm run init-db`.
- Se corrigió la estructura de la tabla `usuarios` para incluir:
  - `fecha_nacimiento`
  - `genero`
- Se dejó compatible con el frontend actualizado.

## Endpoints de autenticación
- `POST /api/auth/register`
- `POST /api/auth/login`

## Body para registro
```json
{
  "nombre": "Estudiante",
  "email": "estudiante@email.com",
  "contrasena": "1234",
  "fecha_nacimiento": "2000-05-15",
  "genero": "Otro"
}
```

## Body para login
```json
{
  "email": "estudiante@email.com",
  "contrasena": "1234"
}
```

## Requisitos
1. Tener Node.js instalado.
2. Tener MySQL/XAMPP activo.
3. Revisar `.env` con tus credenciales:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=red_social_db
```

## Cómo correr el backend
1. `npm install`
2. `npm run init-db`
3. `npm run dev`

## Respuesta del login
```json
{
  "msg": "Inicio de sesión exitoso",
  "usuario": {
    "id": 1,
    "nombre": "Estudiante",
    "email": "estudiante@email.com"
  }
}
```

## Nota
Este backend no genera JWT. Por eso el frontend guarda la sesión en `localStorage` después de autenticar correctamente con la API.
