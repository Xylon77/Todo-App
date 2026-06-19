import { useState } from 'react';

export default function App() {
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

    <div className="min-h-screen bg-linear-to-tr from-purple-900 via-indigo-950 to-blue-900 p-8 flex items-center justify-center">
      
      <div className="w-full max-w-md bg-slate-900/80 backdrop-blur-md p-8 rounded-3xl shadow-2xl border-2 border-indigo-500/30 text-white">
        
        <h1 className="text-4xl font-black text-center mb-6 tracking-wider bg-linear-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
          To Do List 
        </h1>

        <form onSubmit={addTodo} className="flex gap-3 mb-6">
          <input
            type="text"
            className="flex-1 border-2 border-purple-500 bg-slate-800 p-3 rounded-xl font-bold text-lg text-white placeholder-slate-400 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 transition-all"
            placeholder="What's next?..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          
          <button 
            type="submit" 
            className="bg-linear-to-r from-pink-500 to-purple-600 text-white font-extrabold text-lg px-6 py-3 rounded-xl transform transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-pink-500/40 active:scale-95"
          >
            Add
          </button>
        </form>

        <ul className="space-y-3">
          {todos.length === 0 ? (
            <p className="text-center text-slate-400 font-bold py-4">Yayy Freedom! 🎉</p>
          ) : (
            todos.map((todo) => (
              <li 
                key={todo.id} 
                className="flex justify-between items-center p-4 bg-linear-to-r from-slate-800 to-slate-800/60 border border-indigo-500/20 rounded-2xl shadow-md"
              >
                <span className="font-extrabold text-lg text-slate-100 tracking-wide">{todo.text}</span>
                
                <button 
                  onClick={() => deleteTodo(todo.id)} 
                  className="bg-slate-700 hover:bg-red-500 text-red-400 hover:text-white font-black w-8 h-8 rounded-full flex items-center justify-center transform transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-red-500/50 active:scale-95"
                >
                  ✕
                </button>
              </li>
            ))
          )}
        </ul>

        {todos.length > 0 && (
  <button 
    onClick={clearAll} 
    className="w-full mt-4 bg-red-600 hover:bg-red-700 text-white py-1 rounded text-sm font-medium transition"
  >
    Clear All Tasks
  </button>
)}

      </div>
    </div>
  );
}