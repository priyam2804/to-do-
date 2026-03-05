import { CheckSquare, Plus } from 'lucide-react';

export default function EmptyState({ onNewTask }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 px-4 text-center">
      <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 flex items-center justify-center mb-6">
        <CheckSquare className="w-8 h-8 text-indigo-400" />
      </div>
      <h3 className="text-xl font-semibold text-[#e8e8e8] mb-2">No tasks yet</h3>
      <p className="text-[#888] mb-8 max-w-sm">
        Create your first task to get started. You can organize by priority, add due dates, tags, and subtasks.
      </p>
      <button
        onClick={onNewTask}
        className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium transition-colors"
      >
        <Plus className="w-4 h-4" />
        New Task
      </button>
    </div>
  );
}
