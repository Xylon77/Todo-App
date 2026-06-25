import { useTodo } from '../context/TodoContext';


export default function TodoForm() {
  const { input, setInput, addTodo, theme } = useTodo();

  return (
    <form onSubmit={addTodo} className="flex gap-3 mb-6">
      <input
  type="text"
  className={`flex-1 border-2 p-3 rounded-xl font-bold text-lg focus:outline-none transition-all ${
    theme === 'dark'
      ? 'border-purple-500 bg-slate-800 text-white placeholder-slate-400 focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20'
      : 'border-slate-300 bg-slate-50 text-slate-900 placeholder-slate-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20'
  }`}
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
  );
}