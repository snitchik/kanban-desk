import cl from './kanban.module.css';
import { type Task } from '../../types/task.types';
import { Column } from '../column/column';
import HappyIcon from '@icons/happy-alt.svg?react';
import SmileIcon from '@icons/smile.svg?react';
import UpsideDownIcon from '@icons/upside-down.svg?react';
import GhostIcon from '@icons/ghost.svg?react';
import clsx from 'clsx';
import { type ReactNode, useMemo } from 'react';
import { groupTasksByStatus } from '../../utils/group-tasks-by-status';
import { sortGroupedTasksByField } from '../../utils/sort-tasks';
import { TaskCard } from '../task-card/task-card';
import { useUpdateTask } from '../../api/update-task';
import { KanbanDndProvider } from './kanban-dnd-provider';

interface ColumnConfig {
  id: Task['type']
  title: string
  icon: ReactNode
  canAddTask?: boolean
};

const COLUMN_CONFIG: ColumnConfig[] = [
  { id: 'todo', title: 'To Do', icon: <HappyIcon />, canAddTask: true },
  { id: 'in_progress', title: 'In Progress', icon: <SmileIcon /> },
  { id: 'review', title: 'Review', icon: <UpsideDownIcon /> },
  { id: 'done', title: 'Done', icon: <GhostIcon /> }
];

interface KanbanBoardProps {
  tasks: Task[]
  className?: string
}

export function Kanban ({ tasks, className = '' }: KanbanBoardProps) {
  const { mutate: updateTask } = useUpdateTask();
  const taskByStatus = useMemo(() => sortGroupedTasksByField(
    groupTasksByStatus(tasks),
    { field: 'startDay' }
  ), [tasks]);

  return (
    <KanbanDndProvider onTaskMove={updateTask}>
      <ul className={clsx(cl.columns, className)}>
        {COLUMN_CONFIG.map(({ id, title, icon, canAddTask }) => (
          <Column
            key={id}
            id={id}
            className={cl.column}
            title={title}
            titleIcon={icon}
            canAddTask={canAddTask}
          >
            {taskByStatus[id].map((task) => (
              <TaskCard key={task.id} data={task} />
            ))}
          </Column>
        ))}
      </ul>
    </KanbanDndProvider>
  );
}
