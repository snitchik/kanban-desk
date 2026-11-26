import { GroupedTasks, Task } from "../types/task.types";

export const groupTasksByStatus = (tasks: Task[]): GroupedTasks => {
  const grouped: GroupedTasks = {
    todo: [],
    in_progress: [],
    review: [],
    done: [],
  }

  for (const task of tasks) {
    if (grouped[task.type]) grouped[task.type].push(task);
  }

  return grouped;
}
