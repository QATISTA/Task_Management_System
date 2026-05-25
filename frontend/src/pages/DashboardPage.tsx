import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTasks } from '../hooks/useTasks';
import { AppLayout } from '../components/layout/AppLayout';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { TaskForm } from '../components/tasks/TaskForm';
import { TaskFiltersBar } from '../components/tasks/TaskFiltersBar';
import type { Task, TaskFilters, TaskFormData } from '../types';
import { STATUS_LABELS } from '../types';
import { filterTasks } from '../utils/filters';
import { formatDate, formatEta } from '../utils/date';
import { downloadTasksExcel } from '../utils/export';

const defaultFilters: TaskFilters = { search: '', fromDate: '', toDate: '' };

export function DashboardPage() {
  const { tasks, loading, error, create, update, remove } = useTasks();
  const [filters, setFilters] = useState<TaskFilters>(defaultFilters);
  const [formOpen, setFormOpen] = useState(false);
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

  const handleDownloadExcel = () => {
    downloadTasksExcel(filtered);
  };

  const stats = [
    { label: 'Total Tasks', value: tasks.length },
    { label: 'In Queue', value: tasks.filter((task) => task.status === 'in_queue').length },
    { label: 'In Progress', value: tasks.filter((task) => task.status === 'in_progress').length },
    { label: 'Completed', value: tasks.filter((task) => task.status === 'completed').length },
  ];

  return (
    <AppLayout
      title="Dashboard"
      subtitle="Task overview and management"
      actions={
        <div className="flex gap-2">
          <Link to="/board">
            <Button variant="outline">Kanban Board</Button>
          </Link>
          <Button variant="outline" onClick={handleDownloadExcel} disabled={filtered.length === 0}>
            Download Excel
          </Button>
          <Button onClick={() => setFormOpen(true)}>+ New Task</Button>
        </div>
      }
    >
      <section className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/50">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">{stat.label}</p>
            <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">{stat.value}</p>
          </div>
        ))}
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
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-200/50">
          <div className="flex flex-col gap-2 border-b border-slate-200 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <h2 className="text-lg font-bold tracking-tight text-slate-900">Task List</h2>
              <p className="mt-1 text-sm text-slate-500">Track, update, and review every delivery in one place.</p>
            </div>
            <p className="text-sm font-semibold text-slate-500">{filtered.length} tasks found</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                <tr>
                  <th className="px-6 py-3">Title</th>
                  <th className="px-6 py-3">Client name</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">ETA</th>
                  <th className="px-6 py-3">Created</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-16 text-center text-slate-400">
                      No tasks found.
                    </td>
                  </tr>
                ) : (
                  filtered.map((t) => (
                    <tr key={t.id} className="group transition hover:bg-slate-50">
                      <td className="px-6 py-4 font-semibold text-slate-900">{t.taskName}</td>
                      <td className="px-6 py-4 text-slate-600">{t.clientName}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] ${
                          t.status === 'completed' ? 'bg-emerald-100 text-emerald-700' :
                          t.status === 'in_progress' ? 'bg-blue-100 text-blue-700' :
                          'bg-amber-100 text-amber-700'
                        }`}>
                          {STATUS_LABELS[t.status]}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-600">{formatEta(t.taskEta)}</td>
                      <td className="px-6 py-4 text-slate-600">{formatDate(t.createdAt)}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => setEditingTask(t)}
                            className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-900"
                            title="Edit"
                          >
                            <EditIcon />
                          </button>
                          <button
                            onClick={() => handleDelete(t)}
                            className="rounded-xl p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                            title="Delete"
                          >
                            <TrashIcon />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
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
    </AppLayout>
  );
}

function EditIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-4 w-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-4 w-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
    </svg>
  );
}
