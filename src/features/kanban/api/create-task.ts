import { useMutation, useQueryClient } from '@tanstack/react-query';
import { CreateTask, Task } from '../types/task.types';
import { getTasks, getTasksQueryOptions } from './get-tasks';
import { delay } from './storage-helpers';
import { storage } from '@/libs/storage';

export const createTask = async (data: CreateTask): Promise<Task> => {
  await delay();
  const tasks = await getTasks();

  if (!tasks) {
    throw new Error('Не удалось создать задачу: хранилище задач не инициализировано');
  }

  const newTask: Task = { id: crypto.randomUUID(), ...data };
  storage.setJson('tasks', [...tasks, newTask]);
  return newTask;
};

export const useCreateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: getTasksQueryOptions().queryKey });
    },
  });
};
