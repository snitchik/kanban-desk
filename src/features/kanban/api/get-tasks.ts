import { type UseQueryOptions, type UseQueryResult, useQuery } from '@tanstack/react-query';
import { type Task, type TaskDTO, type TasksFilters } from '../types/task.types';
import { delay, initDefaultStorage } from './storage-helpers';
import { storage } from '@/libs/storage';
import { dateService } from '@/utils/date';

const mapToTask = (data: TaskDTO): Task => {
  return {
    ...data,
    endDay: dateService.format(data.endDay, 'isoDay'),
    startDay: dateService.format(data.startDay, 'isoDay')
  };
};

export const TASKS_QUERY_KEY = ['tasks'];

export const tasksKeys = {
  all: ['tasks'] as const,
  list: (filters?: TasksFilters) => [tasksKeys.all, 'list', filters] as const
};

export const getTasks = async (filters?: TasksFilters): Promise<Task[]> => {
  await delay();
  const dtos = storage.getJson<TaskDTO[]>('tasks', null) ?? initDefaultStorage();
  const tasks = dtos.map((item) => mapToTask(item));

  if (filters === undefined) return tasks;

  return tasks.filter((item) => {
    const matchesSearch = (
      filters.text === undefined ||
      item.text.trim().toLowerCase().includes(filters.text.trim().toLowerCase())
    );

    const matchesDates = filters.allDates === undefined || (
      dateService.isSame(item.startDay, filters.allDates) ||
      dateService.isSame(item.endDay, filters.allDates)
    );

    return matchesSearch && matchesDates;
  });
};

export const getTasksQueryOptions = (filters?: TasksFilters): UseQueryOptions<Task[], Error> => ({
  queryKey: tasksKeys.list(filters),
  queryFn: async () => await getTasks(filters)
});

export const useTasks = (filters?: TasksFilters): UseQueryResult<Task[], Error> => {
  return useQuery(getTasksQueryOptions(filters));
};
