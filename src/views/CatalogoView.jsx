import React from 'react';
import { useEffect, useState } from 'react';
import { ProductoCard } from '../components/ProductoCard';
import './CatalogoView.css';

export function CatalogoView() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const apiUrl =
      import.meta.env.VITE_API_URL ||
      'https://gallo-unl.onrender.com/api/productos';

    async function cargarProductos() {
      setCargando(true);
      setError('');

      try {
        const respuesta = await fetch(apiUrl, { signal: controller.signal });
        if (!respuesta.ok) {
          throw new Error(`El servidor respondió con estado ${respuesta.status}.`);
        }

        const datos = await respuesta.json();
        if (!Array.isArray(datos)) {
          throw new Error('La respuesta del servidor no tiene el formato esperado.');
        }

        setProductos(datos);
      } catch (errorCarga) {
        if (errorCarga.name !== 'AbortError') {
          setError(errorCarga.message || 'No se pudieron cargar los productos.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setCargando(false);
        }
      }
    }

    cargarProductos();
    return () => controller.abort();
  }, [intento]);

  return (
    <div className="catalogo-container">
      <h2>Catálogo de Juguetes Didácticos</h2>
      <p className="subtitulo">Estimulando el aprendizaje y el desarrollo a través del juego.</p>
      {cargando && <p className="estado-catalogo" role="status">Cargando productos...</p>}
      {!cargando && error && (
        <div className="estado-catalogo error-catalogo" role="alert">
          <p>No se pudo cargar el catálogo: {error}</p>
          <button type="button" onClick={() => setIntento((actual) => actual + 1)}>
            Reintentar
          </button>
        </div>
      )}
      {!cargando && !error && productos.length === 0 && (
        <p className="estado-catalogo">No hay productos disponibles.</p>
      )}
      {!cargando && !error && productos.length > 0 && (
        <div className="grid-productos">
          {productos.map((prod) => (
            <ProductoCard key={prod.id} producto={prod} />
          ))}
        </div>
      )}
    </div>
  );
}