import { useEffect, useMemo, useRef } from 'react';

export function debounce<T extends (...args: any[]) => any> (
  fn: T,
  delay: number = 500
): ((...args: Parameters<T>) => void) & { cancel: () => void } {
  let timerId: ReturnType<typeof setTimeout> | null = null;

  const debounced = (...args: Parameters<T>): void => {
    if (timerId !== null) clearTimeout(timerId);
    timerId = setTimeout(() => {
      fn(...args);
    }, delay);
  };

  debounced.cancel = () => {
    if (timerId !== null) {
      clearTimeout(timerId);
      timerId = null;
    }
  };

  return debounced;
}

export function useDebounceCallback<T extends (...args: any[]) => any> (
  callback: T,
  timeout: number = 500
): ((...args: Parameters<T>) => void) & { cancel: () => void } {
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  const debouncedFn = useMemo(() => debounce<T>(((...args: Parameters<T>) => {
    callbackRef.current(...args);
  }) as T, timeout), [timeout]);

  useEffect(() => () => {
    debouncedFn.cancel();
  }, [debouncedFn]);

  return debouncedFn;
}
