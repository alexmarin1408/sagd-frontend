import React from 'react';

/**
 * Componente de Inicio (Dashboard) del sistema SAGD.
 * Esta página confirma que el login fue exitoso.
 */
function Home() {
  return (
    <div style={{ 
      padding: '50px', 
      textAlign: 'center', 
      backgroundColor: '#f4f7f6', 
      minHeight: '100vh',
      fontFamily: 'Arial, sans-serif' 
    }}>
      <h1 style={{ color: '#004a8c' }}>¡Bienvenidos al Sistema de Almacenamiento y Gestion De Datos (SAGD)!</h1>
      <p style={{ fontSize: '1.2rem', color: '#333' }}>
        Usted ha ingresado correctamente al panel de administración.
      </p>
      
      <div style={{ marginTop: '40px' }}>
        <button style={{ 
          padding: '10px 25px', 
          backgroundColor: '#004a8c', 
          color: 'white', 
          border: 'none', 
          borderRadius: '5px',
          cursor: 'pointer' 
        }}>
          Cerrar Sesión
        </button>
      </div>
    </div>
  );
}

export default Home;