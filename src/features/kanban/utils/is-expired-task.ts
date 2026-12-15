import { dateService } from '@/utils/date';
import { type Task } from '../types/task.types';

export const isExpiredTask = (endDay: Task['endDay'], status: Task['type']): boolean => {
  return dateService.isBefore(endDay, Date.now()) && status !== 'done';
};
