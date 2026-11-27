import { Button } from '@/components/ui/button';
import EditIcon from '@icons/edit.svg?react';

type EditTaskProps = {
  onClick: () => void;
}

export function EnableTaskEditing({ onClick }: EditTaskProps) {
  return (
    <Button
      startIcon={<EditIcon />}
      textVisible={false}
      onClick={onClick}
    >
      Изменить задачу
    </Button>
  );
}
