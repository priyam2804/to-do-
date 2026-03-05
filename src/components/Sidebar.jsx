import { Tag, X, Filter } from 'lucide-react';

const PRIORITIES = ['low', 'medium', 'high', 'urgent'];
const STATUSES = [
  { value: 'todo', label: 'To Do' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'done', label: 'Done' },
  { value: 'completed', label: 'Completed' },
  { value: 'active', label: 'Active' },
];

const PRIORITY_COLORS = {
  low: '#22c55e',
  medium: '#f59e0b',
  high: '#f97316',
  urgent: '#ef4444',
};

export default function Sidebar({ filters, allTags, onFilterChange }) {
  const hasFilters = filters.priority || filters.status || filters.tags.length > 0;

  const clearFilters = () => onFilterChange({ priority: '', status: '', tags: [] });

  const toggleTag = (tag) => {
    const tags = filters.tags.includes(tag)
      ? filters.tags.filter(t => t !== tag)
      : [...filters.tags, tag];
    onFilterChange({ tags });
  };

  return (
    <aside className="w-56 shrink-0 hidden lg:block">
      <div className="sticky top-20 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#888] text-xs font-medium uppercase tracking-wider">
            <Filter className="w-3.5 h-3.5" />
            Filters
          </div>
          {hasFilters && (
            <button onClick={clearFilters} className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
              Clear all
            </button>
          )}
        </div>

        <div>
          <p className="text-xs text-[#888] font-medium mb-2 uppercase tracking-wider">Priority</p>
          <div className="space-y-1">
            {PRIORITIES.map(p => (
              <button
                key={p}
                onClick={() => onFilterChange({ priority: filters.priority === p ? '' : p })}
                className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-sm transition-colors text-left ${
                  filters.priority === p
                    ? 'bg-[#2a2a2a] text-[#e8e8e8]'
                    : 'text-[#888] hover:text-[#e8e8e8] hover:bg-[#1a1a1a]'
                }`}
              >
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: PRIORITY_COLORS[p] }} />
                <span className="capitalize">{p}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs text-[#888] font-medium mb-2 uppercase tracking-wider">Status</p>
          <div className="space-y-1">
            {STATUSES.map(s => (
              <button
                key={s.value}
                onClick={() => onFilterChange({ status: filters.status === s.value ? '' : s.value })}
                className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-sm transition-colors text-left ${
                  filters.status === s.value
                    ? 'bg-[#2a2a2a] text-[#e8e8e8]'
                    : 'text-[#888] hover:text-[#e8e8e8] hover:bg-[#1a1a1a]'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {allTags.length > 0 && (
          <div>
            <p className="text-xs text-[#888] font-medium mb-2 uppercase tracking-wider">Tags</p>
            <div className="flex flex-wrap gap-1.5">
              {allTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs transition-colors ${
                    filters.tags.includes(tag)
                      ? 'bg-indigo-600 text-white'
                      : 'bg-[#1a1a1a] text-[#888] hover:text-[#e8e8e8] border border-[#2a2a2a]'
                  }`}
                >
                  <Tag className="w-2.5 h-2.5" />
                  {tag}
                  {filters.tags.includes(tag) && <X className="w-2.5 h-2.5" />}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
