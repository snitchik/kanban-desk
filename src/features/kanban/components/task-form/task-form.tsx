import cl from './task-form.module.css';
import { dateService } from '@/utils/date';
import { type DraftTask, type Task } from '../../types/task.types';
import { type SubmitHandler, useForm } from 'react-hook-form';
import { TextField } from '@/components/ui/text-field';
import { Button } from '@/components/ui/button';
import CheckIcon from '@icons/check.svg?react';
import CrossIcon from '@icons/cross.svg?react';

export interface TaskFormValues {
  startDay: string
  endDay: string
  text: string
}

interface TaskFormProps {
  data: Task | DraftTask
  isLoading: boolean
  onCancel: () => void
  onSubmit: (values: TaskFormValues) => void
  className?: string
}

export function TaskForm ({
  data,
  isLoading,
  className = '',
  onCancel,
  onSubmit
}: TaskFormProps) {
  const { register, handleSubmit } = useForm<TaskFormValues>({
    defaultValues: {
      startDay: dateService.format(data.startDay, 'isoDay'),
      endDay: dateService.format(data.endDay, 'isoDay'),
      text: data.text
    }
  });

  const submit: SubmitHandler<TaskFormValues> = (values) => {
    onSubmit(values);
  };

  return (
    <li className={`${cl.task} ${className}`}>
      <form onSubmit={(e) => {
        handleSubmit(submit)(e).catch(() => {});
      }}>
        <ul className={cl.params}>
          <li>
            <TextField
              label="Начало:"
              size="s"
              shape="round"
              labelPosition="left"
              variant="outlined"
              type="date"
              disabled={isLoading}
              {...register('startDay')}
            />
          </li>

          <li>
            <TextField
              label="Окончание:"
              size="s"
              shape="round"
              labelPosition="left"
              variant="outlined"
              type="date"
              disabled={isLoading}
              {...register('endDay')}
            />
          </li>

          <li>
            <TextField
              label="Описание:"
              size="s"
              shape="round"
              labelPosition="left"
              variant="outlined"
              placeholder="Разработать план по внедрению новой функциональности."
              disabled={isLoading}
              {...register('text')}
            />
          </li>
        </ul>

        <ul className={cl.confirmControls}>
          <li>
            <Button
              variant="filledNeutral"
              startIcon={<CrossIcon />}
              textVisible={false}
              shape="circle"
              size="m"
              type="button"
              disabled={isLoading}
              onClick={onCancel}
            >
              Отменить
            </Button>
          </li>

          <li>
            <Button
              variant="filledAccent"
              startIcon={<CheckIcon />}
              textVisible={false}
              shape="circle"
              size="m"
              type="submit"
              disabled={isLoading}
            >
              Сохранить
            </Button>
          </li>
        </ul>
      </form>
    </li>
  );
}
