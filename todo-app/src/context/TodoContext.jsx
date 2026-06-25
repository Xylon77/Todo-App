import { createContext, useState, useContext, useEffect } from 'react';

const TodoContext = createContext();

export function TodoProvider({ children }) {
  // --- Existing Todo States & LocalStorage ---
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('my_todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });
  const [input, setInput] = useState('');

  useEffect(() => {
    localStorage.setItem('my_todos', JSON.stringify(todos));
  }, [todos]);

  // --- NEW: Theme State & LocalStorage ---
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('app_theme');
    return savedTheme ? savedTheme : 'dark'; // default to dark mode
  });

  useEffect(() => {
    localStorage.setItem('app_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // --- Functions ---
  const addTodo = (e) => {
    e.preventDefault();
    if (input.trim().length < 1) {
      alert("Add a Task First");
      return;
    }
    setTodos([...todos, { id: Date.now(), text: input }]);
    setInput('');
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const clearAll = () => {
    setTodos([]);
  };

  return (
    // Include theme and toggleTheme in the provider's values
    <TodoContext.Provider value={{ todos, input, setInput, addTodo, deleteTodo, clearAll, theme, toggleTheme }}>
      {children}
    </TodoContext.Provider>
  );
}

export const useTodo = () => useContext(TodoContext);