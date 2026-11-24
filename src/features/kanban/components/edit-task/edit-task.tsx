import { Button } from '@/components/ui/button';
import EditIcon from '@icons/edit.svg?react';

export function EditTask() {
  return (
    <Button
      startIcon={<EditIcon />}
      textVisible={false}
    >
      Изменить задачу
    </Button>
  );
}
