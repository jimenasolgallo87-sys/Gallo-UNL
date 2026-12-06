import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ProductoCard.css';

export function ProductoCard({ producto }) {
  const navigate = useNavigate();

  // Función para formatear el precio en pesos argentinos con separador de miles
  const formatearPrecio = (precio) => {
    return new Intl.NumberFormat('es-AR').format(precio);
  };

  return (
    <div className="producto-card">
      <img
        className="producto-imagen"
        src={producto.imagen}
        alt={`Ilustración de ${producto.nombre}`}
        loading="lazy"
      />
      <h3>{producto.nombre}</h3>
      <p className="descripcion-corta">{producto.descripcion}</p>
      <div className="precio-contenedor">
        <span className="bandera">🇦🇷</span>
        <span className="precio">${formatearPrecio(producto.precio)} ARS</span>
      </div>
      <button 
        className="btn-detalle" 
        onClick={() => navigate(`/producto/${producto.id}`)}
      >
        Ver Detalle
      </button>
    </div>
  );
}