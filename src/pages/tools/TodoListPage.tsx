import React, { useState, useEffect } from 'react';
import { CheckSquare, Plus, Trash2, Check } from 'lucide-react';

interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

const TodoListPage: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('utility_todos');
    if (saved) {
      try {
        setTodos(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse todos');
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('utility_todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    
    setTodos([
      { id: Date.now().toString(), text: inputValue.trim(), completed: false },
      ...todos
    ]);
    setInputValue('');
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const activeCount = todos.filter(t => !t.completed).length;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
          <CheckSquare className="w-8 h-8 text-blue-600" />
          待办事项
        </h1>
        <p className="text-gray-600">
          管理您的日常任务，数据安全地保存在您的浏览器中。
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <form onSubmit={addTodo} className="p-6 border-b border-gray-100 flex gap-4 bg-gray-50">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="添加新的待办事项..."
            className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none text-lg"
          />
          <button
            type="submit"
            disabled={!inputValue.trim()}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors flex items-center gap-2 font-medium"
          >
            <Plus className="w-5 h-5" />
            添加
          </button>
        </form>

        {todos.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            <CheckSquare className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p className="text-lg">目前没有待办事项</p>
            <p className="text-sm mt-2">在上方输入框添加一个新任务吧</p>
          </div>
        ) : (
          <ul className="divide-y divide-gray-100 max-h-[500px] overflow-y-auto">
            {todos.map((todo) => (
              <li 
                key={todo.id}
                className={`p-4 flex items-center gap-4 hover:bg-gray-50 transition-colors group
                  ${todo.completed ? 'bg-gray-50/50' : ''}`}
              >
                <button
                  onClick={() => toggleTodo(todo.id)}
                  className={`w-6 h-6 rounded-md border flex items-center justify-center flex-shrink-0 transition-colors
                    ${todo.completed ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300 text-transparent hover:border-green-500'}`}
                >
                  <Check className="w-4 h-4" />
                </button>
                <span className={`flex-1 text-lg transition-all ${todo.completed ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                  {todo.text}
                </span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg opacity-0 group-hover:opacity-100 transition-all focus:opacity-100"
                  title="删除"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </li>
            ))}
          </ul>
        )}

        {todos.length > 0 && (
          <div className="bg-gray-50 p-4 border-t border-gray-100 flex justify-between items-center text-sm text-gray-600">
            <span>还剩 {activeCount} 项未完成</span>
            {todos.length > activeCount && (
              <button
                onClick={clearCompleted}
                className="text-gray-500 hover:text-red-600 hover:underline transition-colors"
              >
                清除已完成
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoListPage;
