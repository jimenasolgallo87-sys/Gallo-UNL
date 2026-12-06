import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { productos } from '../data/productos';
import './DetalleView.css';

export function DetalleView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const producto = productos.find((item) => item.id === Number.parseInt(id, 10));

  if (!producto) {
    return (
      <div className="error-container">
        <h3>Producto no encontrado</h3>
        <button type="button" onClick={() => navigate('/')}>
          Volver al catálogo
        </button>
      </div>
    );
  }

  const precio = new Intl.NumberFormat('es-AR').format(producto.precio);

  return (
    <section className="detalle-container">
      <button type="button" className="btn-volver" onClick={() => navigate('/')}>
        Volver al catálogo
      </button>
      <article className="detalle-card">
        <img
          className="detalle-imagen"
          src={producto.imagen}
          alt={`Ilustración de ${producto.nombre}`}
        />
        <h2>{producto.nombre}</h2>
        <p>{producto.descripcion}</p>
        <div className="precio-contenedor grande">
          <span aria-hidden="true">🇦🇷</span>
          <span>${precio} ARS</span>
        </div>
        <section className="seccion-info">
          <h4>Detalles del producto</h4>
          <p>{producto.detalles}</p>
        </section>
      </article>
    </section>
  );
}
