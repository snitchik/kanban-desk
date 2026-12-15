import cl from './column.module.css';
import { type ComponentPropsWithoutRef, type ReactNode, useState } from 'react';
import clsx from 'clsx';
import { Button } from '@/components/ui/button';
import { useColumnDroppable } from './use-column-droppable';
import { DraftTaskCard } from '../draft-task/draft-task';

const draftTask = {
  type: 'todo',
  text: '',
  startDay: '',
  endDay: ''
};

export type ColumnProps = {
  id: string
  title: ReactNode
  titleIcon?: ReactNode
  canAddTask?: boolean
} & ComponentPropsWithoutRef<'li'>;

export function Column ({
  id,
  title,
  titleIcon,
  canAddTask = false,
  className = '',
  children
}: ColumnProps) {
  const { setNodeRef, rootClasses } = useColumnDroppable({ id });
  const [isDraftVisible, setIsDraftVisible] = useState<boolean>(false);

  return (
    <li ref={setNodeRef} className={clsx(cl.column, rootClasses, className)}>
      <div className={cl.header}>
        <h3 className={cl.title}>
          {titleIcon}
          {title}
        </h3>

        {canAddTask && (
          <Button
            className={cl.addTask}
            onClick={() => { setIsDraftVisible(true); }}
            disabled={isDraftVisible}
            >+ Добавить
          </Button>
        )}
      </div>

      <ul className={cl.tasks}>
        {isDraftVisible && (
          <DraftTaskCard
            className={cl.tasksItem}
            data={draftTask}
            onConfirm={() => { setIsDraftVisible(false); }}
          />
        )}
        {children}
      </ul>
    </li>
  );
};
