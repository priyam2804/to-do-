import { useState, useRef, useEffect } from 'react';
import { Plus } from 'lucide-react';

const PRIORITIES = ['low', 'medium', 'high', 'urgent'];

export default function NewTaskForm({ onAdd, onCancel }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (title.trim()) {
      onAdd({ title: title.trim(), priority });
      setTitle('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit();
    if (e.key === 'Escape') onCancel();
  };

  return (
    <div className="border border-indigo-500/50 rounded-xl bg-[#1a1a1a] p-3.5 mb-3">
      <div className="flex items-center gap-3">
        <div className="w-4 h-4 rounded border-2 border-[#444] shrink-0" />
        <input
          ref={inputRef}
          type="text"
          placeholder="Task title..."
          value={title}
          onChange={e => setTitle(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent text-sm text-[#e8e8e8] placeholder-[#555] focus:outline-none"
        />
      </div>
      <div className="flex items-center gap-2 mt-3 ml-7">
        <div className="flex gap-1">
          {PRIORITIES.map(p => (
            <button
              key={p}
              onClick={() => setPriority(p)}
              className={`px-2 py-1 rounded-md text-xs capitalize transition-colors ${
                priority === p
                  ? 'bg-indigo-600 text-white'
                  : 'text-[#888] hover:text-[#e8e8e8] hover:bg-[#2a2a2a]'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
        <div className="flex gap-1.5 ml-auto">
          <button
            onClick={onCancel}
            className="px-2.5 py-1.5 text-xs text-[#888] hover:text-[#e8e8e8] hover:bg-[#2a2a2a] rounded-md transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!title.trim()}
            className="flex items-center gap-1 px-2.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-md text-xs font-medium transition-colors"
          >
            <Plus className="w-3 h-3" /> Add
          </button>
        </div>
      </div>
    </div>
  );
}
