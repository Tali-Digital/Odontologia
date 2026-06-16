import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    // Verificar estado inicial
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav style={{
      position: 'fixed',
      width: '100%',
      top: 0,
      zIndex: 1000,
      background: scrolled ? 'rgba(15, 23, 42, 0.85)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.05)' : '1px solid transparent',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: scrolled ? '0.8rem 2rem' : '1.8rem 2rem',
        transition: 'padding 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
      }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center' }}>
          <img 
            src="/logo-branca.png" 
            alt="Talí Odontologia Logo" 
            style={{ 
              height: scrolled ? '40px' : '50px', 
              width: 'auto',
              transition: 'height 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
            }} 
          />
        </Link>
        <div className="nav-links" style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          <Link to="/" style={{ fontWeight: '600' }}>Home</Link>
          <Link to="/serviços" style={{ fontWeight: '600' }}>Serviços</Link>
          <a href="/#resultados" style={{ fontWeight: '600' }}>Resultados</a>
          <a href="/#equipe" style={{ fontWeight: '600' }}>Equipe</a>
        </div>
        <a href="https://wa.me/5500000000000" target="_blank" rel="noreferrer" className="hero-outline-btn" style={{
           padding: scrolled ? '0.6rem 1.8rem' : '0.8rem 2rem',
           fontSize: scrolled ? '0.95rem' : '1rem',
           transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
        }}>Falar com Consultor</a>
      </div>
    </nav>
  );
}

export default Navbar;
