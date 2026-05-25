import type { Task } from '../../types';
import { STATUS_LABELS } from '../../types';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { formatEta } from '../../utils/date';

export function TaskCard({
  task,
  onClick,
  onEdit,
  onDelete,
}: {
  task: Task;
  onClick: () => void;
  onEdit?: (task: Task) => void;
  onDelete?: (task: Task) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task.id,
    data: task,
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.5 : undefined,
    zIndex: isDragging ? 100 : undefined,
  };

  const etaDate = formatEta(task.taskEta);

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="group cursor-grab rounded-2xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-200/50 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:cursor-grabbing"
    >
      <div className="mb-2 flex items-start justify-between gap-2">
        <div className="flex-1" {...attributes} {...listeners} onClick={onClick}>
          <h4 className="line-clamp-2 text-sm font-bold leading-snug text-slate-900">{task.taskName}</h4>
        </div>
        {(onEdit || onDelete) && (
          <div className="flex gap-1 opacity-0 transition group-hover:opacity-100">
            {onEdit && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(task);
                }}
                className="rounded-xl p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-900"
                title="Edit"
              >
                <EditIcon />
              </button>
            )}
            {onDelete && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(task);
                }}
                className="rounded-xl p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                title="Delete"
              >
                <TrashIcon />
              </button>
            )}
          </div>
        )}
      </div>
      <div className="w-full" {...attributes} {...listeners} onClick={onClick}>
        <dl className="space-y-1 text-[11px]">
          <div className="flex justify-between gap-2">
            <dt className="text-slate-400">Client</dt>
            <dd className="font-semibold text-slate-700">{task.clientName}</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-slate-400">QA</dt>
            <dd className="font-semibold text-slate-700">{task.assignedQaName}</dd>
          </div>
          <div className="mt-2 flex justify-between gap-2 border-t border-slate-100 pt-2">
            <dt className="text-slate-400">ETA</dt>
            <dd className="font-semibold text-slate-700">{etaDate}</dd>
          </div>
        </dl>
        <span className="mt-3 inline-block rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.24em] text-slate-600">
          {STATUS_LABELS[task.status]}
        </span>
      </div>
    </div>
  );
}

function EditIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-3.5 w-3.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-3.5 w-3.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
    </svg>
  );
}
