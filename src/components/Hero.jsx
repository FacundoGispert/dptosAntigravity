import React from 'react';
import { Calendar } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="container hero-content animate-fade-in">
        <span className="hero-badge">Alojamiento Premium en Mendoza</span>
        <h1 className="hero-title">Tu refugio en<br/>pleno centro</h1>
        <p className="hero-subtitle">
          Descubre el confort y la mejor ubicación en el corazón de Mendoza.
          A pasos de la Plaza Independencia y las mejores atracciones de la ciudad.
        </p>
        <a href="#apartments" className="btn btn-primary hero-btn">
          <Calendar size={20} />
          Ver Disponibilidad
        </a>
      </div>
    </section>
  );
};

export default Hero;
