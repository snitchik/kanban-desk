import { dateService } from "@/utils/date";
import { Task, TaskDTO, UpdateTask, UpdateTaskDTO } from "../types/task.types";

export const mapToTask = (data: TaskDTO): Task => {
  return {
    ...data,
    startDay: dateService.format(data.startDay, 'isoDay'),
    endDay: dateService.format(data.endDay, 'isoDay'),
  };
};

export const mapToUpdateTaskDTO = (data: UpdateTask): UpdateTaskDTO => {
  return {
    ...data,
    startDay: data.startDay ? dateService.toUnix(data.startDay) : undefined,
    endDay: data.endDay ? dateService.toUnix(data.endDay) : undefined,
  };
};
