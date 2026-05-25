import { useMemo, useState } from 'react';
import { useTasks } from '../hooks/useTasks';
import { AppLayout } from '../components/layout/AppLayout';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { KanbanBoard } from '../components/tasks/KanbanBoard';
import { TaskForm } from '../components/tasks/TaskForm';
import { TaskDetailModal } from '../components/tasks/TaskDetailModal';
import { TaskFiltersBar } from '../components/tasks/TaskFiltersBar';
import type { Task, TaskFilters, TaskFormData } from '../types';
import { filterTasks } from '../utils/filters';

const defaultFilters: TaskFilters = { search: '', fromDate: '', toDate: '' };

export function BoardPage() {
  const { tasks, loading, error, create, update, remove, updateStatus } = useTasks();
  const [filters, setFilters] = useState<TaskFilters>(defaultFilters);
  const [formOpen, setFormOpen] = useState(false);
  const [selected, setSelected] = useState<Task | null>(null);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(() => filterTasks(tasks, filters), [tasks, filters]);

  const handleCreate = async (data: TaskFormData) => {
    setSaving(true);
    try {
      await create(data);
      setFormOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleUpdate = async (data: TaskFormData) => {
    if (!editingTask) return;
    setSaving(true);
    try {
      await update(editingTask.id, data);
      setEditingTask(null);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (task: Task) => {
    if (window.confirm(`Are you sure you want to delete "${task.taskName}"?`)) {
      try {
        await remove(task.id);
      } catch (err) {
        alert(err instanceof Error ? err.message : 'Failed to delete task');
      }
    }
  };

  return (
    <AppLayout
      title="Kanban Board"
      subtitle="Drag and drop tasks to update status"
      actions={<Button onClick={() => setFormOpen(true)}>+ New Task</Button>}
    >
      <section className="mb-6 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/50">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Workflow Snapshot</p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">Drag tasks between stages to keep delivery momentum visible.</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-500">
            The board updates task status directly, with the same filters applied across the workspace.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/50">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Visible Tasks</p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">{filtered.length}</p>
          <p className="mt-2 text-sm text-slate-500">Filtered tasks currently shown on the board.</p>
        </div>
      </section>

      <TaskFiltersBar filters={filters} onChange={(p) => setFilters((f) => ({ ...f, ...p }))} />

      {error && (
        <p className="mb-4 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>
      )}

      {loading ? (
        <div className="flex justify-center py-24">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-300 border-t-brand-600" />
        </div>
      ) : (
        <KanbanBoard
          tasks={filtered}
          onTaskClick={setSelected}
          onEdit={setEditingTask}
          onDelete={handleDelete}
          onStatusChange={updateStatus}
        />
      )}

      <Modal open={formOpen} onClose={() => setFormOpen(false)} title="Create New Task">
        <TaskForm loading={saving} onSubmit={handleCreate} onCancel={() => setFormOpen(false)} />
      </Modal>

      <Modal open={!!editingTask} onClose={() => setEditingTask(null)} title="Edit Task">
        {editingTask && (
          <TaskForm
            task={editingTask}
            loading={saving}
            onSubmit={handleUpdate}
            onCancel={() => setEditingTask(null)}
          />
        )}
      </Modal>

      <TaskDetailModal
        task={selected ? tasks.find((t) => t.id === selected.id) ?? selected : null}
        open={!!selected}
        onClose={() => setSelected(null)}
        onUpdate={update}
        onDelete={remove}
      />
    </AppLayout>
  );
}
