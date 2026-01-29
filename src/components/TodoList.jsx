import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Cargar tareas de Supabase
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setError(null);
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      
      // Transformar datos
      const formattedTodos = data.map(task => ({
        id: task.id,
        text: task.title,
        completed: task.completed,
      }));
      
      setTodos(formattedTodos);
    } catch (err) {
      console.error('Error cargando tareas:', err);
      setError('Error al cargar tareas. ¿Tienes la tabla "tasks"?');
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async () => {
    if (inputValue.trim() === '') return;
    
    try {
      setError(null);
      
      // Para pruebas, usar un user_id temporal
      const tempUserId = '00000000-0000-0000-0000-000000000000';
      
      const { data, error } = await supabase
        .from('tasks')
        .insert([
          {
            title: inputValue,
            completed: false,
            user_id: tempUserId,
            description: '',
            priority: 'medium'
          }
        ])
        .select();
      
      if (error) throw error;
      
      const newTodo = {
        id: data[0].id,
        text: data[0].title,
        completed: data[0].completed,
      };
      
      setTodos([newTodo, ...todos]);
      setInputValue('');
    } catch (err) {
      console.error('Error agregando tarea:', err);
      setError('Error al agregar tarea: ' + err.message);
    }
  };

  const deleteTodo = async (id) => {
    try {
      setError(null);
      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      
      setTodos(todos.filter((todo) => todo.id !== id));
    } catch (err) {
      console.error('Error eliminando tarea:', err);
      setError('Error al eliminar tarea');
    }
  };

  const toggleTodo = async (id) => {
    try {
      setError(null);
      const todo = todos.find(t => t.id === id);
      const { error } = await supabase
        .from('tasks')
        .update({ completed: !todo.completed })
        .eq('id', id);
      
      if (error) throw error;
      
      setTodos(
        todos.map((todo) =>
          todo.id === id
            ? { ...todo, completed: !todo.completed }
            : todo
        )
      );
    } catch (err) {
      console.error('Error actualizando tarea:', err);
      setError('Error al actualizar tarea');
    }
  };

  if (loading) {
    return <div style={{ padding: '20px' }}>Cargando tareas...</div>;
  }

  if (error) {
    return (
      <div style={{ padding: '20px', color: 'red' }}>
        <h3>Error: {error}</h3>
        <button onClick={fetchTodos}>Reintentar</button>
        <p>Verifica que:</p>
        <ul>
          <li>1. Tienes la tabla "tasks" en Supabase</li>
          <li>2. Las credenciales en .env.local son correctas</li>
          <li>3. Tu proyecto tiene acceso a internet</li>
        </ul>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h2>📝 Mi Lista de Tareas (Con Supabase)</h2>
      
      {/* Input para nueva tarea */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          placeholder="Escribe una tarea..."
          style={{ flex: 1, padding: '10px' }}
        />
        <button onClick={addTodo}>➕ Agregar</button>
      </div>
      
      {/* Mensaje de error */}
      {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}
      
      {/* Lista de tareas */}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px',
              background: '#f8fafc',
              marginBottom: '8px',
              borderRadius: '8px',
            }}
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            <span
              style={{
                flex: 1,
                textDecoration: todo.completed ? 'line-through' : 'none',
                color: todo.completed ? '#94a3b8' : '#1e293b',
              }}
            >
              {todo.text}
            </span>
            <button 
              onClick={() => deleteTodo(todo.id)}
              style={{ padding: '5px 10px', cursor: 'pointer' }}
            >
              🗑️
            </button>
          </li>
        ))}
      </ul>
      
      {/* Contador de tareas */}
      <p style={{ marginTop: '20px', color: '#64748b' }}>
        Total: {todos.length} | Completadas: {todos.filter((t) => t.completed).length}
      </p>
      
      <button 
        onClick={fetchTodos}
        style={{ marginTop: '10px', padding: '8px 16px' }}
      >
        🔄 Actualizar
      </button>
    </div>
  );
}

export default TodoList;