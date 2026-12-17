import { type UseMutationResult, useMutation, useQueryClient, type QueryKey } from '@tanstack/react-query';
import { storage } from '@/libs/storage';
import { type Task, type TaskDTO, type UpdateTask } from '../types/task.types';
import { tasksKeys } from './get-tasks';
import { delay } from './storage-helpers';
import { mapToTask, mapToUpdateTaskDTO } from './task.mappers';

export const updateTask = async (data: UpdateTask): Promise<Task> => {
  await delay();
  const tasks = storage.getJson<TaskDTO[]>('tasks', null);

  if (tasks === null || tasks.length === 0) {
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

interface UpdateTaskContext {
  previousLists: Array<[QueryKey, Task[] | undefined]>
};

export const useUpdateTask = (): UseMutationResult<Task, unknown, UpdateTask, UpdateTaskContext> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateTask,
    onMutate: async (newTaskData: UpdateTask) => {
      await queryClient.cancelQueries({ queryKey: tasksKeys.all });
      const previousLists = queryClient.getQueriesData<Task[]>({ queryKey: tasksKeys.all });

      queryClient.setQueriesData<Task[]>(
        { queryKey: tasksKeys.all },
        (oldTasks) => {
          if (!Array.isArray(oldTasks)) return oldTasks;

          return oldTasks.map((task) =>
            task.id === newTaskData.id ? { ...task, ...newTaskData } : task
          );
        }
      );

      return { previousLists };
    },

    onError: (_err, _newTaskData, context) => {
      context?.previousLists.forEach(([queryKey, previousTasks]) => {
        queryClient.setQueryData(queryKey, previousTasks);
      });
    },

    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: tasksKeys.all });
    }
  });
};
