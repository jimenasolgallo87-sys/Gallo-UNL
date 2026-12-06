# TP2 - TiendaSimple

## Enlaces de entrega

- Frontend publicado: https://gallo-unl.netlify.app/
- Endpoint del backend: https://gallo-unl.onrender.com/api/productos
- Repositorio GitHub: **https://github.com/jimenasolgallo87-sys/Gallo-UNL**
- Tablero Kanban público: https://github.com/users/jimenasolgallo87-sys/projects/1/views/1?layout_template=board

> Reemplazar los campos entre corchetes una vez creados y publicados los servicios.

## Ejecución local

Requisitos: Node.js 20 o superior y npm.

1. En una terminal, iniciar el backend:

   ```bash
   cd backend
   npm install
   npm run dev
   ```

   El endpoint queda disponible en `http://localhost:3001/api/productos`.

2. En otra terminal, desde la raíz del proyecto:

   ```bash
   npm install
   npm run dev
   ```

   Abrir la URL que muestra Vite. El proxy de desarrollo conecta `/api` con el backend local.

## Docker

Desde la raíz del proyecto:

```bash
docker build -t tienda-simple-backend ./backend
docker run --rm -p 3001:3001 tienda-simple-backend
```

El endpoint queda disponible en `http://localhost:3001/api/productos`. Para restringir CORS en producción, configurar `FRONTEND_ORIGIN` con el origen público del frontend.

## Despliegue e integración continua

- **Backend en Render:** crear un Blueprint usando `render.yaml` o crear un Web Service Docker con raíz `backend`. Configurar `FRONTEND_ORIGIN` con el origen de Netlify/Vercel. Render puede desplegar automáticamente los cambios de `main`.
- **Frontend en Netlify:** conectar el repositorio, usar `npm run build` y publicar `dist`. Definir la variable de entorno `VITE_API_URL` como la URL completa del backend terminada en `/api/productos` y volver a desplegar.
- **GitHub Actions:** `.github/workflows/build-backend.yml` construye la imagen Docker en cada push a `main`. El pipeline construye la imagen, pero no la publica en un registry.
- La rama `feature/backend-y-despliegue` ya fue unida a `main` mediante un merge commit en GitHub. Falta crear el tablero Kanban público.

## Kanban sugerido

Crear en Trello o GitHub Projects las columnas **Pendiente**, **En progreso** y **Finalizada**, y distribuir al menos estas tareas:

| Tarea | Estado sugerido |
|---|---|
| Crear endpoint de productos en el backend | Finalizada |
| Conectar el catálogo del frontend con el endpoint | Finalizada |
| Crear Dockerfile y validar la imagen | Finalizada |
| Configurar GitHub Actions y unir la rama de feature a `main` | Finalizada |
| Crear tablero Kanban público con tareas y estados | Pendiente |
| Publicar backend y frontend, y verificar la integración | Pendiente |
| Completar README y preparar el ZIP de entrega | En progreso (faltan los enlaces de publicación y del tablero) |
