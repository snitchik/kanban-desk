import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { Task } from '../types/task.types';
import { delay, initDefaultStorage } from './storage-helpers';
import { storage } from '@/libs/storage';

export const TASKS_QUERY_KEY = ['tasks'];

export const getTasks = async (): Promise<Task[]> => {
  await delay();
  const tasks = storage.getJson<Task[]>('tasks', null);
  return tasks ?? initDefaultStorage();
};

export const getTasksQueryOptions = (): UseQueryOptions<Task[], Error> => ({
  queryKey: TASKS_QUERY_KEY,
  queryFn: getTasks,
});

export const useTasks = () => {
  return useQuery(getTasksQueryOptions());
};
