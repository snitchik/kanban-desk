import { type ComponentPropsWithoutRef, type ElementType, type ReactNode } from 'react';
import cl from './button.module.css';
import clsx from 'clsx';

type Size = 's' | 'm';

type Variant =
| 'flatAccent' // без заливки, светло-серый в покое и синий при ховере
| 'flatDanger' // без заливки, тёмно-серый в покое и красный при ховере
| 'filledAccent' // тёмная заливка + синий color
| 'filledNeutral'; // тёмная заливка + серый color

type Shape = 'round' | 'circle';

type ButtonProps<T extends ElementType> = {
  /** Содержимое кнопки (текст или компоненты) */
  children: React.ReactNode
  /** Размер кнопки */
  size?: Size
  /** Вариант оформления кнопки */
  variant?: Variant
  /** Форма кнопки */
  shape?: Shape
  /** Принимает тег на основе которого будет строиться кнопка (a, button, Link и тд.) */
  as?: T
  /** Показывать ли текст переданный в children */
  textVisible?: boolean
  /** Иконка в начале кнопки */
  startIcon?: ReactNode
} & ComponentPropsWithoutRef<T>;

export function Button<T extends ElementType = 'button'> ({
  children,
  size = 's',
  variant = 'flatAccent',
  shape = 'round',
  textVisible = true,
  startIcon,
  as,
  className,
  onClick = () => {},
  type,
  ...props
}: ButtonProps<T>) {
  const Component = as ?? 'button';

  const rootClasses = clsx(
    cl.button,
    cl[`button_variant_${variant}`],
    cl[`button_shape_${shape}`],
    cl[`button_size_${size}`],
    className,
    { [cl.button_notVisible]: !textVisible }
  );

  const contentClasses = clsx(!textVisible ? 'visually-hidden' : '');

  return (
      <Component
        className={rootClasses}
        {...(Component === 'button' ? { type } : {})}
        onClick={onClick}
        {...props}>
        {startIcon}
        <span className={contentClasses}>{children}</span>
      </Component>
  );
}
