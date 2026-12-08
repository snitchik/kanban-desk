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
  const dto: UpdateTaskDTO = { id: data.id };

  if (data.startDay !== undefined) dto.startDay = dateService.toUnix(data.startDay);
  if (data.endDay !== undefined) dto.endDay = dateService.toUnix(data.endDay);
  if (data.text !== undefined) dto.text = data.text;
  if (data.type !== undefined) dto.type = data.type;

  return dto;
};
