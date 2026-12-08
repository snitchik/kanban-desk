import { useMutation, useQueryClient } from '@tanstack/react-query';
import { storage } from '@/libs/storage';
import { Task, TaskDTO, UpdateTask } from '../types/task.types';
import { getTasksQueryOptions } from './get-tasks';
import { delay } from './storage-helpers';
import { mapToTask, mapToUpdateTaskDTO } from './task.mappers';

export const updateTask = async (data: UpdateTask): Promise<Task> => {
  await delay();
  const tasks = storage.getJson<TaskDTO[]>('tasks', null);

  if (!tasks || tasks.length === 0) {
    throw new Error('Не удалось обновить задачу: список задач пуст');
  }

  const updatedTaskIndex = tasks.findIndex((task) => task.id === data.id);

  if (updatedTaskIndex === -1) {
    throw new Error(`Задача с id "${data.id}" не найдена`);
  }

  const updatedTask = { ...tasks[updatedTaskIndex], ...mapToUpdateTaskDTO(data) };
  const updatedTasks = [...tasks];
  updatedTasks[updatedTaskIndex] = updatedTask;

  storage.setJson('tasks', updatedTasks);
  return mapToTask(updatedTask);
};

export const useUpdateTask = () => {
  const queryClient = useQueryClient();
  const queryKey = getTasksQueryOptions().queryKey!;

  return useMutation({
    mutationFn: updateTask,

    onMutate: async (newTaskData: UpdateTask) => {
      await queryClient.cancelQueries({ queryKey });
      const previousTasks = queryClient.getQueryData<Task[]>(queryKey);

      queryClient.setQueryData<Task[]>(queryKey, (oldTasks) => {
        if (!oldTasks) return [];
        return oldTasks.map((task) =>
          task.id === newTaskData.id ? { ...task, ...newTaskData } : task
        );
      });

      return { previousTasks };
    },

    onError: (_err, _newTaskData, context) => {
      if (context?.previousTasks) {
        queryClient.setQueryData(queryKey, context.previousTasks);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey });
    },
  });
};
