import cl from './kanban.module.css';
import { Task } from '../../types/task.types';
import { Column } from '../column/column';
import HappyIcon from '@icons/happy-alt.svg?react';
import SmileIcon from '@icons/smile.svg?react';
import UpsideDownIcon from '@icons/upside-down.svg?react';
import GhostIcon from '@icons/ghost.svg?react';
import { AddTask } from '../add-task/add-task';
import clsx from 'clsx';
import { ReactNode, useMemo } from 'react';
import { groupTasksByStatus } from '../../utils/group-tasks-by-status';
import { sortGroupedTasksByField } from '../../utils/sort-tasks';

type Column = {
  id: Task['type'];
  title: string;
  icon: ReactNode;
  headerActions?: ReactNode;
}

const COLUMN_CONFIG: Column[] = [
  {id: 'todo', title: 'To Do', icon: <HappyIcon />, headerActions: <AddTask /> },
  {id: 'in_progress', title: 'In Progress', icon: <SmileIcon /> },
  {id: 'review', title: 'Review', icon: <UpsideDownIcon /> },
  {id: 'done', title: 'Done', icon: <GhostIcon /> },
]

type KanbanBoardProps = {
  tasks: Task[];
  className?: string;
};

export function Kanban({ tasks, className = '' }: KanbanBoardProps) {
  const taskByStatus = useMemo(() => sortGroupedTasksByField(
    groupTasksByStatus(tasks),
    { field: 'startDay' }
  ), [tasks]);

  return (
    <ul className={clsx(cl.columns, className)}>
      {COLUMN_CONFIG.map(({id, title, icon, headerActions}) => (
        <Column
          key={id}
          className={cl.column}
          title={title}
          titleIcon={icon}
          list={taskByStatus[id]}
          headerActions={headerActions}
        />
      ))}
    </ul>
  );
}
