# Mi Boleta - Frontend

Frontend de administración de boletas construido con Next.js, React, TypeScript y Tailwind CSS.

## Requisitos

- Node.js (versión 18 o superior)
- npm

## Instalación

1. Navega al directorio del proyecto:
   ```
   cd "c:\Users\Henry\Downloads\frontend api"
   ```

2. Instala las dependencias:
   ```
   npm install
   ```

## Ejecución

Para iniciar el servidor de desarrollo:
```
npm run dev
```

El proyecto estará disponible en `http://localhost:3000`

## Build para Producción

Para compilar el proyecto:
```
npm run build
```

Para iniciar el servidor de producción:
```
npm start
```

## Lint

Para validar el código:
```
npm run lint
```

## Estructura del Proyecto

- `src/app/` - Páginas principales (login, register, dashboard, admin)
- `src/components/` - Componentes reutilizables (Button, Input, Alert, etc)
- `src/api/` - Cliente HTTP con Axios
- `src/context/` - Context API para autenticación
- `src/lib/` - Tipos TypeScript

## Notas

El frontend requiere conexión a la API REST en `https://mi-boleta-api-y9dv.onrender.com/api/v1` para funcionar correctamente.
