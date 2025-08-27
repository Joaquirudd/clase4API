
import React, { useState } from 'react';
import Card from './Card.jsx';

function App() {
  const [mensaje, setMensaje] = useState('');

  const handleCardClick = () => {
    setMensaje('¡Botón de la Card presionado!');
  };

  return (
    <div style={{ padding: '32px' }}>
      <h1>Ejemplo de Card con props</h1>
      <Card title="Título de la Card" onClick={handleCardClick}>
        <p>Este contenido es pasado como <b>children</b> al componente Card.</p>
      </Card>
      {mensaje && <div style={{ marginTop: '16px', color: 'green' }}>{mensaje}</div>}
    </div>
  );
}

export default App;
