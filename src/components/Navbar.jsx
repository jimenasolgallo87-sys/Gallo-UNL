import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

export function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h1>Tienda Simple Amor</h1>
        <span className="tagline">Juguetes Didácticos</span>
      </div>
      <div className="navbar-links">
        <Link to="/" className="nav-link">Catálogo</Link>
      </div>
    </nav>
  );
}