import { TextField } from '@/components/ui/text-field';
import cl from './task-param.module.css';
import { ComponentProps, useId } from 'react';
import clsx from 'clsx';

type TaskParamProps = {
  title: string;
  value: string;
  variant?: 'default' | 'danger';
};

/** Обязательно использовать внутри ul/ol */
export function TaskParam({
  title,
  value,
  variant = 'default',
}: TaskParamProps) {
  return (
    <li className={cl.param}>
      <p className={cl.paramTitle}>{title}</p>
      <p className={clsx(cl.paramValue, {[cl.paramValue_danger]: variant === 'danger'})}>{value}</p>
    </li>
  )
}
