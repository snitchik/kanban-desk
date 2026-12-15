import { type UseMutationResult, useMutation, useQueryClient } from '@tanstack/react-query';
import { storage } from '@/libs/storage';
import { type Task, type TaskId } from '../types/task.types';
import { getTasksQueryOptions } from './get-tasks';
import { delay } from './storage-helpers';

export const deleteTask = async (id: TaskId): Promise<void> => {
  await delay();
  const tasks = storage.getJson<Task[]>('tasks', null);

  if (tasks === null || tasks.length === 0) {
    throw new Error('Не удалось удалить задачу: список задач пуст');
  }

  const exists = tasks.some((task) => task.id === id);

  if (!exists) {
    throw new Error(`Задача с id "${id}" не найдена`);
  }

  const filteredTasks = tasks.filter((task) => task.id !== id);
  storage.setJson('tasks', filteredTasks);
};

export const useDeleteTask = (): UseMutationResult<void, unknown, string, unknown> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTask,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: getTasksQueryOptions().queryKey });
    }
  });
};
