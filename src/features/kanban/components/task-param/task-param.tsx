import { TextField } from '@/components/ui/text-field';
import cl from './task-param.module.css';
import { useId } from 'react';

type TaskParamProps = {
  title: string;
  value: string;
  isEdit?: boolean;
}

/** Обязательно использовать внутри ul/ol */
export function TaskParam({
  title,
  value,
  isEdit = false,
}: TaskParamProps) {
  const id = useId();

  return (
    <li className={cl.param}>
      {
      !!isEdit
        ? (
          <>
            <TextField
              label={title}
              size='s'
              shape='round'
              labelPosition='left'
              variant='outlined'
              placeholder='10.12.2025'
            />
          </>
        )
        : (
          <>
            <p className={cl.paramTitle}>{title}</p>
            <p className={cl.paramValue}>{value}</p>
          </>
        )
      }
    </li>
  )
}
