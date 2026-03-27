import React from 'react';
import { MapPin, Star, Coffee } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container about-container">
        <div className="about-image-wrapper">
          <img 
            src="https://images.unsplash.com/photo-1544085311-11a028465b03?auto=format&fit=crop&q=80&w=800" 
            alt="Mendoza City" 
            className="about-image" 
          />
          <div className="about-badge">
            <Star className="star-icon" fill="currentColor" />
            <div className="badge-content">
              <span className="badge-score">10.0</span>
              <span className="badge-text">Puntaje Viajes de a Dos</span>
            </div>
          </div>
        </div>
        
        <div className="about-content">
          <h2 className="section-title">Ubicación Inmejorable</h2>
          <p className="about-text">
            Ubicado en el centro de Mendoza, a solo 13 minutos a pie del Centro de Congresos y Exposiciones “Gobernador Emilio Civit” y a 400 metros de la emblemática Plaza de la Independencia, ofrecemos el alojamiento ideal para tu estadía.
          </p>
          <ul className="about-features">
            <li>
              <MapPin className="feature-icon" />
              <div>
                <h4>Puntos de Interés Famosos</h4>
                <p>Cerca de Museo del Pasado Cuyano, Terminal de micros de Mendoza y Barrio Cívico.</p>
              </div>
            </li>
            <li>
              <Coffee className="feature-icon" />
              <div>
                <h4>Experiencia Completa</h4>
                <p>En las cercanías, podés hacer senderismo y disfrutar de la mejor gastronomía mendocina. Servicio de alquiler de autos disponible en el departamento.</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
