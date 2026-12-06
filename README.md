# TiendaSimple - TP2 (Gallo)

## Enlaces de entrega

- Frontend publicado: https://gallo-unl.netlify.app/
- Endpoint del backend: https://gallo-unl.onrender.com/api/productos
- Repositorio GitHub: https://github.com/jimenasolgallo87-sys/Gallo-UNL
- Tablero Kanban público: https://github.com/users/jimenasolgallo87-sys/projects/1/views/1?layout_template=board

## Requisitos

- Node.js 20 o superior y npm
- Docker Desktop para ejecutar el backend en un contenedor

## Ejecución local

Iniciar el backend desde una terminal:

```bash
cd backend
npm install
npm run dev
```

El endpoint queda disponible en `http://localhost:3001/api/productos`.

En otra terminal, desde la raíz del proyecto, iniciar el frontend:

```bash
npm install
npm run dev
```

Abrir la dirección que muestra Vite. El proxy de desarrollo conecta `/api` con el backend local.

## Docker

Desde la raíz del proyecto:

```bash
docker build -t tienda-simple-backend ./backend
docker run --rm -p 3001:3001 tienda-simple-backend
```

El endpoint queda disponible en `http://localhost:3001/api/productos`.

## Despliegue e integración continua

- **Render:** conectar el repositorio y desplegar el servicio Docker con raíz `backend` (o usar `render.yaml`). Configurar `FRONTEND_ORIGIN` con el origen público de Netlify.
- **Netlify:** conectar el repositorio, usar `npm run build`, publicar `dist` y definir `VITE_API_URL` como la URL completa de Render terminada en `/api/productos`.
- **GitHub Actions:** `.github/workflows/build-backend.yml` construye la imagen Docker en cada push a `main`. El workflow valida la construcción, pero no publica la imagen en un registry.

Completar los enlaces de frontend, backend y tablero una vez que esos servicios estén publicados.
