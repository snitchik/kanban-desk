import cl from './task-card.module.css';
import { ComponentPropsWithoutRef, type ReactElement } from 'react';
import clsx from 'clsx';
import { formatDate } from '@/utils/formatDate';
import { Task } from '../../types/task.types';
import { TaskParam } from '../task-param/task-param';
import { DeleteTask } from '../delete-task/delete-task';
import { EditTask } from '../edit-task/edit-task';
import { Button } from '@/components/ui/button';
import CheckIcon from '@icons/check.svg?react';
import CrossIcon from '@icons/cross.svg?react';

type TaskCardProps = {
  data: Task;
  isEdit?: boolean;
} & ComponentPropsWithoutRef<'li'>;

export function TaskCard({ className, data, isEdit = false }: TaskCardProps): ReactElement<TaskCardProps> {
  const isExpired = (Date.now() > data.endDay) && data.type !== 'done';
  const taskClasses = clsx(cl.task, className, {
    [cl.task_editable]: isEdit,
    [cl.task_expired]: isExpired,
  });

  return (
    <li className={taskClasses}>
      <ul className={cl.params}>
        <TaskParam title={'Начало:'} value={formatDate(data.startDay)} isEdit={isEdit} />
        <TaskParam
          title={'Окончание:'}
          value={formatDate(data.endDay)}
          isEdit={isEdit}
          variant={isExpired ? 'danger' : 'default'}
        />
        <TaskParam title={'Описание:'} value={data.text} isEdit={isEdit} />
      </ul>

      <ul className={cl.controls}>
        <li><EditTask /></li>
        <li><DeleteTask id={data.id} /></li>
      </ul>

      {isEdit && (
        <ul className={cl.confirmControls}>
          <li>
            <Button
              variant='filledNeutral'
              startIcon={<CrossIcon />}
              textVisible={false}
              shape='circle'
              size='m'
            >Отменить
            </Button>
          </li>
          <li>
            <Button
              variant='filledAccent'
              startIcon={<CheckIcon />}
              textVisible={false}
              shape='circle'
              size='m'
            >Сохранить
            </Button>
          </li>
        </ul>
      )}
    </li>
  );
}
