import { useCreateTask } from "../../api/create-task";
import { DraftTask } from "../../types/task.types";
import { TaskForm, TaskFormValues } from "../task-form/task-form";

type DraftTaskCardProps = {
  data: DraftTask;
  onConfirm?: () => void;
  className?: string;
};

export function DraftTaskCard({
  data,
  onConfirm,
  className = '',
}: DraftTaskCardProps) {
  const { mutate: createTask, isLoading } = useCreateTask();

  return (
    <TaskForm
      className={className}
      data={data}
      isLoading={isLoading}
      onCancel={() => onConfirm?.()}
      onSubmit={(values: TaskFormValues) => {
        createTask(
          { type: data.type, ...values },
          { onSuccess: () => onConfirm?.() },
        );
      }}
    />
  );
}
