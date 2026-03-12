import React from 'react';

const Mesa = ({ numero, estado, onClick }) => {
  // Definimos el estilo basado en el estado (0 = Libre, 1 = Ocupada)
  const mesaEstilo = estado ? 'mesa ocupada' : 'mesa libre';

  return (
    <div className={mesaEstilo} onClick={onClick}>
      <div className="mesa-circulo">
        <span>{numero}</span>
      </div>
      <p>{estado ? 'Ocupada' : 'Libre'}</p>
    </div>
  );
};

export default Mesa;