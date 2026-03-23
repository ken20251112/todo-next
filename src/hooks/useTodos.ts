'use client';

import { useState, useEffect } from 'react';
import { Todo, Filter } from '@/types/todo';

const STORAGE_KEY = 'todos-next';

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<Filter>('all');
  const [nextId, setNextId] = useState(1);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed: Todo[] = JSON.parse(stored);
      setTodos(parsed);
      setNextId(parsed.reduce((max, t) => Math.max(max, t.id), 0) + 1);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    }
  }, [todos, hydrated]);

  const addTodo = (text: string) => {
    setTodos(prev => [{ id: nextId, text, completed: false }, ...prev]);
    setNextId(n => n + 1);
  };

  const toggleTodo = (id: number) => {
    setTodos(prev =>
      prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const removeTodo = (id: number) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  };

  const clearCompleted = () => {
    setTodos(prev => prev.filter(t => !t.completed));
  };

  const filteredTodos = todos.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const activeCount = todos.filter(t => !t.completed).length;
  const hasCompleted = todos.some(t => t.completed);

  return {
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
  };
}
