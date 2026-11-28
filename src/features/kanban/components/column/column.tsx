import cl from './column.module.css';
import { ComponentPropsWithoutRef, ReactNode } from "react";
import { Task } from "../../types/task.types";
import { TaskCard } from "../task-card/task-card";
import clsx from 'clsx';

type ColumnProps = {
  title: ReactNode;
  list: Task[];
  titleIcon?: ReactNode;
  headerActions?: ReactNode;
} & ComponentPropsWithoutRef<'li'>;

export function Column({ title, list, titleIcon, headerActions, className = '' }: ColumnProps) {
  return (
    <li className={clsx(cl.column, className)}>
      <div className={cl.header}>
        <h3 className={cl.title}>
          {titleIcon}
          {title}
        </h3>

        {headerActions ?? null}
      </div>

      <ul className={cl.tasks}>
        {list.map((task) => {
          return (<TaskCard key={task.id} className={cl.tasksItem} data={task} />)
        })}
      </ul>
    </li>
  );
}
