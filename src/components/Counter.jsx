import { useState } from 'react';

function Counter() {
  // useState retorna un array con 2 elementos:
  // [1] count: el valor actual del estado
  // [2] setCount: función para actualizar el estado
  const [count, setCount] = useState(0); // 0 es el valor inicial del contador
  
  // Función para incrementar
  const increment = () => {
    // Actualiza el estado sumando 1
    setCount(count + 1);
  };
  
  // Función para decrementar
  const decrement = () => {
    // Actualiza el estado restando 1
    setCount(count - 1);
  };
  
  // Función para resetear
  const reset = () => {
    // Resetea el contador a 0
    setCount(0);
  };
  
  return (
    <div
      style={{
        padding: '40px',
        textAlign: 'center',
        background: '#f8fafc',
        borderRadius: '12px',
      }}
    >
      {/* Mostrar el valor actual del contador */}
      <h2>
        Contador:{' '}
        <span style={{ color: '#61DAFB', fontSize: '48px' }}>
          {count}
        </span>
      </h2>
      
      {/* Botones con eventos onClick */}
      <div
        style={{
          display: 'flex',
          gap: '10px',
          justifyContent: 'center',
          marginTop: '20px',
        }}
      >
        <button onClick={decrement}>➖ Decrementar</button>
        <button onClick={reset}>🔄 Resetear</button>
        <button onClick={increment}>➕ Incrementar</button>
      </div>
    </div>
  );
}

export default Counter;