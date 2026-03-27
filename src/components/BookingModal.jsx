import React, { useState } from 'react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { X, Calendar as CalendarIcon, Users, User, Phone } from 'lucide-react';
import './BookingModal.css';

const BookingModal = ({ apartment, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    checkIn: '',
    checkOut: '',
    guests: 1
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleBackdropClick = (e) => {
    if (e.target.classList.contains('modal-overlay')) {
      onClose();
    }
  };

  const WHATSAPP_NUMBER = "5492614855050";

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const { name, checkIn, checkOut, guests } = formData;
    
    // Format dates if they exist
    let formattedCheckIn = checkIn;
    let formattedCheckOut = checkOut;
    
    try {
      if (checkIn) formattedCheckIn = format(new Date(checkIn + "T00:00:00"), 'dd/MMM/yyyy', { locale: es });
      if (checkOut) formattedCheckOut = format(new Date(checkOut + "T00:00:00"), 'dd/MMM/yyyy', { locale: es });
    } catch(e) {}

    const text = `¡Hola! Me interesa hospedarme en ${apartment.name} (${apartment.unit}).

*Detalles de mi solicitud:*
-👤 Nombre: ${name}
-📅 Ingreso: ${formattedCheckIn}
-📅 Salida: ${formattedCheckOut}
-👥 Huéspedes: ${guests}

Quisiera consultar disponibilidad y tarifas. ¡Gracias!`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;
    
    window.open(whatsappUrl, '_blank');
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleBackdropClick}>
      <div className="modal-content animate-fade-in">
        <button className="modal-close" onClick={onClose} aria-label="Cerrar modal">
          <X size={24} />
        </button>
        
        <div className="modal-header">
          <h2 className="modal-title">Consultar Disponibilidad</h2>
          <p className="modal-subtitle">{apartment.unit}</p>
        </div>
        
        <form onSubmit={handleSubmit} className="booking-form">
          <div className="form-group">
            <label htmlFor="name" className="form-label">
              <User size={16} /> Tu Nombre
            </label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              className="form-input" 
              required 
              value={formData.name}
              onChange={handleChange}
              placeholder="Ej: Juan Pérez"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="checkIn" className="form-label">
                <CalendarIcon size={16} /> Fecha de Ingreso
              </label>
              <input 
                type="date" 
                id="checkIn" 
                name="checkIn" 
                className="form-input" 
                required 
                min={new Date().toISOString().split('T')[0]}
                value={formData.checkIn}
                onChange={handleChange}
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="checkOut" className="form-label">
                <CalendarIcon size={16} /> Fecha de Salida
              </label>
              <input 
                type="date" 
                id="checkOut" 
                name="checkOut" 
                className="form-input" 
                required 
                min={formData.checkIn || new Date().toISOString().split('T')[0]}
                value={formData.checkOut}
                onChange={handleChange}
              />
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="guests" className="form-label">
              <Users size={16} /> Cantidad de Huéspedes
            </label>
            <select 
              id="guests" 
              name="guests" 
              className="form-input"
              value={formData.guests}
              onChange={handleChange}
            >
              {[...Array(apartment.maxGuests)].map((_, i) => (
                <option key={i+1} value={i+1}>{i+1} {i === 0 ? 'Huésped' : 'Huéspedes'}</option>
              ))}
            </select>
          </div>
          
          <div className="modal-footer">
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-whatsapp">
              <Phone size={18} />
              Enviar por WhatsApp
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;
