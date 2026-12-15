import { useDroppable } from '@dnd-kit/core';
import clsx from 'clsx';
import cl from './column.module.css';

interface UseColumnDroppableParams {
  id: string
};

export function useColumnDroppable ({ id }: UseColumnDroppableParams) {
  const { isOver, setNodeRef } = useDroppable({ id });
  const rootClasses = clsx({ [cl.droppable]: isOver });

  return { isOver, setNodeRef, rootClasses };
}
