import { type GroupedTasks, type SortableField, type Task } from '../types/task.types';

type SortDirection = 'asc' | 'desc';

export interface SortOptions {
  field: SortableField
  direction?: SortDirection
};

function sortTasksByField (
  array: Task[],
  { field, direction }: SortOptions
): Task[] {
  const multiplier = direction === 'desc' ? -1 : 1;

  return array.toSorted((a, b) => {
    const valA = a[field];
    const valB = b[field];

    if (valA == null && valB == null) return 0;
    if (valA == null) return 1;
    if (valB == null) return -1;

    if (valA < valB) return -1 * multiplier;
    if (valA > valB) return 1 * multiplier;
    return 0;
  });
}

export const sortGroupedTasksByField = (
  groupedTasks: GroupedTasks,
  sortOptions: SortOptions
): GroupedTasks => {
  const sorted: GroupedTasks = {};

  for (const groupName of Object.keys(groupedTasks)) {
    sorted[groupName] = sortTasksByField(groupedTasks[groupName], sortOptions);
  }

  return sorted;
};
