import { useState, useEffect } from 'react';
import './App.css';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

function App() {
  const [todos, setTodos] = useState(() => {
    const sauvegardes = localStorage.getItem('todos');
    return sauvegardes ? JSON.parse(sauvegardes) : [];
  });
  const [filtre, setFiltre] = useState('toutes'); // 'toutes' / 'actives' / 'terminees'

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  function ajouterTodo(text) {
    const nouveauTodo = {
      id: Date.now(),
      text: text,
      completed: false
    };
    setTodos([...todos, nouveauTodo]);
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const supprimerTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const getTodosFiltres = () => {
    switch (filtre) {
      case 'actives':
        return todos.filter(t => !t.completed);
      case 'terminees':
        return todos.filter(t => t.completed);
      default:
        return todos;
    }
  };

  const toutSupprimer = () => {
    setTodos([]);
  }

  const nombreTotal = todos.length;
  const nombreActives = todos.filter(t => !t.completed).length;
  const nombreTerminees = todos.filter(t => t.completed).length;

  return (
    <div className="App">
      <h1>Ma Todolist</h1>
      <TodoForm onAjouter={ajouterTodo} />

      <div className="filtres">
        <button className={filtre === 'toutes' ? 'actif' : ''} onClick={() => setFiltre('toutes')}>Toutes</button>
        <button className={filtre === 'actives' ? 'actif' : ''} onClick={() => setFiltre('actives')}>Actives</button>
        <button className={filtre === 'terminees' ? 'actif' : ''} onClick={() => setFiltre('terminees')}>Terminees</button>
      </div>

      <div>
        <h3>Liste des todos :</h3>
        {todos.length === 0 && <p>Aucune tache. Ajoute-en une !</p>}
        <TodoList todos={getTodosFiltres()} onToggle={toggleTodo} onSupprimer={supprimerTodo} />
      </div>

      <div className="Stats">
        <p>Total : {nombreTotal}</p>
        <p>Actives : {nombreActives}</p>
        <p>Terminees : {nombreTerminees}</p>
      </div>

      <button onClick={toutSupprimer}>Tout supprimer</button>
    </div>
  );
}

export default App;
