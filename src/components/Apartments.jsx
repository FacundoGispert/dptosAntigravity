import React from 'react';
import { Users } from 'lucide-react';
import { apartmentData } from '../data';
import './Apartments.css';

const Apartments = ({ onBook }) => {
  return (
    <section id="apartments" className="apartments-section">
      <div className="container">
        <div className="apartments-header text-center">
          <h2 className="section-title">Nuestras Unidades</h2>
          <p className="section-subtitle">Explora nuestras opciones de alojamiento, diseñadas para tu máximo confort.</p>
        </div>
        
        <div className="apartments-grid">
          {apartmentData.map((apartment) => (
            <div key={apartment.id} className="apartment-card group">
              <div className="apartment-image-container">
                <img src={apartment.image} alt={apartment.unit} className="apartment-image" />
                <div className="apartment-max-guests">
                  <Users size={16} />
                  <span>Hasta {apartment.maxGuests} personas</span>
                </div>
              </div>
              
              <div className="apartment-content">
                <h3 className="apartment-unit">{apartment.unit}</h3>
                <h4 className="apartment-name">{apartment.name}</h4>
                <p className="apartment-desc">{apartment.description}</p>
                
                <div className="apartment-features-grid">
                  {apartment.features.map((feature, idx) => {
                    const IconComponent = feature.icon;
                    return (
                      <div key={idx} className="feature-item">
                        <IconComponent size={18} className="feature-item-icon" />
                        <span>{feature.name}</span>
                      </div>
                    );
                  })}
                </div>
                
                <button 
                  className="btn btn-primary w-100 mt-4" 
                  onClick={() => onBook(apartment)}
                >
                  Consultar Disponibilidad
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Apartments;
