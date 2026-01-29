import Counter from './components/Counter';
import TodoList from './components/TodoList';
import Footer from './components/footer';

function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Mi Primera App React IGNACIO GILES</h1>
      
      <div style={{ marginBottom: '40px' }}>
        <h2>Ejercicio 1: Contador</h2>
        <Counter />
      </div>
      
      <div>
        <h2>Ejercicio 2: Lista de Tareas</h2>
        <TodoList />
      </div>

      
      <Footer />
    </div>
    
  );
}

export default App;