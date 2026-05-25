import type { TaskFilters } from '../../types';
import { Input } from '../ui/Input';

export function TaskFiltersBar({
  filters,
  onChange,
}: {
  filters: TaskFilters;
  onChange: (partial: Partial<TaskFilters>) => void;
}) {
  return (
    <div className="mb-6 grid gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-200/50 sm:p-5 md:grid-cols-3">
      <Input
        label="Search by title"
        placeholder="Search tasks..."
        value={filters.search}
        onChange={(e) => onChange({ search: e.target.value })}
      />
      <Input
        label="From Date"
        type="date"
        value={filters.fromDate}
        onChange={(e) => onChange({ fromDate: e.target.value })}
      />
      <Input
        label="To Date"
        type="date"
        value={filters.toDate}
        onChange={(e) => onChange({ toDate: e.target.value })}
      />
    </div>
  );
}
