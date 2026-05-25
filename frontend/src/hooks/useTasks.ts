import { useCallback, useEffect, useState } from 'react';
import * as tasksApi from '../api/tasks';
import type { Task, TaskFormData, TaskStatus } from '../types';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setError('');
      const data = await tasksApi.fetchTasks();
      setTasks(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    
    // Real-time subscription
    const subscription = tasksApi.subscribeToTasks(() => {
      load();
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [load]);

  const create = async (data: TaskFormData) => {
    const task = await tasksApi.createTask(data);
    // Real-time subscription will trigger load(), but optimistic update is faster
    setTasks((prev) => [task, ...prev]);
    return task;
  };

  const update = async (id: string, data: TaskFormData) => {
    const task = await tasksApi.updateTask(id, data);
    setTasks((prev) => prev.map((t) => (t.id === id ? task : t)));
    return task;
  };

  const remove = async (id: string) => {
    await tasksApi.deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const updateStatus = async (id: string, status: TaskStatus) => {
    const previousTask = tasks.find((t) => t.id === id);
    if (!previousTask) return;

    // Optimistic update
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));

    try {
      await tasksApi.updateTaskStatus(id, status);
    } catch (err) {
      // Rollback
      setTasks((prev) => prev.map((t) => (t.id === id ? previousTask : t)));
      setError(err instanceof Error ? err.message : 'Failed to update status');
    }
  };

  return {
    tasks,
    loading,
    error,
    setError,
    refresh: load,
    create,
    update,
    remove,
    updateStatus,
  };
}
