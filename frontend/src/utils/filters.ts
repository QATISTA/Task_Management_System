import type { Task, TaskFilters } from '../types';

export function filterTasks(tasks: Task[], filters: TaskFilters): Task[] {
  return tasks.filter((task) => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const matchesSearch = [
        task.taskName,
        task.clientName,
        task.devTlName,
        task.qaTlName,
        task.assignedQaName,
      ].some((value) => value.toLowerCase().includes(q));
      if (!matchesSearch) return false;
    }
    
    if (filters.fromDate) {
      const taskDate = new Date(task.createdAt);
      const fromDate = new Date(filters.fromDate);
      fromDate.setHours(0, 0, 0, 0);
      if (taskDate < fromDate) return false;
    }

    if (filters.toDate) {
      const taskDate = new Date(task.createdAt);
      const toDate = new Date(filters.toDate);
      toDate.setHours(23, 59, 59, 999);
      if (taskDate > toDate) return false;
    }

    return true;
  });
}
