import { useTodo } from '../context/TodoContext';

export default function TodoList() {
  const { todos, deleteTodo, clearAll } = useTodo();

  return (
    <>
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
    </>
  );
}