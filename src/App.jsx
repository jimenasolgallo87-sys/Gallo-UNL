import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { CatalogoView } from './views/CatalogoView';
import { DetalleView } from './views/DetalleView';
import './App.css';

export function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<CatalogoView />} />
            <Route path="/producto/:id" element={<DetalleView />} />
          </Routes>
        </main>
        <footer className="site-footer">
          <p>TP Tecnologías Web - Jimena Gallo</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;