import type { Task, TaskStatus } from '../../types';
import { TaskCard } from './TaskCard';
import { useDroppable } from '@dnd-kit/core';

export function KanbanColumn({
  id,
  label,
  color,
  tasks,
  onTaskClick,
  onEdit,
  onDelete,
}: {
  id: TaskStatus;
  label: string;
  color: string;
  tasks: Task[];
  onTaskClick: (task: Task) => void;
  onEdit?: (task: Task) => void;
  onDelete?: (task: Task) => void;
}) {
  const { setNodeRef, isOver } = useDroppable({
    id: id,
  });

  return (
    <div
      ref={setNodeRef}
      className={`flex min-w-[300px] flex-1 flex-col rounded-2xl border bg-slate-50/50 transition-all duration-200 ${
        isOver ? 'border-brand-200 bg-brand-50/30 shadow-md' : 'border-slate-200'
      }`}
    >
      <div className={`rounded-t-2xl px-4 py-4 ${color}`}>
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold tracking-[0.18em]">{label}</h3>
          <span className="flex h-7 min-w-[30px] items-center justify-center rounded-full bg-white px-2.5 text-xs font-bold text-slate-700 shadow-sm">
            {tasks.length}
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-3.5" style={{ minHeight: 240 }}>
        {tasks.map((t) => (
          <TaskCard
            key={t.id}
            task={t}
            onClick={() => onTaskClick(t)}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
        {tasks.length === 0 && (
          <p className="py-12 text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">No tasks in this status</p>
        )}
      </div>
    </div>
  );
}
