import { TodoProvider, useTodo } from './context/TodoContext';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

function TodoAppUI() {
  const { theme, toggleTheme } = useTodo();

  return (
    /* Dynamic background utility based on theme state */
    <div className={`min-h-screen p-8 flex flex-col items-center justify-center transition-colors duration-300 ${
      theme === 'dark' 
        ? 'bg-linear-to-tr from-purple-900 via-indigo-950 to-blue-900' 
        : 'bg-linear-to-tr from-slate-100 via-sky-100 to-blue-100'
    }`}>
      
      {/* Theme Toggle Button positioned at the top right of the container */}
      <div className="w-full max-w-md flex justify-end mb-4">
        <button 
          onClick={toggleTheme}
          className={`px-4 py-2 rounded-xl font-bold text-sm shadow-md transition-all active:scale-95 border ${
            theme === 'dark' 
              ? 'bg-slate-800 text-yellow-400 border-indigo-500/30 hover:bg-slate-700' 
              : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-50'
          }`}
        >
          {theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
      </div>
      
      {/* Container Background shifts depending on the mode */}
      <div className={`w-full max-w-md p-8 rounded-3xl shadow-2xl transition-colors duration-300 border-2 ${
        theme === 'dark' 
          ? 'bg-slate-900/80 backdrop-blur-md border-indigo-500/30 text-white' 
          : 'bg-white border-slate-200 text-slate-800'
      }`}>
        
        <h1 className="text-4xl font-black text-center mb-6 tracking-wider bg-linear-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
          To Do List 
        </h1>

        <TodoForm />
        <TodoList />

      </div>
    </div>
  );
}

export default function App() {
  return (
    <TodoProvider>
      <TodoAppUI />
    </TodoProvider>
  );
}