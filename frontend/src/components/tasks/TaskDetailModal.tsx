import type { Task, TaskFormData } from '../../types';
import { STATUS_LABELS } from '../../types';
import { formatDate, formatEta } from '../../utils/date';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

export function TaskDetailModal({
  task,
  open,
  onClose,
  onDelete,
}: {
  task: Task | null;
  open: boolean;
  onClose: () => void;
  onUpdate: (id: string, data: TaskFormData) => Promise<Task>;
  onDelete: (id: string) => Promise<void>;
}) {
  if (!task) return null;

  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete "${task.taskName}"?`)) {
      await onDelete(task.id);
      onClose();
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Task Details">
      <div className="space-y-6 p-6 text-slate-900">
        <div>
          <h3 className="text-xl font-bold tracking-tight text-slate-900">{task.taskName}</h3>
          <p className="mt-1 text-sm text-slate-500">Created on {formatDate(task.createdAt)}</p>
        </div>

        <div className="grid gap-6 border-y border-slate-200 py-6 sm:grid-cols-2">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Client</h4>
            <p className="mt-1.5 text-sm font-semibold text-slate-900">{task.clientName}</p>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">ETA</h4>
            <p className="mt-1.5 text-sm font-semibold text-slate-900">{formatEta(task.taskEta)}</p>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Status</h4>
            <span className="mt-2 inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
              {STATUS_LABELS[task.status]}
            </span>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Assigned QA</h4>
            <p className="mt-1.5 text-sm font-semibold text-slate-900">{task.assignedQaName}</p>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Dev TL</h4>
            <p className="mt-1.5 text-sm font-semibold text-slate-900">{task.devTlName}</p>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">QA TL</h4>
            <p className="mt-1.5 text-sm font-semibold text-slate-900">{task.qaTlName}</p>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button variant="danger" onClick={handleDelete}>
            Delete Task
          </Button>
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </Modal>
  );
}
