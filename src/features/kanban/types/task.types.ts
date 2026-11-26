type StatusTask = 'todo' | 'in_progress' | 'review' | 'done';

export type TaskId = string;

export type Task = {
  /** id задачи */
  id: TaskId,
  /** статус задачи */
  // type: StatusTask,
  type: string, // TODO: временно!
  /** timestamp начала задачи */
  startDay: number,
  /** timestamp дедлайна */
  endDay: number,
  /** описание задачи */
  text: string,
}

export type GroupedTasks = Record<Task['type'], Task[]>;
export type SortableField = keyof Omit<Task, 'id' | 'type' | 'text'>;

export type CreateTask = Omit<Task, 'id'>;
export type UpdateTask = Partial<Task> & Pick<Task, 'id'>;
