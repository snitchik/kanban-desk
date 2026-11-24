import TrashIcon from '@icons/trash.svg?react';
import { Button } from '@/components/ui/button';

export function DeleteTask() {
  return (
    <Button
      startIcon={<TrashIcon />}
      textVisible={false}
      variant='flatDanger'
    >
      Удалить задачу
    </Button>
  );
}
