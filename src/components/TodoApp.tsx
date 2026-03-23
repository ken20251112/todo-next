'use client';

import { useState, FormEvent } from 'react';
import { Filter } from '@/types/todo';
import { useTodos } from '@/hooks/useTodos';

const FILTERS: { label: string; value: Filter }[] = [
  { label: 'すべて', value: 'all' },
  { label: '未完了', value: 'active' },
  { label: '完了済み', value: 'completed' },
];

export default function TodoApp() {
  const [input, setInput] = useState('');
  const {
    filteredTodos,
    filter,
    setFilter,
    activeCount,
    hasCompleted,
    hydrated,
    addTodo,
    toggleTodo,
    removeTodo,
    clearCompleted,
  } = useTodos();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (text) {
      addTodo(text);
      setInput('');
    }
  };

  const emptyMessage =
    filter === 'completed' ? '完了済みのタスクはありません'
    : filter === 'active'  ? 'すべて完了しています！'
                           : 'タスクを追加してみましょう';

  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-center px-4 py-16">
      <div className="bg-white rounded-2xl shadow-md w-full max-w-md p-8">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-6">TODO</h1>

        {/* Input */}
        <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="新しいタスクを入力..."
            className="flex-1 px-4 py-2.5 border-2 border-gray-200 rounded-lg text-sm outline-none focus:border-indigo-500 transition-colors"
          />
          <button
            type="submit"
            className="px-4 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold text-sm rounded-lg transition-colors"
          >
            追加
          </button>
        </form>

        {/* Filters */}
        <div className="flex gap-1 mb-4">
          {FILTERS.map(({ label, value }) => (
            <button
              key={value}
              onClick={() => setFilter(value)}
              className={`flex-1 py-1.5 text-sm font-medium rounded-md border-2 transition-colors ${
                filter === value
                  ? 'border-indigo-500 text-indigo-600 bg-indigo-50'
                  : 'border-transparent text-gray-500 hover:text-indigo-500'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* List */}
        <ul className="flex flex-col gap-1 min-h-12">
          {!hydrated ? null : filteredTodos.length === 0 ? (
            <li className="text-center text-gray-400 text-sm py-6">{emptyMessage}</li>
          ) : (
            filteredTodos.map(todo => (
              <li
                key={todo.id}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-gray-50 group transition-colors"
              >
                <input
                  type="checkbox"
                  id={`todo-${todo.id}`}
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="w-4 h-4 accent-indigo-500 cursor-pointer flex-shrink-0"
                />
                <label
                  htmlFor={`todo-${todo.id}`}
                  className={`flex-1 text-sm cursor-pointer break-words ${
                    todo.completed ? 'line-through text-gray-400' : 'text-gray-800'
                  }`}
                >
                  {todo.text}
                </label>
                <button
                  onClick={() => removeTodo(todo.id)}
                  className="text-gray-300 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all text-base leading-none px-1"
                  aria-label="削除"
                >
                  ✕
                </button>
              </li>
            ))
          )}
        </ul>

        {/* Footer */}
        <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100 text-xs text-gray-400">
          <span>残り {activeCount} 件</span>
          {hasCompleted && (
            <button
              onClick={clearCompleted}
              className="hover:text-red-400 transition-colors"
            >
              完了済みを削除
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
