import { type ComponentPropsWithoutRef, type ReactNode, useId } from 'react';
import clsx from 'clsx';
import cl from './text-field.module.css';

type InputType = 'text' | 'email' | 'password' | 'search' | 'tel' | 'url' | 'number';
type Size = 'm' | 's';
type Shape = 'round' | 'circle';
type LabelPosition = 'left' | 'inside';
type Variant = 'filled' | 'outlined';

type TextFieldProps = {
  /** Текст метки поля ввода */
  label: string;
  /** Расположение метки */
  labelPosition?: LabelPosition;
  /** Тип поля ввода */
  type?: InputType;
  /** Размер поля */
  size?: Size;
  /** Форма поля */
  shape?: Shape;
  /** Визуальный вариант */
  variant?: Variant;
  /** Иконка слева внутри поля */
  leftIcon?: ReactNode;
  /** Атрибут size из HTML */
  htmlSize?: number;
} & Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'size'>;

export function TextField({
  label,
  labelPosition = 'inside',
  type = 'text',
  size = 'm',
  shape = 'circle',
  variant = 'filled',
  leftIcon,
  htmlSize,
  className,
  placeholder = '',
  ...inputProps
}: TextFieldProps) {
  const id = useId();
  const hasLeftIcon = Boolean(leftIcon);

  return (
    <div
      className={clsx(
        cl.textField,
        cl[`textField_layout_${labelPosition}`],
        className,
      )}
    >
      {hasLeftIcon && <span className={cl.leftIcon}>{leftIcon}</span>}

      <input
        {...inputProps}
        id={id}
        type={type}
        size={htmlSize}
        placeholder={placeholder}
        className={clsx(
          cl.input,
          cl[`input_size_${size}`],
          cl[`input_shape_${shape}`],
          cl[`input_variant_${variant}`],
          leftIcon && cl.input_leftIcon,
        )}
      />

      <label
        className={clsx(cl.label, hasLeftIcon && cl.label_leftIcon)}
        htmlFor={id}
        title={label}
      >
        {label}
      </label>
    </div>
  );
}
