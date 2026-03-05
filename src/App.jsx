import { useState, useEffect, useCallback } from 'react';
import { useTodos } from './hooks/useTodos';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ListView from './components/ListView';
import BoardView from './components/BoardView';
import TaskModal from './components/TaskModal';

export default function App() {
  const {
    todos, view, theme, filters, filteredTodos, allTags,
    addTodo, updateTodo, deleteTodo, toggleComplete,
    reorderTodos, setView, setTheme, setFilters,
  } = useTodos();

  const [selectedTodo, setSelectedTodo] = useState(null);
  const [showNewTask, setShowNewTask] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = e.target.tagName.toLowerCase();
      const isInput = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable;
      if (!isInput && e.key === 'n') {
        e.preventDefault();
        setShowNewTask(true);
      }
      if (e.key === 'Escape' && !selectedTodo) {
        setShowNewTask(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedTodo]);

  const handleThemeToggle = useCallback(() => setTheme(theme === 'dark' ? 'light' : 'dark'), [theme, setTheme]);
  const handleSearch = useCallback((search) => setFilters({ search }), [setFilters]);

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-[#e8e8e8]">
      <Header
        view={view} theme={theme} filters={filters}
        onViewChange={setView} onThemeToggle={handleThemeToggle}
        onSearch={handleSearch} onNewTask={() => setShowNewTask(true)}
      />
      <div className="max-w-7xl mx-auto px-4 py-6 flex gap-6">
        <Sidebar filters={filters} allTags={allTags} onFilterChange={setFilters} />
        <main className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h1 className="text-lg font-semibold text-[#e8e8e8]">
                {filters.search ? `"${filters.search}"` :
                 filters.priority ? `${filters.priority.charAt(0).toUpperCase() + filters.priority.slice(1)} Priority` :
                 filters.status ? `${filters.status.charAt(0).toUpperCase() + filters.status.slice(1)} Tasks` :
                 'All Tasks'}
              </h1>
              <p className="text-xs text-[#888] mt-0.5">
                {filteredTodos.length} task{filteredTodos.length !== 1 ? 's' : ''}
                {todos.length !== filteredTodos.length ? ` of ${todos.length}` : ''}
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-[#555]">
              Press
              <kbd className="px-1.5 py-0.5 bg-[#1a1a1a] border border-[#2a2a2a] rounded text-[#888] font-mono text-xs">N</kbd>
              for new task
            </div>
          </div>

          {view === 'list' ? (
            <ListView
              todos={filteredTodos} allTodos={todos}
              onToggle={toggleComplete} onDelete={deleteTodo}
              onUpdate={updateTodo} onAdd={addTodo}
              onReorder={reorderTodos} onTaskClick={setSelectedTodo}
              externalShowNew={showNewTask}
              onExternalNewClose={() => setShowNewTask(false)}
            />
          ) : (
            <BoardView
              todos={filteredTodos} allTodos={todos}
              onToggle={toggleComplete} onDelete={deleteTodo}
              onUpdate={updateTodo} onAdd={addTodo}
              onReorder={reorderTodos} onTaskClick={setSelectedTodo}
            />
          )}
        </main>
      </div>

      {selectedTodo && (
        <TaskModal
          todo={selectedTodo}
          onClose={() => setSelectedTodo(null)}
          onUpdate={(id, updates) => {
            updateTodo(id, updates);
            setSelectedTodo(prev => prev ? { ...prev, ...updates } : null);
          }}
          onDelete={(id) => { deleteTodo(id); setSelectedTodo(null); }}
        />
      )}
    </div>
  );
}
