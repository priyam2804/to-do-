import { useState, useEffect } from 'react';
import {
  DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors,
} from '@dnd-kit/core';
import {
  SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, useSortable, arrayMove,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from 'lucide-react';
import TaskCard from './TaskCard';
import NewTaskForm from './NewTaskForm';
import EmptyState from './EmptyState';

function SortableTaskCard({ todo, onToggle, onDelete, onUpdate, onClick }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: todo.id });
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1 };

  return (
    <div ref={setNodeRef} style={style} className="flex items-start gap-1 group/drag">
      <button
        {...attributes} {...listeners}
        className="mt-3.5 p-1 text-[#555] hover:text-[#888] opacity-0 group-hover/drag:opacity-100 transition-all cursor-grab active:cursor-grabbing shrink-0"
      >
        <GripVertical className="w-4 h-4" />
      </button>
      <div className="flex-1">
        <TaskCard todo={todo} onToggle={onToggle} onDelete={onDelete} onUpdate={onUpdate} onClick={onClick} isDragging={isDragging} />
      </div>
    </div>
  );
}

export default function ListView({ todos, allTodos, onToggle, onDelete, onUpdate, onAdd, onReorder, onTaskClick, externalShowNew, onExternalNewClose }) {
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (externalShowNew) setShowForm(true);
  }, [externalShowNew]);

  const closeForm = () => {
    setShowForm(false);
    onExternalNewClose?.();
  };

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = ({ active, over }) => {
    if (over && active.id !== over.id) {
      const oldIndex = allTodos.findIndex(t => t.id === active.id);
      const newIndex = allTodos.findIndex(t => t.id === over.id);
      if (oldIndex !== -1 && newIndex !== -1) onReorder(arrayMove(allTodos, oldIndex, newIndex));
    }
  };

  const isEmpty = todos.length === 0 && !showForm;

  return (
    <div>
      {showForm && <NewTaskForm onAdd={(data) => { onAdd(data); closeForm(); }} onCancel={closeForm} />}

      {isEmpty ? (
        <EmptyState onNewTask={() => setShowForm(true)} />
      ) : (
        <>
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={todos.map(t => t.id)} strategy={verticalListSortingStrategy}>
              <div className="space-y-1.5">
                {todos.map(todo => (
                  <SortableTaskCard
                    key={todo.id} todo={todo}
                    onToggle={onToggle} onDelete={onDelete} onUpdate={onUpdate} onClick={onTaskClick}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>

          {!showForm && (
            <button
              onClick={() => setShowForm(true)}
              className="mt-3 w-full py-2.5 text-sm text-[#555] hover:text-[#888] hover:bg-[#1a1a1a] rounded-xl border border-dashed border-[#2a2a2a] hover:border-[#333] transition-all"
            >
              + Add task
            </button>
          )}
        </>
      )}
    </div>
  );
}
