import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { Task, TaskDTO } from '../types/task.types';
import { delay, initDefaultStorage } from './storage-helpers';
import { storage } from '@/libs/storage';
import { dateService } from '@/utils/date';

const mapToTask = (data: TaskDTO): Task => {
  return {
    ...data,
    endDay: dateService.format(data.endDay, 'isoDay'),
    startDay: dateService.format(data.startDay, 'isoDay'),
  };
};

export const TASKS_QUERY_KEY = ['tasks'];

export const getTasks = async (): Promise<Task[]> => {
  await delay();
  const tasks = storage.getJson<TaskDTO[]>('tasks', null);
  return (tasks ?? initDefaultStorage())?.map((item) => mapToTask(item));
};

export const getTasksQueryOptions = (): UseQueryOptions<Task[], Error> => ({
  queryKey: TASKS_QUERY_KEY,
  queryFn: getTasks,
});

export const useTasks = () => {
  return useQuery(getTasksQueryOptions());
};
