import cl from './column.module.css';
import { ComponentPropsWithoutRef, ReactNode, useState } from "react";
import clsx from 'clsx';
import { Button } from '@/components/ui/button';
import { DraftTaskCard } from '../draft-task/draft-task';

const draftTask = {
  type: 'todo',
  text: '',
  startDay: '',
  endDay: '',
}

export type ColumnProps = {
  title: ReactNode;
  titleIcon?: ReactNode;
  canAddTask?: boolean;
} & ComponentPropsWithoutRef<'li'>;

export function Column({
  title,
  titleIcon,
  canAddTask = false,
  className = '',
  children
}: ColumnProps) {
  const [isDraftVisible, setIsDraftVisible] = useState<boolean>(false);

  return (
    <li className={clsx(cl.column, className)}>
      <div className={cl.header}>
        <h3 className={cl.title}>
          {titleIcon}
          {title}
        </h3>

        {canAddTask && (
          <Button
            className={cl.addTask}
            onClick={() => setIsDraftVisible(true)}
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
            onConfirm={() => setIsDraftVisible(false)}
          />
        )}
        {children}
      </ul>
    </li>
  );
};
