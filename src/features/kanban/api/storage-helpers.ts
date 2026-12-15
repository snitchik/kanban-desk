import { storage } from '@/libs/storage';
import { type TaskDTO } from '../types/task.types';
import jsonData from '../mock/tasks.json';

export const TASKS_STORAGE_KEY = 'tasks';

export const delay = async (ms: number = 300): Promise<void> => {
  await new Promise<void>((resolve) => setTimeout(resolve, ms));
};

export const initDefaultStorage = (): TaskDTO[] => {
  const tasks = jsonData.map((item) => ({ ...item, id: String(item.id) })); // TODO: переписать на адаптер
  storage.setJson('tasks', tasks);
  return tasks;
};
