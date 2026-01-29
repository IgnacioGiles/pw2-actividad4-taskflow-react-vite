import React from 'react';

function Footer() {
  return (
    <footer style={{
      backgroundColor: '#1e293b',
      color: 'white',
      padding: '20px',
      textAlign: 'center',
      marginTop: 'auto',
      width: '100%'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <p>&copy; {new Date().getFullYear()} TaskFlow App. Todos los derechos reservados.</p>
        <p>Creado por Ignacio Giles</p>
        
        <div style={{ marginTop: '10px' }}>
         
        </div>
        
        <div style={{ marginTop: '15px' }}>
          <span style={{ margin: '0 10px' }}>📧 ignaciogilesarauz@gmail.com</span>
          <span style={{ margin: '0 10px' }}>📱 +591 69073636</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;