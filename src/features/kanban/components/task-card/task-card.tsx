import cl from './task-card.module.css';
import { useState } from 'react';
import clsx from 'clsx';
import { type Task } from '../../types/task.types';
import { TaskParam } from '../task-param/task-param';
import { DeleteTask } from '../delete-task/delete-task';
import { EnableTaskEditing } from '../enable-task-editing/enable-task-editing';
import { dateService } from '@/utils/date';
import { useUpdateTask } from '../../api/update-task';
import { TaskForm } from '../task-form/task-form';
import { useDraggableTask } from './use-draggable-task';
import { isExpiredTask } from '../../utils/is-expired-task';

interface TaskCardProps {
  data: Task
  isOverlay?: boolean
  className?: string
}

export function TaskCard ({
  data,
  isOverlay = false,
  className
}: TaskCardProps) {
  const Component = isOverlay ? 'div' : 'li';
  const [isEdit, setIsEdit] = useState(false);
  const { mutate: updateTask, isLoading } = useUpdateTask();

  const { attributes, listeners, setNodeRef, isDragging } = useDraggableTask({
    data,
    isEdit,
    isOverlay
  });

  const dndProps = isOverlay ? {} : { ref: setNodeRef, ...attributes, ...listeners };

  if (isEdit) {
    return (
      <TaskForm
        data={data}
        isLoading={isLoading}
        onCancel={() => { setIsEdit(false); }}
        onSubmit={(values) => {
          updateTask({ id: data.id, ...values });
          setIsEdit(false);
        }}
      />
    );
  }

  const isExpired = isExpiredTask(data.endDay, data.type);

  return (
    <Component
      {...dndProps}
      className={clsx(cl.task, className, {
        [cl.expired]: isExpired,
        [cl.overlay]: isDragging && !isOverlay
      })}
    >
      <ul className={cl.controls}>
        <li><EnableTaskEditing onClick={() => { setIsEdit(true); }} /></li>
        <li><DeleteTask id={data.id} /></li>
      </ul>

      <ul className={cl.params}>
        <TaskParam
          title="Начало:"
          value={dateService.format(data.startDay, 'date')}
        />
        <TaskParam
          title="Окончание:"
          value={dateService.format(data.endDay, 'date')}
          variant={isExpired ? 'danger' : 'default'}
        />
        <TaskParam title="Описание:" value={data.text} />
      </ul>
    </Component>
  );
}
