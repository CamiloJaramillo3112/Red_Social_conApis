# Instalacion limpia en Windows

Si al ejecutar `npm i` sale un error como `ETIMEDOUT` o intenta descargar paquetes desde una URL interna, haz esto:

## Frontend
1. Abre PowerShell dentro de `frontend-redsocial`
2. Ejecuta:

```powershell
rd /s /q node_modules
if (Test-Path package-lock.json) { del package-lock.json }
npm cache clean --force
npm config set registry https://registry.npmjs.org/
npm install
```

3. Luego inicia:

```powershell
npm run dev
```

## Backend
1. Abre otra terminal dentro de `backend-redsocial`
2. Ejecuta:

```powershell
rd /s /q node_modules
if (Test-Path package-lock.json) { del package-lock.json }
npm cache clean --force
npm config set registry https://registry.npmjs.org/
npm install
npm run init-db
npm run dev
```

## Nota
Este proyecto ya incluye un archivo `.npmrc` que fuerza el uso del registro publico de npm.
