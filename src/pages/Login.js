import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
function Login() {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Iniciando sesión...");
    navigate("/home");
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Barra de Navegación (Navbar) */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 50px', backgroundColor: 'white', borderBottom: '1px solid #ddd' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {/* Cambia la línea 18 por esta */}
<img 
  src="/logo iglesia.png" 
  alt="Logo Iglesia Emanuel" 
  style={{ height: '80px', width: 'auto' }} 
/>
          <span style={{ cursor: 'pointer' }}>Inicio</span>
          <span style={{ cursor: 'pointer' }}>Servicios</span>
          <span style={{ cursor: 'pointer' }}>Sobre nosotros</span>
        </div>
        <button style={{ padding: '8px 20px', backgroundColor: 'transparent', border: '1px solid #0056b3', color: '#0056b3', borderRadius: '5px', cursor: 'pointer' }}>
          Ingresar
        </button>
      </nav>

      {/* Contenedor Principal Azul */}
      <div style={{ flex: 1, backgroundColor: '#004a8c', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        
        {/* Tarjeta Blanca de Login */}
        <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '8px', width: '400px', boxShadow: '0 10px 25px rgba(0,0,0,0.2)' }}>
          <h2 style={{ marginBottom: '20px', fontSize: '24px', color: '#333' }}>Inicio de sesión</h2>
          
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', color: '#666' }}>Correo electrónico</label>
              <input 
                type="email" 
                placeholder="ejemplo@correo.com"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
              />
            </div>

            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', color: '#666' }}>Contraseña</label>
              <input 
                type="password" 
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
              />
            </div>

            <div style={{ marginBottom: '20px', fontSize: '14px' }}>
              <input type="checkbox" id="remember" /> <label htmlFor="remember" style={{ color: '#666' }}>Recordar contraseña</label>
            </div>

            <button type="submit" style={{ width: '100%', padding: '12px', backgroundColor: '#f0f0f0', border: '1px solid #ccc', color: '#333', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', marginBottom: '15px' }}>
              Iniciar sesión
            </button>

            <div style={{ textAlign: 'center' }}>
              <a href="#" style={{ color: '#0056b3', textDecoration: 'none', fontSize: '14px' }}>Regístrese aquí</a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;