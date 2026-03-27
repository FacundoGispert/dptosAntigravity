import React, { useState, useEffect } from 'react';
import { Home } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-container">
        <a href="#" className="logo">
          <Home className="logo-icon" />
          <span>MendozaCentro</span>
        </a>
        <div className="nav-links">
          <a href="#about" className="nav-link">Ubicación</a>
          <a href="#apartments" className="nav-link">Departamentos</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
