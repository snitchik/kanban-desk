import { type Task } from '../../types/task.types';
import { type DraggableAttributes, type DraggableSyntheticListeners, useDraggable } from '@dnd-kit/core';

interface UseDraggableTaskParams {
  data: Task
  isEdit: boolean
  isOverlay: boolean
}

export function useDraggableTask ({
  data,
  isEdit,
  isOverlay
}: UseDraggableTaskParams): {
    attributes: DraggableAttributes
    listeners: DraggableSyntheticListeners
    setNodeRef: (element: HTMLElement | null) => void
    isDragging: boolean
  } {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: data.id,
    data,
    disabled: isEdit || isOverlay
  });

  return { attributes, listeners, setNodeRef, isDragging };
}
