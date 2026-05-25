import * as XLSX from 'xlsx';
import type { Task } from '../types';
import { STATUS_LABELS } from '../types';
import { formatDate, formatEta } from './date';

export function downloadTasksExcel(tasks: Task[]) {
  const data = tasks.map((t) => ({
    'Task Name': t.taskName,
    'Client Name': t.clientName,
    'Dev TL Name': t.devTlName,
    'QA TL Name': t.qaTlName,
    'Assigned QA Name': t.assignedQaName,
    Status: STATUS_LABELS[t.status],
    ETA: formatEta(t.taskEta),
    'Created Date': formatDate(t.createdAt),
  }));

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Tasks');

  // Fix column widths
  const wscols = [
    { wch: 30 }, // Task Name
    { wch: 20 }, // Client Name
    { wch: 20 }, // Dev TL Name
    { wch: 20 }, // QA TL Name
    { wch: 20 }, // Assigned QA Name
    { wch: 15 }, // Status
    { wch: 15 }, // ETA
    { wch: 20 }, // Created Date
  ];
  worksheet['!cols'] = wscols;

  XLSX.writeFile(workbook, `tasks_export_${new Date().toISOString().split('T')[0]}.xlsx`);
}
