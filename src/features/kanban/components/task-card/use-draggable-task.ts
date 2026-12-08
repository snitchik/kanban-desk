import { Task } from '../../types/task.types';
import { useDraggable } from '@dnd-kit/core';

type UseDraggableTaskParams = {
  data: Task;
  isEdit: boolean;
  isOverlay: boolean;
};

export function useDraggableTask({
  data,
  isEdit,
  isOverlay,
}: UseDraggableTaskParams) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: data.id,
    data: data,
    disabled: isEdit || isOverlay,
  });

  return { attributes, listeners, setNodeRef, isDragging };
}
