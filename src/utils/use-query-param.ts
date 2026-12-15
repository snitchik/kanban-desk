import { useCallback, useSyncExternalStore } from 'react';

const QUERY_CHANGE_ENENT = 'query-param-changed';

const subscribe = (callback: () => void): (() => void) => {
  window.addEventListener('popstate', callback);
  window.addEventListener(QUERY_CHANGE_ENENT, callback);

  return () => {
    window.removeEventListener('popstate', callback);
    window.removeEventListener(QUERY_CHANGE_ENENT, callback);
  };
};

export function useQueryParam (
  key: string,
  defaultValue = ''
): [string, (value: string) => void] {
  const queryParam = useSyncExternalStore(
    subscribe,
    () => new URLSearchParams(window.location.search).get(key) ?? defaultValue
  );

  const updateValue = useCallback(
    (newValue: string) => {
      const url = new URL(window.location.href);

      if (newValue.trim() !== '') {
        url.searchParams.set(key, newValue);
      } else {
        url.searchParams.delete(key);
      }

      window.history.replaceState({}, '', url);

      window.dispatchEvent(new Event(QUERY_CHANGE_ENENT));
    },
    [key]
  );

  return [queryParam, updateValue];
}
