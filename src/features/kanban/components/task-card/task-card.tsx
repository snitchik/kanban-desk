import cl from './task-card.module.css';
import { useState } from 'react';
import clsx from 'clsx';
import { Task } from '../../types/task.types';
import { TaskParam } from '../task-param/task-param';
import { DeleteTask } from '../delete-task/delete-task';
import { EnableTaskEditing } from '../enable-task-editing/enable-task-editing';
import { dateService } from '@/utils/date';
import { useUpdateTask } from '../../api/update-task';
import { TaskForm } from '../task-form/task-form';

type TaskCardProps = {
  data: Task;
  className?: string;
};

export function TaskCard({
  data,
  className,
}: TaskCardProps) {
  const [isEdit, setIsEdit] = useState(false);
  const { mutate: updateTask, isLoading } = useUpdateTask();

  if (isEdit) {
    return (
      <TaskForm
        data={data}
        isLoading={isLoading}
        onCancel={() => setIsEdit(false)}
        onSubmit={(values) => {
          updateTask({ id: data.id, ...values });
          setIsEdit(false);
        }}
      />
    );
  }

  const isExpired = dateService.isBefore(data.endDay, Date.now()) && data.type !== 'done';

  return (
    <li
      className={clsx(cl.task, className, {
        [cl.expired]: isExpired,
      })}
    >
      <ul className={cl.controls}>
        <li><EnableTaskEditing onClick={() => setIsEdit(true)} /></li>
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
    </li>
  );
}
