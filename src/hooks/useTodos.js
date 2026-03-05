import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'notion-todos-app';

const defaultState = {
  todos: [],
  view: 'list',
  theme: 'dark',
  filters: { search: '', priority: '', status: '', tags: [] },
};

function generateId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
}

export function useTodos() {
  const [state, setState] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return { ...defaultState, ...parsed, filters: { ...defaultState.filters, ...(parsed.filters || {}) } };
      }
    } catch (e) {
      console.warn('Failed to parse localStorage state, using defaults:', e);
    }
    return defaultState;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    if (state.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.theme]);

  const addTodo = useCallback((todoData) => {
    const newTodo = {
      id: generateId(),
      title: todoData.title || 'Untitled Task',
      description: todoData.description || '',
      priority: todoData.priority || 'medium',
      status: todoData.status || 'todo',
      dueDate: todoData.dueDate || '',
      tags: todoData.tags || [],
      subtasks: todoData.subtasks || [],
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setState(prev => ({ ...prev, todos: [newTodo, ...prev.todos] }));
    return newTodo;
  }, []);

  const updateTodo = useCallback((id, updates) => {
    setState(prev => ({
      ...prev,
      todos: prev.todos.map(todo =>
        todo.id === id ? { ...todo, ...updates, updatedAt: new Date().toISOString() } : todo
      ),
    }));
  }, []);

  const deleteTodo = useCallback((id) => {
    setState(prev => ({ ...prev, todos: prev.todos.filter(t => t.id !== id) }));
  }, []);

  const toggleComplete = useCallback((id) => {
    setState(prev => ({
      ...prev,
      todos: prev.todos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed, status: todo.completed ? 'todo' : 'done', updatedAt: new Date().toISOString() }
          : todo
      ),
    }));
  }, []);

  const reorderTodos = useCallback((newTodos) => {
    setState(prev => ({ ...prev, todos: newTodos }));
  }, []);

  const setView = useCallback((view) => setState(prev => ({ ...prev, view })), []);
  const setTheme = useCallback((theme) => setState(prev => ({ ...prev, theme })), []);
  const setFilters = useCallback((filters) => {
    setState(prev => ({ ...prev, filters: { ...prev.filters, ...filters } }));
  }, []);

  const filteredTodos = state.todos.filter(todo => {
    const { search, priority, status, tags } = state.filters;
    if (search) {
      const q = search.toLowerCase();
      if (!todo.title.toLowerCase().includes(q) && !todo.description.toLowerCase().includes(q)) return false;
    }
    if (priority && todo.priority !== priority) return false;
    if (status === 'completed' && !todo.completed) return false;
    if (status === 'active' && todo.completed) return false;
    if (status && !['completed', 'active'].includes(status) && todo.status !== status) return false;
    if (tags && tags.length > 0 && !tags.every(tag => todo.tags.includes(tag))) return false;
    return true;
  });

  const allTags = Array.from(new Set(state.todos.flatMap(t => t.tags)));

  return {
    todos: state.todos,
    view: state.view,
    theme: state.theme,
    filters: state.filters,
    filteredTodos,
    allTags,
    addTodo, updateTodo, deleteTodo, toggleComplete, reorderTodos,
    setView, setTheme, setFilters,
  };
}
