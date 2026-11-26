import { storage } from '@/libs/storage';
import jsonData from '../mock/tasks.json';

export const TASKS_STORAGE_KEY = 'tasks';

export const delay = (ms = 300) => new Promise((res) => setTimeout(res, ms));

export const initDefaultStorage = () => {
  const tasks = jsonData.map((item) => ({ ...item, id: String(item.id)}));  // TODO: переписать на адаптер
  storage.setJson('tasks', tasks);
  return tasks;
};
