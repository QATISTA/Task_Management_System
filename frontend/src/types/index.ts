export type TaskStatus = 'in_queue' | 'in_progress' | 'completed';

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface Task {
  id: string;
  taskName: string;
  devTlName: string;
  qaTlName: string;
  taskEta: string;
  clientName: string;
  assignedQaName: string;
  status: TaskStatus;
  createdAt: string;
  userId: string;
}

export interface TaskFormData {
  taskName: string;
  devTlName: string;
  qaTlName: string;
  taskEta: string;
  clientName: string;
  assignedQaName: string;
  status: TaskStatus;
}

export interface TaskFilters {
  search: string;
  fromDate: string;
  toDate: string;
}

export const KANBAN_COLUMNS: { id: TaskStatus; label: string; color: string }[] = [
  { id: 'in_queue', label: 'IN QUEUE', color: 'bg-amber-100 text-amber-700 border-b border-amber-200/80' },
  { id: 'in_progress', label: 'IN PROGRESS', color: 'bg-blue-100 text-blue-700 border-b border-blue-200/80' },
  { id: 'completed', label: 'COMPLETED', color: 'bg-emerald-100 text-emerald-700 border-b border-emerald-200/80' },
];

export const STATUS_LABELS: Record<TaskStatus, string> = {
  in_queue: 'IN QUEUE',
  in_progress: 'IN PROGRESS',
  completed: 'COMPLETED',
};
