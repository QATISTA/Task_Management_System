import { apiRequest } from './client';
import type { Task, TaskFormData, TaskStatus } from '../types';

export async function fetchTasks(): Promise<Task[]> {
  return apiRequest<Task[]>('/tasks');
}

export async function createTask(data: TaskFormData): Promise<Task> {
  return apiRequest<Task>('/tasks', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateTask(id: string, data: TaskFormData): Promise<Task> {
  return apiRequest<Task>(`/tasks/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function updateTaskStatus(id: string, status: TaskStatus): Promise<Task> {
  return apiRequest<Task>(`/tasks/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}

export async function deleteTask(id: string): Promise<void> {
  await apiRequest(`/tasks/${id}`, {
    method: 'DELETE',
  });
}

export function subscribeToTasks(onUpdate: () => void) {
  // Simple polling fallback since we don't have realtime implemented in the local backend yet
  const interval = setInterval(onUpdate, 5000);
  return {
    unsubscribe: () => clearInterval(interval),
  };
}
