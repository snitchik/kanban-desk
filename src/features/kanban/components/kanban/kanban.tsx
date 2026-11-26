import cl from './kanban.module.css';
import { Task } from '../../types/task.types';
import { Column } from '../column/column';
import HappyIcon from '@icons/happy-alt.svg?react';
import SmileIcon from '@icons/smile.svg?react';
import UpsideDownIcon from '@icons/upside-down.svg?react';
import GhostIcon from '@icons/ghost.svg?react';
import { AddTask } from '../add-task/add-task';
import clsx from 'clsx';


type KanbanBoardProps = {
  tasks: Task[];
  className?: string;
};

export function Kanban({ tasks, className = '' }: KanbanBoardProps) {
  return (
    <ul className={clsx(cl.columns, className)}>
      <Column className={cl.column} title='To Do' titleIcon={<HappyIcon />} list={tasks} headerActions={<AddTask />} />
      <Column className={cl.column} title='In Progress' titleIcon={<SmileIcon />} list={tasks} />
      <Column className={cl.column} title='Review' titleIcon={<UpsideDownIcon />} list={tasks} />
      <Column className={cl.column} title='Done' titleIcon={<GhostIcon />} list={tasks} />
    </ul>
  );
}
