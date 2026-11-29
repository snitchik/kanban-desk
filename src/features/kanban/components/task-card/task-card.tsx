import cl from './task-card.module.css';
import { ComponentPropsWithoutRef, useState, type ReactElement } from 'react';
import clsx from 'clsx';
import { DraftTask, Task } from '../../types/task.types';
import { TaskParam } from '../task-param/task-param';
import { DeleteTask } from '../delete-task/delete-task';
import { EnableTaskEditing } from '../enable-task-editing/enable-task-editing';
import { Button } from '@/components/ui/button';
import CheckIcon from '@icons/check.svg?react';
import CrossIcon from '@icons/cross.svg?react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { TextField } from '@/components/ui/text-field';
import { dateService } from '@/utils/date';
import { useUpdateTask } from '../../api/update-task';
import { useCreateTask } from '../../api/create-task';

type FormValues = {
  startDay: string;
  endDay: string;
  text:  string;
  type?: string;
}

type DraftTaskProps = {
  data: DraftTask;
  isDraft: true;
}

type RegularTaskProps = {
  data: Task;
  isDraft: false;
};

type TaskCardProps = {
  onConfirm?: () => void;
} & (DraftTaskProps | RegularTaskProps) & ComponentPropsWithoutRef<'li'>;

export function TaskCard({
  className,
  data,
  isDraft,
  onConfirm,
}: TaskCardProps): ReactElement<TaskCardProps> {
  const { mutate: updateTask, isLoading: isUpdateLoading } = useUpdateTask();
  const { mutate: createTask, isLoading: isCreateLoading } = useCreateTask();
  const { register, handleSubmit } = useForm<FormValues>({defaultValues: {
    startDay: dateService.format(data.startDay, 'isoDay'),
    endDay: dateService.format(data.endDay, 'isoDay'),
    text: data.text,
  }});
  const [isEdit, setIsEdit] = useState(false);

  const isExpired = (dateService.isBefore(data.endDay, Date.now())) && data.type !== 'done';
  const taskClasses = clsx(cl.task, className, {
    [cl.task_editable]: isEdit || isDraft,
    [cl.task_expired]: isExpired,
  });

  const handleEditClick = () => setIsEdit(true);
  const handleCancelEdit = () => setIsEdit(false);

  const onSubmit: SubmitHandler<FormValues> = (payload) => {
    if (!isDraft) updateTask({ id: data.id, ...payload });
    else createTask({ type: data.type, ...payload });
    if (onConfirm) onConfirm();
    setIsEdit(false);
  }

  return (
    <li className={taskClasses}>
      <ul className={cl.controls}>
        <li><EnableTaskEditing onClick={handleEditClick} /></li>
        {!isDraft && <li><DeleteTask id={data.id} /></li>}
      </ul>

      {isEdit || isDraft ? (
        <form aria-disabled={!isEdit} onSubmit={handleSubmit(onSubmit)}>
          <ul className={cl.params}>
            <TextField
              label={'Начало:'}
              size='s'
              shape='round'
              labelPosition='left'
              variant='outlined'
              type='date'
              {...register('startDay')}
              disabled={isUpdateLoading}
            />
            <TextField
              label={'Окончание:'}
              size='s'
              shape='round'
              labelPosition='left'
              variant='outlined'
              type='date'
              disabled={isUpdateLoading}
              {...register('endDay')}
            />
            <TextField
              label={'Описание:'}
              size='s'
              shape='round'
              labelPosition='left'
              variant='outlined'
              placeholder='Разработать план по внедрению новой функциональности.'
              {...register('text')}
            />
          </ul>

          <ul className={cl.confirmControls}>
            <li>
              <Button
                variant='filledNeutral'
                startIcon={<CrossIcon />}
                textVisible={false}
                shape='circle'
                size='m'
                type='button'
                onClick={handleCancelEdit}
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
                type='submit'
              >Сохранить
              </Button>
            </li>
          </ul>
        </form>
      ) : (
        <ul className={cl.params}>
          <TaskParam title={'Начало:'} value={dateService.format(data.startDay, 'date')} />
          <TaskParam title={'Окончание:'} value={dateService.format(data.endDay, 'date')} variant={isExpired ? 'danger' : 'default'} />
          <TaskParam title={'Описание:'} value={data.text} />
        </ul>
      )}
    </li>
  );
}
