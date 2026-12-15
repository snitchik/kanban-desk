import { type GroupedTasks, type Task } from '../types/task.types';

export const groupTasksByStatus = (tasks: Task[]): GroupedTasks => {
  const grouped: GroupedTasks = {
    todo: [],
    in_progress: [],
    review: [],
    done: []
  };

  for (const task of tasks) {
    grouped[task.type].push(task);
  }

  return grouped;
};
