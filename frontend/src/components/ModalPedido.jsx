import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../estilos/ModalPedidos.css'

const ModalPedido = ({ mesa, isOpen, onClose }) => {
  const [menu, setMenu] = useState({ categorias: [], productos: [] });
  const [vista, setVista] = useState('categorias'); // 'categorias' o 'productos'
  const [catSeleccionada, setCatSeleccionada] = useState(null);
  const [detalle, setDetalle] = useState("");
  const [total, setTotal] = useState(0);

  // Cargamos el menú cada vez que se abre el modal
  useEffect(() => {
    if (isOpen) {
      const cargarDatos = async () => {
        try {
          const res = await axios.get('http://localhost:3000/api/menu-completo');
          setMenu(res.data);
        } catch (err) {
          console.error("Error cargando menú", err);
        }
      };
      cargarDatos();
    } else {
      // Limpiamos todo al cerrar para el próximo pedido
      setVista('categorias');
      setDetalle("");
      setTotal(0);
    }
  }, [isOpen]);

  const agregarAlPedido = (producto) => {
    setDetalle(prev => prev + `1x ${producto.Nombre} - $${producto.Precio}\n`);
    setTotal(prev => prev + producto.Precio);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-pedido-content">
        
        {/* CABECERA */}
        <div className="modal-header-pedido">
          {vista === 'productos' && (
            <button className="btn-volver" onClick={() => setVista('categorias')}>← Categorías</button>
          )}
          <h3>Mesa {mesa?.NumeroMesa}</h3>
          <button className="btn-cerrar-x" onClick={onClose}>X</button>
        </div>

        {/* CUERPO (LISTADO) */}
        <div className="modal-body-scroll">
          {vista === 'categorias' ? (
            <div className="grid-menu">
              {menu.categorias.map(cat => (
                <button key={cat.Id} className="btn-item" onClick={() => { setCatSeleccionada(cat.Id); setVista('productos'); }}>
                  {cat.Nombre}
                </button>
              ))}
            </div>
          ) : (
            <div className="grid-menu">
              {menu.productos
                .filter(p => p.CategoriaId === catSeleccionada)
                .map(prod => (
                  <button key={prod.Id} className="btn-item btn-producto" onClick={() => agregarAlPedido(prod)}>
                    {prod.Nombre} <br/> <span>${prod.Precio}</span>
                  </button>
                ))}
            </div>
          )}
        </div>

        {/* FOOTER (DETALLE Y TOTAL) */}
        <div className="modal-footer-azul">
          <p>Detalle del pedido:</p>
          <textarea 
            className="detalle-texto" 
            value={detalle} 
            readOnly 
            placeholder="Aquí aparecerán los productos seleccionados..."
          />
          <div className="footer-total-row">
            <div className="total-badge">
                <span className="total-label">TOTAL: ${total}</span>
            </div>
            <button className="btn-finalizar-pedido">Confirmar y Guardar</button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ModalPedido;