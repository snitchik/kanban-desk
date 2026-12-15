import TrashIcon from '@icons/trash.svg?react';
import { Button } from '@/components/ui/button';
import { type TaskId } from '../../types/task.types';
import { useDeleteTask } from '../../api/delete-task';

interface DeleteTaskProps {
  id: TaskId
};

export function DeleteTask ({ id }: DeleteTaskProps) {
  const { mutate: deleteTask, isLoading } = useDeleteTask();

  const handleDelete = () => {
    deleteTask(id);
  };

  return (
    <Button
      startIcon={<TrashIcon />}
      textVisible={false}
      variant='flatDanger'
      onClick={handleDelete}
      disabled={isLoading}
    >
      Удалить задачу
    </Button>
  );
}
