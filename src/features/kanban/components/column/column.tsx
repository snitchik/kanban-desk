import cl from './column.module.css';
import { ComponentPropsWithoutRef, ReactNode, useState } from "react";
import { Task } from "../../types/task.types";
import { TaskCard } from "../task-card/task-card";
import clsx from 'clsx';
import { AddTask } from '../add-task/add-task';
import { Button } from '@/components/ui/button';

const draftTask = {
  type: 'todo',
  text: '',
  startDay: '',
  endDay: '',
}

type ColumnProps = {
  title: ReactNode;
  list: Task[];
  titleIcon?: ReactNode;
  canAddTask?: boolean;
} & ComponentPropsWithoutRef<'li'>;

export function Column({ title, list, titleIcon, canAddTask = false, className = '' }: ColumnProps) {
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
          <TaskCard
            className={cl.tasksItem}
            data={draftTask}
            isDraft
            onConfirm={() => setIsDraftVisible(false)}
          />
        )}
        {list.map((task) => {
          return (<TaskCard key={task.id} className={cl.tasksItem} data={task} isDraft={false} />)
        })}
      </ul>
    </li>
  );
}
