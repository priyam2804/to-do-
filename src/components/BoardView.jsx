import { useState } from 'react';
import {
  DndContext, closestCenter, PointerSensor, useSensor, useSensors, DragOverlay,
} from '@dnd-kit/core';
import {
  SortableContext, verticalListSortingStrategy, useSortable, arrayMove,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Plus } from 'lucide-react';
import TaskCard from './TaskCard';
import NewTaskForm from './NewTaskForm';

const COLUMNS = [
  { id: 'todo', label: 'To Do', color: '#888' },
  { id: 'in-progress', label: 'In Progress', color: '#f59e0b' },
  { id: 'done', label: 'Done', color: '#22c55e' },
];

function SortableTaskCard({ todo, onToggle, onDelete, onUpdate, onClick }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: todo.id });
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.4 : 1 };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <TaskCard todo={todo} onToggle={onToggle} onDelete={onDelete} onUpdate={onUpdate} onClick={onClick} isDragging={isDragging} />
    </div>
  );
}

function Column({ column, todos, allTodos, onToggle, onDelete, onUpdate, onAdd, onTaskClick }) {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="flex-1 min-w-0 flex flex-col" style={{ minWidth: '280px' }}>
      <div className="flex items-center gap-2 mb-3">
        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: column.color }} />
        <span className="text-sm font-medium text-[#e8e8e8]">{column.label}</span>
        <span className="ml-auto text-xs text-[#555] bg-[#1a1a1a] border border-[#2a2a2a] rounded-full px-2 py-0.5">
          {todos.length}
        </span>
        <button
          onClick={() => setShowForm(true)}
          className="p-1 rounded-md text-[#888] hover:text-[#e8e8e8] hover:bg-[#1a1a1a] transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex-1 space-y-1.5" style={{ minHeight: '128px' }}>
        <SortableContext items={todos.map(t => t.id)} strategy={verticalListSortingStrategy}>
          {todos.map(todo => (
            <SortableTaskCard
              key={todo.id}
              todo={todo}
              onToggle={onToggle}
              onDelete={onDelete}
              onUpdate={onUpdate}
              onClick={onTaskClick}
            />
          ))}
        </SortableContext>

        {showForm && (
          <NewTaskForm
            onAdd={(data) => { onAdd({ ...data, status: column.id }); setShowForm(false); }}
            onCancel={() => setShowForm(false)}
          />
        )}
      </div>
    </div>
  );
}

export default function BoardView({ todos, allTodos, onToggle, onDelete, onUpdate, onAdd, onReorder, onTaskClick }) {
  const [activeId, setActiveId] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const handleDragStart = ({ active }) => setActiveId(active.id);

  const handleDragEnd = ({ active, over }) => {
    setActiveId(null);
    if (!over || active.id === over.id) return;

    const activeTodo = allTodos.find(t => t.id === active.id);
    const overTodo = allTodos.find(t => t.id === over.id);
    if (!activeTodo) return;

    if (overTodo && activeTodo.status !== overTodo.status) {
      onUpdate(active.id, { status: overTodo.status });
    }

    if (overTodo && activeTodo.status === overTodo.status) {
      const oldIndex = allTodos.findIndex(t => t.id === active.id);
      const newIndex = allTodos.findIndex(t => t.id === over.id);
      if (oldIndex !== -1 && newIndex !== -1) {
        onReorder(arrayMove(allTodos, oldIndex, newIndex));
      }
    }
  };

  const activeTodo = activeId ? allTodos.find(t => t.id === activeId) : null;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-4 overflow-x-auto pb-4">
        {COLUMNS.map(col => {
          const colTodos = todos.filter(t => t.status === col.id);
          return (
            <Column
              key={col.id}
              column={col}
              todos={colTodos}
              allTodos={allTodos}
              onToggle={onToggle}
              onDelete={onDelete}
              onUpdate={onUpdate}
              onAdd={onAdd}
              onTaskClick={onTaskClick}
            />
          );
        })}
      </div>
      <DragOverlay>
        {activeTodo && (
          <TaskCard
            todo={activeTodo}
            onToggle={() => {}}
            onDelete={() => {}}
            onUpdate={() => {}}
            onClick={() => {}}
            isDragging
          />
        )}
      </DragOverlay>
    </DndContext>
  );
}
