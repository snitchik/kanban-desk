const STORAGE_PREFIX = 'kanbanboard_app_';

export type StorageKey = 'tasks';

export const storage = {
  getJson: <T>(key: StorageKey, fallback: T | null): T | null => {
    try {
      const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${key}`);
      if (raw === null || raw === '') return fallback;
      return JSON.parse(raw) as T;
    } catch (error) {
      throw new Error(`Ошибка чтения данных из хранилища (ключ: ${key})`, {
        cause: error
      });
    }
  },

  setJson: <T>(key: StorageKey, value: T): void => {
    try {
      window.localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(value));
    } catch (error) {
      throw new Error('Не удалось сохранить данные (возможно, переполнена память)', {
        cause: error
      });
    }
  }
};
