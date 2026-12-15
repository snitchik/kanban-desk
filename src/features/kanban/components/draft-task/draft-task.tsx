import { useCreateTask } from '../../api/create-task';
import { type DraftTask } from '../../types/task.types';
import { TaskForm, type TaskFormValues } from '../task-form/task-form';

interface DraftTaskCardProps {
  data: DraftTask
  onConfirm?: () => void
  className?: string
}

export function DraftTaskCard ({
  data,
  onConfirm,
  className = ''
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
          { onSuccess: () => onConfirm?.() }
        );
      }}
    />
  );
}
