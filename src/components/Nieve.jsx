import { useState } from 'react';

// Nieve.jsx: botón que activa y para una nevada de copos y patitas
// Recibe por props la cantidad de copos que caen
const simbolos = ['❄️', '🐾', '❄️', '🐱'];

export default function Nieve({ cantidad }) {
  // Lista de copos: si está vacía, no hay nevada
  const [copos, setCopos] = useState([]);

  function alternar() {
    // Si ya está nevando, se para
    if (copos.length > 0) {
      setCopos([]);
      return;
    }

    // Si no, se crean los copos con posiciones y velocidades al azar
    const nuevos = [];
    for (let i = 0; i < cantidad; i++) {
      nuevos.push({
        id: i,
        simbolo: simbolos[i % simbolos.length],
        izquierda: Math.random() * 100,
        duracion: 6 + Math.random() * 6,
        retraso: Math.random() * 6,
        tamano: 1 + Math.random(),
      });
    }
    setCopos(nuevos);
  }

  return (
    <>
      <button className="boton-nieve" onClick={alternar}>
        {copos.length > 0 ? 'Parar la nevada' : '❄️ Activar nevada'}
      </button>

      {copos.length > 0 && (
        <div className="nieve">
          {copos.map((copo) => (
            <span
              key={copo.id}
              className="copo"
              style={{
                left: copo.izquierda + '%',
                animationDuration: copo.duracion + 's',
                animationDelay: '-' + copo.retraso + 's',
                fontSize: copo.tamano + 'rem',
              }}
            >
              {copo.simbolo}
            </span>
          ))}
        </div>
      )}
    </>
  );
}