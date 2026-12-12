type StatusTask = 'todo' | 'in_progress' | 'review' | 'done';

export type TaskId = string;

export type Task = {
  id: TaskId,
  type: string, // TODO: временно!
  startDay: string, /* ISO YYYY-MM-DD */
  endDay: string, /* ISO YYYY-MM-DD */
  text: string,
}

export type GroupedTasks = Record<Task['type'], Task[]>;
export type SortableField = keyof Omit<Task, 'id' | 'type' | 'text'>;
export type DraftTask = Omit<Task, 'id'>;
export type TasksFilters = Partial<Pick<Task, 'text'>> & {
  allDates?: string; // Фильтр по любой из существующих дат
};

export type CreateTask = Omit<Task, 'id'>;
export type UpdateTask = Partial<Task> & Pick<Task, 'id'>;

export type TaskDTO = {
  id: TaskId;
  type: string; // TODO: временно!
  startDay: number; /* timestamp начала задачи */
  endDay: number; /* timestamp дедлайна */
  text: string;
}

export type CreateTaskDTO = Omit<TaskDTO, 'id'>;
export type UpdateTaskDTO = Partial<TaskDTO> & Pick<TaskDTO, 'id'>;

