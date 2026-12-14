import { dateService } from "@/utils/date";
import { Task } from "../types/task.types";

export const isExpiredTask = (endDay: Task['endDay'], status: Task['type']) => {
  return dateService.isBefore(endDay, Date.now()) && status !== 'done';
}
