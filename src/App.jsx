import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [mensaje, setMensaje] = useState('');
  const [nombre, setNombre] = useState('');
  const [respuesta, setRespuesta] = useState('');

  useEffect(() => {
    axios.get('http://localhost:5000/api/saludo')
      .then(res => setMensaje(res.data.mensaje))
      .catch(err => console.error(err));
  }, []);

  const saludar = () => {
    axios.get(`http://localhost:5000/api/usuario/${nombre}`)
      .then(res => setRespuesta(res.data.saludo))
      .catch(err => console.error(err));
  };

  return (
    <>
      <h1>Fullstack Node.js + React</h1>
      <p>{mensaje}</p>
      
      <div>
        <input
          type="text"
          placeholder="Tu nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <button onClick={saludar}>Saludar</button>
      </div>
      
      {respuesta && <h2>{respuesta}</h2>}
    </>
  );
}

export default App;