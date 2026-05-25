import type { TaskStatus } from '../types';

export function normalizeTaskStatus(status: string): TaskStatus {
  if (status === 'in_queue' || status === 'in_progress' || status === 'completed') {
    return status;
  }

  if (status === 'queue') return 'in_queue';

  return 'in_queue';
}
