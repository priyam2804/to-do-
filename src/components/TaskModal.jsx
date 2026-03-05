import { useState, useEffect, useRef } from 'react';
import {
  X, Calendar, Tag, AlignLeft, Plus, Trash2, Check
} from 'lucide-react';

const PRIORITIES = ['low', 'medium', 'high', 'urgent'];
const STATUSES = ['todo', 'in-progress', 'done'];

const PRIORITY_COLORS = {
  low: '#22c55e', medium: '#f59e0b', high: '#f97316', urgent: '#ef4444',
};
const PRIORITY_BG = {
  low: 'bg-green-500/10 text-green-400 border-green-500/20',
  medium: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  high: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  urgent: 'bg-red-500/10 text-red-400 border-red-500/20',
};

export default function TaskModal({ todo, onClose, onUpdate, onDelete }) {
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description || '');
  const [priority, setPriority] = useState(todo.priority);
  const [status, setStatus] = useState(todo.status);
  const [dueDate, setDueDate] = useState(todo.dueDate || '');
  const [tags, setTags] = useState(todo.tags || []);
  const [tagInput, setTagInput] = useState('');
  const [subtasks, setSubtasks] = useState(todo.subtasks || []);
  const [newSubtask, setNewSubtask] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') saveAndClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [title, description, priority, status, dueDate, tags, subtasks]);

  const saveAndClose = () => {
    onUpdate(todo.id, { title: title.trim() || 'Untitled', description, priority, status, dueDate, tags, subtasks });
    onClose();
  };

  const addTag = () => {
    const t = tagInput.trim().toLowerCase();
    if (t && !tags.includes(t)) setTags([...tags, t]);
    setTagInput('');
  };

  const removeTag = (tag) => setTags(tags.filter(t => t !== tag));

  const addSubtask = () => {
    if (newSubtask.trim()) {
      setSubtasks([...subtasks, { id: `${Date.now().toString(36)}-${Math.random().toString(36).substr(2)}`, title: newSubtask.trim(), completed: false }]);
      setNewSubtask('');
    }
  };

  const toggleSubtask = (id) => {
    setSubtasks(subtasks.map(s => s.id === id ? { ...s, completed: !s.completed } : s));
  };

  const deleteSubtask = (id) => setSubtasks(subtasks.filter(s => s.id !== id));

  const completedCount = subtasks.filter(s => s.completed).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}
      onClick={(e) => { if (e.target === e.currentTarget) saveAndClose(); }}
    >
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl shadow-2xl flex flex-col">
        <div className="flex items-start gap-3 p-6 pb-4 border-b border-[#2a2a2a]">
          <div className="flex-1">
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full text-xl font-semibold text-[#e8e8e8] bg-transparent focus:outline-none placeholder-[#555]"
              placeholder="Task title"
            />
          </div>
          <button
            onClick={saveAndClose}
            className="p-1.5 rounded-lg text-[#888] hover:text-[#e8e8e8] hover:bg-[#2a2a2a] transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-6 flex-1">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="text-xs text-[#888] font-medium block mb-1.5 uppercase tracking-wider">Priority</label>
              <div className="flex flex-col gap-1">
                {PRIORITIES.map(p => (
                  <button
                    key={p}
                    onClick={() => setPriority(p)}
                    className={`flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs capitalize transition-colors border ${
                      priority === p ? PRIORITY_BG[p] : 'text-[#888] border-transparent hover:bg-[#252525]'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: PRIORITY_COLORS[p] }} />
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs text-[#888] font-medium block mb-1.5 uppercase tracking-wider">Status</label>
              <div className="flex flex-col gap-1">
                {STATUSES.map(s => (
                  <button
                    key={s}
                    onClick={() => setStatus(s)}
                    className={`flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs capitalize transition-colors ${
                      status === s ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30' : 'text-[#888] hover:bg-[#252525] border border-transparent'
                    }`}
                  >
                    {s.replace('-', ' ')}
                  </button>
                ))}
              </div>
            </div>

            <div className="col-span-2">
              <label className="text-xs text-[#888] font-medium block mb-1.5 uppercase tracking-wider">Due Date</label>
              <div className="relative">
                <Calendar className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#888]" />
                <input
                  type="date"
                  value={dueDate}
                  onChange={e => setDueDate(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 bg-[#252525] border border-[#333] rounded-lg text-sm text-[#e8e8e8] focus:outline-none focus:border-indigo-500 transition-colors"
                  style={{ colorScheme: 'dark' }}
                />
              </div>

              <label className="text-xs text-[#888] font-medium block mt-3 mb-1.5 uppercase tracking-wider">Tags</label>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {tags.map(tag => (
                  <span key={tag} className="flex items-center gap-1 px-2 py-0.5 bg-indigo-600/20 border border-indigo-500/30 rounded-full text-xs text-indigo-300">
                    {tag}
                    <button onClick={() => removeTag(tag)} className="hover:text-white transition-colors">
                      <X className="w-2.5 h-2.5" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-1.5">
                <input
                  type="text"
                  placeholder="Add tag..."
                  value={tagInput}
                  onChange={e => setTagInput(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); addTag(); }
                  }}
                  className="flex-1 px-2.5 py-1.5 bg-[#252525] border border-[#333] rounded-lg text-xs text-[#e8e8e8] placeholder-[#555] focus:outline-none focus:border-indigo-500 transition-colors"
                />
                <button
                  onClick={addTag}
                  className="px-2.5 py-1.5 bg-[#252525] hover:bg-[#333] border border-[#333] rounded-lg text-xs text-[#888] hover:text-[#e8e8e8] transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs text-[#888] font-medium mb-2 uppercase tracking-wider">
              <AlignLeft className="w-3.5 h-3.5" />
              Notes
            </label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Add notes or description..."
              rows={4}
              className="w-full px-3 py-2.5 bg-[#252525] border border-[#333] rounded-xl text-sm text-[#e8e8e8] placeholder-[#555] focus:outline-none focus:border-indigo-500 transition-colors resize-none"
            />
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs text-[#888] font-medium mb-2 uppercase tracking-wider">
              <Check className="w-3.5 h-3.5" />
              Subtasks {subtasks.length > 0 && <span className="ml-1 text-[#666]">({completedCount}/{subtasks.length})</span>}
            </label>
            {subtasks.length > 0 && (
              <div className="mb-2 rounded-xl overflow-hidden border border-[#2a2a2a]">
                <div className="h-1 bg-[#2a2a2a]">
                  <div
                    className="h-full bg-indigo-600 transition-all duration-300"
                    style={{ width: `${subtasks.length > 0 ? (completedCount / subtasks.length) * 100 : 0}%` }}
                  />
                </div>
                <div className="divide-y divide-[#2a2a2a]">
                  {subtasks.map(sub => (
                    <div key={sub.id} className="flex items-center gap-2.5 px-3 py-2.5 bg-[#1f1f1f] group">
                      <button
                        onClick={() => toggleSubtask(sub.id)}
                        className="w-4 h-4 rounded border-2 border-[#444] hover:border-indigo-500 transition-colors shrink-0 flex items-center justify-center"
                        style={sub.completed ? { backgroundColor: '#6366f1', borderColor: '#6366f1' } : {}}
                      >
                        {sub.completed && (
                          <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 10 10" fill="none">
                            <path d="M1.5 5L4 7.5L8.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        )}
                      </button>
                      <span className={`flex-1 text-sm ${sub.completed ? 'line-through text-[#555]' : 'text-[#e8e8e8]'}`}>
                        {sub.title}
                      </span>
                      <button
                        onClick={() => deleteSubtask(sub.id)}
                        className="opacity-0 group-hover:opacity-100 p-1 text-[#888] hover:text-red-400 transition-all rounded"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div className="flex gap-1.5">
              <input
                type="text"
                placeholder="Add subtask..."
                value={newSubtask}
                onChange={e => setNewSubtask(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') addSubtask(); }}
                className="flex-1 px-3 py-2 bg-[#252525] border border-[#333] rounded-lg text-sm text-[#e8e8e8] placeholder-[#555] focus:outline-none focus:border-indigo-500 transition-colors"
              />
              <button
                onClick={addSubtask}
                className="px-3 py-2 bg-[#252525] hover:bg-[#333] border border-[#333] rounded-lg text-[#888] hover:text-[#e8e8e8] transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between p-4 pt-3 border-t border-[#2a2a2a]">
          <button
            onClick={() => { onDelete(todo.id); onClose(); }}
            className="flex items-center gap-1.5 px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" /> Delete task
          </button>
          <button
            onClick={saveAndClose}
            className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium transition-colors"
          >
            Save changes
          </button>
        </div>
      </div>
    </div>
  );
}
