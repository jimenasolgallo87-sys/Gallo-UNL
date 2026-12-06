import { createServer } from 'node:http';

const productos = [
  {
    id: 1,
    nombre: 'Bloques de madera apilables',
    precio: 14500,
    imagen: '/images/bloques-madera.svg',
    descripcion: 'Bloques de madera natural para propiciar el desarrollo motriz y la coordinación óculo-manual.',
    detalles: 'Fabricados en madera de pino estacionada, libres de tóxicos. Contiene 24 piezas de diferentes formas geométricas para estimular la creatividad, el razonamiento espacial y la motricidad fina en niños a partir de los 3 años.',
  },
  {
    id: 2,
    nombre: 'Encastre geométrico sensorial',
    precio: 9800,
    imagen: '/images/encastre-geometrico.svg',
    descripcion: 'Tablero de madera con piezas encajables para el reconocimiento de formas y colores.',
    detalles: 'Ideal para el desarrollo cognitivo temprano. Permite trabajar la discriminación visual, la atención sostenida y la resolución de problemas mediante el ensayo y error.',
  },
  {
    id: 3,
    nombre: 'Ábaco didáctico de colores',
    precio: 12200,
    imagen: '/images/abaco-colores.svg',
    descripcion: 'Estructura de madera con cuentas deslizantes para iniciar el pensamiento lógico-matemático.',
    detalles: 'Excelente recurso para el conteo inicial, la asociación de cantidades con números y las primeras nociones de suma y resta de manera lúdica y manipulativa.',
  },
  {
    id: 4,
    nombre: 'Juego de memoria didáctico (Memotest)',
    precio: 7500,
    imagen: '/images/memotest.svg',
    descripcion: 'Cartas de madera ilustradas con animales autóctonos para potenciar la memoria visual y la concentración.',
    detalles: 'Contiene 20 piezas (10 pares) ilustradas con serigrafía ecológica. Favorece la atención selectiva, la agilidad mental y el conocimiento de la fauna local.',
  },
  {
    id: 5,
    nombre: 'Torre de hanoi didáctica',
    precio: 11000,
    imagen: '/images/torre-hanoi.svg',
    descripcion: 'Rompecabezas matemático de discos graduados para desarrollar la planificación y la estrategia.',
    detalles: 'Desafío clásico de ingenio que promueve el pensamiento lógico, la paciencia y la secuenciación de pasos en niñas y niños en etapa escolar.',
  },
];

const allowedOrigins = (process.env.FRONTEND_ORIGIN || '*')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const server = createServer((request, response) => {
  const requestUrl = new URL(request.url, `http://${request.headers.host}`);
  const origin = request.headers.origin;
  const originAllowed = !origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin);

  if (requestUrl.pathname !== '/api/productos') {
    response.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
    response.end(JSON.stringify({ error: 'Endpoint no encontrado.' }));
    return;
  }

  if (!originAllowed) {
    response.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
    response.end(JSON.stringify({ error: 'Origen no permitido.' }));
    return;
  }

  const corsHeaders = origin
    ? { 'Access-Control-Allow-Origin': allowedOrigins.includes('*') ? '*' : origin, Vary: 'Origin' }
    : {};

  if (request.method === 'OPTIONS') {
    response.writeHead(204, {
      ...corsHeaders,
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    response.end();
    return;
  }

  if (request.method !== 'GET') {
    response.writeHead(405, {
      ...corsHeaders,
      Allow: 'GET, OPTIONS',
      'Content-Type': 'application/json; charset=utf-8',
    });
    response.end(JSON.stringify({ error: 'Método no permitido.' }));
    return;
  }

  response.writeHead(200, {
    ...corsHeaders,
    'Content-Type': 'application/json; charset=utf-8',
  });
  response.end(JSON.stringify(productos));
});

const port = Number(process.env.PORT) || 3001;
server.listen(port, '0.0.0.0', () => {
  console.log(`Backend escuchando en el puerto ${port}`);
});
