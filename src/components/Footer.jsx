import React from 'react';
import { Home, Phone, Mail, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <div className="footer-logo">
            <Home className="logo-icon" />
            <span>MendozaCentro</span>
          </div>
          <p className="footer-desc">
            Alojamiento de primer nivel en el corazón de Mendoza, con todas las comodidades que necesitas para un viaje inolvidable.
          </p>
        </div>
        
        <div className="footer-links">
          <div className="footer-section">
            <h4 className="footer-title">Contacto</h4>
            <ul className="footer-list">
              <li>
                <Phone size={16} />
                <span>+54 9 261 485 5050</span>
              </li>
              <li>
                <MapPin size={16} />
                <span>Centro de Mendoza, Mendoza, Argentina</span>
              </li>
              <li>
                <Mail size={16} />
                <span>reservas@mendozacentro.com.ar</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container text-center">
          <p>&copy; {new Date().getFullYear()} MendozaCentro. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
