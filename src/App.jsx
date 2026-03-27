import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Apartments from './components/Apartments';
import BookingModal from './components/BookingModal';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedApartment, setSelectedApartment] = useState(null);

  const handleOpenModal = (apartment) => {
    setSelectedApartment(apartment);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedApartment(null);
  };

  return (
    <div className="app-container">
      <Navbar />
      <Hero />
      <div className="main-content">
        <About />
        <Apartments onBook={handleOpenModal} />
      </div>
      <Footer />
      
      {isModalOpen && (
        <BookingModal 
          apartment={selectedApartment} 
          onClose={handleCloseModal} 
        />
      )}
    </div>
  );
}

export default App;
