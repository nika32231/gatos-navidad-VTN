import { useState, useEffect } from 'react';

// Contador.jsx: cuenta los días que faltan hasta Navidad
// Recibe la fecha como prop, con formato "2026-12-25"
export default function Contador({ fecha }) {
  const [dias, setDias] = useState(null);

  // Se calcula al cargar el componente en el navegador
  useEffect(() => {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const navidad = new Date(fecha + 'T00:00:00');
    const resta = navidad - hoy;
    setDias(Math.round(resta / (1000 * 60 * 60 * 24)));
  }, [fecha]);

  // Estilos del contador
  const caja = {
    background: 'var(--verde)',
    color: 'var(--crema)',
    borderRadius: '1rem',
    padding: '2rem 1rem',
    textAlign: 'center',
    maxWidth: '640px',
    margin: '0 auto',
  };

  const numero = {
    fontSize: 'clamp(3rem, 12vw, 5rem)',
    fontWeight: 'bold',
    lineHeight: 1,
  };

  // Mientras no se haya calculado, no mostramos nada
  if (dias === null) {
    return null;
  }

  return (
    <div style={caja}>
      {dias > 0 && (
        <>
          <div style={numero}>{dias}</div>
          <p>{dias === 1 ? 'día' : 'días'} para que Santa Claws llegue 🐱🎅</p>
        </>
      )}
      {dias === 0 && <p style={numero}>¡Hoy es Navidad! 🎁</p>}
      {dias < 0 && <p>¡La Navidad ya pasó, pero los gatos siguen aquí! 🐾</p>}
    </div>
  );
}