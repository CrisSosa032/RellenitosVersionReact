import { useState, useEffect } from 'react'
import axios from 'axios'
import MesasContainer from './components/MesasContainer';
import './App.css';

function App() {
  const [productos, setProductos] = useState([]);

  // Aquí es donde sucede la magia: pedimos los datos al Backend
  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await axios.get('http://localhost:3000/api/menu');
        setProductos(res.data);
      } catch (err) {
        console.error("Error al traer el menú:", err);
      }
    };
    fetchMenu();
  }, []);

  return (
    <div className="App">
      <header className="app-header">
        <h1>Rellenitos - Gestión de Salón</h1>
      </header>

      <main>
        {/* Aquí llamamos al contenedor una sola vez */}
        <MesasContainer />
      </main>
    </div>
  );
}

export default App