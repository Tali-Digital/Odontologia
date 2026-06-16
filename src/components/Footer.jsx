import React from 'react';

function Footer() {
  return (
    <footer style={{ padding: '4rem 0', borderTop: '1px solid var(--glass-border)' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <img src="/logo-branca.png" alt="Talí Odontologia Logo" style={{ height: '40px', width: 'auto', marginBottom: '1rem' }} />
          <p style={{ fontSize: '0.9rem' }}>© 2026 Talí Odontologia. Todos os direitos reservados.</p>
        </div>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <a href="#">Instagram</a>
          <a href="#">LinkedIn</a>
          <a href="#">WhatsApp</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
