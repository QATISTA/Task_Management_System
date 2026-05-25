import { useState } from 'react';
import type { Task, TaskFormData } from '../../types';
import { toDateTimeLocalValue } from '../../utils/date';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';

const empty: TaskFormData = {
  taskName: '',
  devTlName: '',
  qaTlName: '',
  taskEta: toDateTimeLocalValue(new Date().toISOString()),
  clientName: '',
  assignedQaName: '',
  status: 'in_queue',
};

export function TaskForm({
  task,
  onSubmit,
  onCancel,
  loading,
}: {
  task?: Task;
  onSubmit: (data: TaskFormData) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}) {
  const [form, setForm] = useState<TaskFormData>(
    task
      ? {
          taskName: task.taskName,
          devTlName: task.devTlName,
          qaTlName: task.qaTlName,
          taskEta: toDateTimeLocalValue(task.taskEta),
          clientName: task.clientName,
          assignedQaName: task.assignedQaName,
          status: task.status,
        }
      : empty,
  );
  const [error, setError] = useState('');

  const set = (key: keyof TaskFormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!form.taskName.trim()) {
      setError('Task Name is required.');
      return;
    }
    if (!form.devTlName.trim()) {
      setError('Dev TL Name is required.');
      return;
    }
    if (!form.qaTlName.trim()) {
      setError('QA TL Name is required.');
      return;
    }
    if (!form.taskEta) {
      setError('Task ETA is required.');
      return;
    }
    if (!form.clientName.trim()) {
      setError('Client Name is required.');
      return;
    }
    if (!form.assignedQaName.trim()) {
      setError('Assigned QA Name is required.');
      return;
    }

    try {
      await onSubmit({
        ...form,
        taskEta: new Date(form.taskEta).toISOString(),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 p-6 text-slate-900">
      {error && <p className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      <Input label="Task Name" value={form.taskName} onChange={set('taskName')} required />

      <div className="grid gap-4 md:grid-cols-2">
        <Input label="Dev TL Name" value={form.devTlName} onChange={set('devTlName')} required />
        <Input label="QA TL Name" value={form.qaTlName} onChange={set('qaTlName')} required />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Input label="Client Name" value={form.clientName} onChange={set('clientName')} required />
        <Input label="Assigned QA Name" value={form.assignedQaName} onChange={set('assignedQaName')} required />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Input label="Task ETA" type="datetime-local" value={form.taskEta} onChange={set('taskEta')} required />
        <Select
          label="Status"
          value={form.status}
          onChange={set('status')}
          options={[
            { value: 'in_queue', label: 'In Queue' },
            { value: 'in_progress', label: 'In Progress' },
            { value: 'completed', label: 'Completed' },
          ]}
        />
      </div>

      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" loading={loading}>
          {task ? 'Save changes' : 'Create task'}
        </Button>
      </div>
    </form>
  );
}
