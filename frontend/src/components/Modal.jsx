import React from 'react';
import '../App.css'; // Usaremos el mismo CSS para los estilos del modal

const Modal = ({ mostrar, titulo, mensaje, onConfirmar, onCancelar }) => {
  if (!mostrar) return null; // Si no debe mostrarse, no dibuja nada

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>{titulo}</h3>
        <p>{mensaje}</p>
        <div className="modal-actions">
          <button className="btn-confirmar" onClick={onConfirmar}>Sí, cargar</button>
          <button className="btn-cancelar" onClick={onCancelar}>No, volver</button>
        </div>
      </div>
    </div>
  );
};

export default Modal;