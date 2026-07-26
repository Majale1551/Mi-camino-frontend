import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL;

function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');

  // Cargar usuarios al abrir la página
  useEffect(() => {
    obtenerUsuarios();
  }, []);

  const obtenerUsuarios = async () => {
    try {
      const respuesta = await axios.get(`${API_URL}/usuarios`);
      setUsuarios(respuesta.data);
    } catch (error) {
      console.error('Error al obtener usuarios:', error);
    }
  };

  const crearUsuario = async (e) => {
    e.preventDefault(); // evita que la página se recargue al enviar el formulario

    try {
      await axios.post(`${API_URL}/usuarios`, { nombre, email });
      setNombre('');
      setEmail('');
      obtenerUsuarios(); // recarga la lista para mostrar el nuevo usuario
    } catch (error) {
      console.error('Error al crear usuario:', error);
    }
  };

  return (
    <div className="App">
      <h1>Usuarios</h1>

      <form onSubmit={crearUsuario}>
        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit">Agregar usuario</button>
      </form>

      <ul>
        {usuarios.map((usuario) => (
          <li key={usuario.id}>
            {usuario.nombre} — {usuario.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;