import { useState, useRef, useEffect } from 'react';
import { Calendar, Tag, CheckSquare, MoreHorizontal, Trash2, Edit3, ChevronDown } from 'lucide-react';

const PRIORITY_COLORS = {
  low: '#22c55e',
  medium: '#f59e0b',
  high: '#f97316',
  urgent: '#ef4444',
};

const PRIORITY_BG = {
  low: 'bg-green-500/10 text-green-400',
  medium: 'bg-amber-500/10 text-amber-400',
  high: 'bg-orange-500/10 text-orange-400',
  urgent: 'bg-red-500/10 text-red-400',
};

function formatDate(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  const now = new Date();
  const diff = d - now;
  const absDiff = Math.abs(diff);

  if (absDiff < 86400000) return 'Today';
  if (diff < 0) {
    const days = Math.ceil(-diff / 86400000);
    return `${days}d overdue`;
  }
  const days = Math.ceil(diff / 86400000);
  if (days === 1) return 'Tomorrow';
  if (days < 7) return `${days}d`;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function TaskCard({ todo, onToggle, onDelete, onUpdate, onClick, isDragging }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [showMenu, setShowMenu] = useState(false);
  const titleRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    if (isEditing && titleRef.current) {
      titleRef.current.focus();
      titleRef.current.select();
    }
  }, [isEditing]);

  useEffect(() => {
    function handleClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowMenu(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const saveTitle = () => {
    const trimmed = editTitle.trim();
    if (trimmed && trimmed !== todo.title) {
      onUpdate(todo.id, { title: trimmed });
    } else {
      setEditTitle(todo.title);
    }
    setIsEditing(false);
  };

  const completedSubtasks = todo.subtasks?.filter(s => s.completed).length || 0;
  const totalSubtasks = todo.subtasks?.length || 0;
  const isOverdue = todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed;

  return (
    <div
      className={`group relative flex items-start gap-3 p-3.5 rounded-xl border transition-all duration-150 cursor-pointer ${
        isDragging
          ? 'shadow-2xl scale-[1.02] opacity-90'
          : 'hover:bg-[#252525]'
      } ${
        todo.completed
          ? 'bg-[#1a1a1a] border-[#2a2a2a] opacity-60'
          : 'bg-[#1a1a1a] border-[#2a2a2a]'
      }`}
      onClick={(e) => {
        if (!isEditing && !showMenu) onClick(todo);
      }}
    >
      <button
        onClick={(e) => { e.stopPropagation(); onToggle(todo.id); }}
        className="mt-0.5 shrink-0 w-4 h-4 rounded border-2 border-[#444] hover:border-indigo-500 transition-colors flex items-center justify-center"
        style={todo.completed ? { backgroundColor: '#6366f1', borderColor: '#6366f1' } : {}}
      >
        {todo.completed && (
          <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 10 10" fill="none">
            <path d="M1.5 5L4 7.5L8.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>

      <div className="flex-1 min-w-0">
        <div className="flex items-start gap-2 mb-1">
          {isEditing ? (
            <input
              ref={titleRef}
              value={editTitle}
              onChange={e => setEditTitle(e.target.value)}
              onBlur={saveTitle}
              onKeyDown={e => {
                if (e.key === 'Enter') saveTitle();
                if (e.key === 'Escape') { setEditTitle(todo.title); setIsEditing(false); }
                e.stopPropagation();
              }}
              onClick={e => e.stopPropagation()}
              className="flex-1 bg-transparent text-sm font-medium text-[#e8e8e8] focus:outline-none border-b border-indigo-500"
            />
          ) : (
            <span
              className={`flex-1 text-sm font-medium leading-snug ${todo.completed ? 'line-through text-[#555]' : 'text-[#e8e8e8]'}`}
              onDoubleClick={(e) => { e.stopPropagation(); setIsEditing(true); }}
            >
              {todo.title}
            </span>
          )}

          <span className={`shrink-0 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-xs font-medium ${PRIORITY_BG[todo.priority]}`}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: PRIORITY_COLORS[todo.priority] }} />
            {todo.priority}
          </span>
        </div>

        {todo.description && (
          <p className="text-xs text-[#666] mb-2 line-clamp-1">{todo.description}</p>
        )}

        <div className="flex items-center flex-wrap gap-2">
          {todo.dueDate && (
            <span className={`flex items-center gap-1 text-xs ${isOverdue ? 'text-red-400' : 'text-[#888]'}`}>
              <Calendar className="w-3 h-3" />
              {formatDate(todo.dueDate)}
            </span>
          )}

          {totalSubtasks > 0 && (
            <span className="flex items-center gap-1 text-xs text-[#888]">
              <CheckSquare className="w-3 h-3" />
              {completedSubtasks}/{totalSubtasks}
            </span>
          )}

          {todo.tags?.slice(0, 2).map(tag => (
            <span key={tag} className="flex items-center gap-0.5 px-1.5 py-0.5 bg-[#252525] border border-[#2a2a2a] rounded-full text-xs text-[#888]">
              <Tag className="w-2.5 h-2.5" />
              {tag}
            </span>
          ))}
          {todo.tags?.length > 2 && (
            <span className="text-xs text-[#666]">+{todo.tags.length - 2}</span>
          )}
        </div>
      </div>

      <div className="relative shrink-0" ref={menuRef}>
        <button
          onClick={(e) => { e.stopPropagation(); setShowMenu(v => !v); }}
          className="opacity-0 group-hover:opacity-100 p-1 rounded-md text-[#888] hover:text-[#e8e8e8] hover:bg-[#2a2a2a] transition-all"
        >
          <MoreHorizontal className="w-4 h-4" />
        </button>
        {showMenu && (
          <div className="absolute right-0 top-7 z-50 w-36 bg-[#252525] border border-[#333] rounded-lg shadow-xl py-1 overflow-hidden">
            <button
              onClick={(e) => { e.stopPropagation(); setShowMenu(false); setIsEditing(true); }}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-[#e8e8e8] hover:bg-[#333] transition-colors"
            >
              <Edit3 className="w-3.5 h-3.5" /> Edit title
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setShowMenu(false); onClick(todo); }}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-[#e8e8e8] hover:bg-[#333] transition-colors"
            >
              <ChevronDown className="w-3.5 h-3.5" /> Open details
            </button>
            <hr className="border-[#333] my-1" />
            <button
              onClick={(e) => { e.stopPropagation(); setShowMenu(false); onDelete(todo.id); }}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-[#333] transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" /> Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
