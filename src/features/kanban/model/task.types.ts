type StatusTask = 'todo' | 'in_progress' | 'review' | 'done';

export type Task = {
  /** id задачи */
  id: number,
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
