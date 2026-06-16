import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
      <div className={`container tali-navbar-inner ${scrolled ? 'scrolled' : ''}`} style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        transition: 'padding 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
      }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center' }}>
          <img
            src="/logo-branca.png"
            alt="Talí Odontologia Logo"
            className="tali-navbar-logo"
            style={{
              height: scrolled ? '40px' : '50px',
              width: 'auto',
              transition: 'height 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
          />
        </Link>
        <div className="nav-links desktop-only" style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          <Link to="/" style={{ fontWeight: '600' }}>Home</Link>
          <Link to="/serviços" style={{ fontWeight: '600' }}>Serviços</Link>
          <a href="/#resultados" style={{ fontWeight: '600' }}>Resultados</a>
          <a href="/#equipe" style={{ fontWeight: '600' }}>Equipe</a>
        </div>
        <a href="https://wa.me/5500000000000" target="_blank" rel="noreferrer" className="hero-outline-btn desktop-only" style={{
          padding: scrolled ? '0.6rem 1.8rem' : '0.8rem 2rem',
          fontSize: scrolled ? '0.95rem' : '1rem',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
        }}>Falar com Consultor</a>

        {/* Mobile Menu Toggle */}
        <button
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '1.8rem', display: 'none', cursor: 'pointer' }}
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu Content */}
      {mobileMenuOpen && (
        <div className="mobile-menu" style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          width: '100%',
          background: 'var(--bg-dark)',
          padding: '1rem 2rem 2rem 2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.2rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
        }}>
          <Link to="/" onClick={() => setMobileMenuOpen(false)} style={{ padding: '0.5rem 0', fontWeight: '600', fontSize: '1.1rem' }}>Home</Link>
          <Link to="/serviços" onClick={() => setMobileMenuOpen(false)} style={{ padding: '0.5rem 0', fontWeight: '600', fontSize: '1.1rem' }}>Serviços</Link>
          <a href="/#resultados" onClick={() => setMobileMenuOpen(false)} style={{ padding: '0.5rem 0', fontWeight: '600', fontSize: '1.1rem' }}>Resultados</a>
          <a href="/#equipe" onClick={() => setMobileMenuOpen(false)} style={{ padding: '0.5rem 0', fontWeight: '600', fontSize: '1.1rem' }}>Equipe</a>
          <a href="https://wa.me/5500000000000" target="_blank" rel="noreferrer" className="tali-cta-button" style={{
            marginTop: '1rem',
            padding: '12px 24px',
            fontSize: '15px',
            width: '100%',
            textAlign: 'center'
          }}>
            Falar com Consultor
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
