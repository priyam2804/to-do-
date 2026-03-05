import { Search, List, Columns, Sun, Moon, Plus } from 'lucide-react';

export default function Header({ view, theme, filters, onViewChange, onThemeToggle, onSearch, onNewTask }) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#2a2a2a] bg-[#0f0f0f]/80 backdrop-blur-sm">
      <div className="flex items-center gap-3 px-4 py-3 max-w-7xl mx-auto">
        <div className="flex items-center gap-2 mr-4">
          <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center">
            <span className="text-white text-xs font-bold">T</span>
          </div>
          <span className="font-semibold text-[#e8e8e8] text-sm hidden sm:block">TodoApp</span>
        </div>

        <div className="flex-1 max-w-md relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#888]" />
          <input
            type="text"
            placeholder="Search tasks..."
            value={filters.search}
            onChange={e => onSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-sm text-[#e8e8e8] placeholder-[#555] focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>

        <div className="flex items-center gap-1 ml-auto">
          <div className="flex items-center bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-1">
            <button
              onClick={() => onViewChange('list')}
              className={`p-1.5 rounded-md transition-colors ${view === 'list' ? 'bg-[#2a2a2a] text-[#e8e8e8]' : 'text-[#888] hover:text-[#e8e8e8]'}`}
              title="List view"
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => onViewChange('board')}
              className={`p-1.5 rounded-md transition-colors ${view === 'board' ? 'bg-[#2a2a2a] text-[#e8e8e8]' : 'text-[#888] hover:text-[#e8e8e8]'}`}
              title="Board view"
            >
              <Columns className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={onThemeToggle}
            className="p-2 rounded-lg text-[#888] hover:text-[#e8e8e8] hover:bg-[#1a1a1a] transition-colors"
            title="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={onNewTask}
            className="flex items-center gap-1.5 px-3 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:block">New Task</span>
          </button>
        </div>
      </div>
    </header>
  );
}
