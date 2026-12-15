import { type UseMutationResult, useMutation, useQueryClient } from '@tanstack/react-query';
import { type DraftTask, type CreateTask, type Task } from '../types/task.types';
import { getTasks, getTasksQueryOptions } from './get-tasks';
import { delay } from './storage-helpers';
import { storage } from '@/libs/storage';

export const createTask = async (data: CreateTask): Promise<Task> => {
  await delay();
  const tasks = await getTasks();

  const newTask: Task = { id: crypto.randomUUID(), ...data };
  storage.setJson('tasks', [...tasks, newTask]);
  return newTask;
};

export const useCreateTask = (): UseMutationResult<Task, Error, DraftTask> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTask,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: getTasksQueryOptions().queryKey });
    }
  });
};
