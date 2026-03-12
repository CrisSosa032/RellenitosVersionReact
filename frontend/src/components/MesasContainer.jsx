import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Mesa from './Mesa';
import Modal from './Modal';
import '../App.css'; 
import ModalPedido from './ModalPedido';

const MesasContainer = () => {
  // --- ESTADOS ---
  const [mesas, setMesas] = useState([]);
  const [mostrarModal, setMostrarModal] = useState(false);
  const [mostrarModalPedido, setMostrarModalPedido] = useState(false);
  const [mesaSeleccionada, setMesaSeleccionada] = useState(null);

  // --- EFECTOS ---
  useEffect(() => {
    fetchMesas();
  }, []);

  // --- FUNCIONES DE DATOS ---
  const fetchMesas = async () => {
    try {
      const res = await axios.get('http://localhost:3000/api/mesas');
      setMesas(res.data);
    } catch (err) {
      console.error("Error al traer mesas:", err);
    }
  };

  const handleToggleEstado = async (id, estadoActual) => {
    const nuevoEstado = estadoActual ? 0 : 1;
    try {
      await axios.put('http://localhost:3000/api/mesas/toggle', {
        id: id,
        nuevoEstado: nuevoEstado
      });
      fetchMesas(); // Refrescamos la lista para ver el cambio de color
    } catch (err) {
      console.error("Error al cambiar estado:", err);
    }
  };

  // --- FUNCIONES DE INTERFAZ (MODAL) ---
  const abrirConfirmacion = (mesa) => {
    setMesaSeleccionada(mesa);
    setMostrarModal(true);
  };


  const confirmarAccion = async () => {
    if (mesaSeleccionada) {
      // 1. Cambiamos el estado en la DB (Pasa a Rojo/Ocupada)
      await handleToggleEstado(mesaSeleccionada.Id, mesaSeleccionada.Estado);
      
      // 2. Cerramos el modal de pregunta
      setMostrarModal(false);
      
      // 3. Abrimos el modal de carga de pedido
      setMostrarModalPedido(true);
    }
  };

  // --- RENDERIZADO ---
  return (
    <div className="dashboard-mesas">
      <h2>Estado del Salón</h2>
      
      <div className="grid-mesas">
        {mesas.map((m) => (
          <Mesa 
            key={m.Id} 
            numero={m.NumeroMesa} 
            estado={m.Estado} 
            onClick={() => abrirConfirmacion(m)} 
          />
        ))}
      </div>

      <Modal 
        mostrar={mostrarModal}
        titulo="Atención"
        mensaje={`¿Desea cambiar el estado de la mesa ${mesaSeleccionada?.NumeroMesa}?`}
        onConfirmar={confirmarAccion}
        onCancelar={() => setMostrarModal(false)}
      />

      <ModalPedido 
        mesa={mesaSeleccionada}
        isOpen={mostrarModalPedido}
        onClose={() => setMostrarModalPedido(false)}
      />
    </div>
  );
};

export default MesasContainer;