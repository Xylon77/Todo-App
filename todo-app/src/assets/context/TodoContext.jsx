import { createContext, useState, useContext } from 'react';

// 1. Initialize the context
const TodoContext = createContext();

// 2. Create the provider component
export function TodoProvider({ children }) {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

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
    // Pass everything down in the value prop
    <TodoContext.Provider value={{ todos, input, setInput, addTodo, deleteTodo, clearAll }}>
      {children}
    </TodoContext.Provider>
  );
}

// 3. Create a custom hook for easy consumption
export const useTodo = () => useContext(TodoContext);