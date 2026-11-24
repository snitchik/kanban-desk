const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
});

/**
 * Форматирует timestamp в строку вида DD.MM.YYYY
 * @param {number | string | null | undefined} timestamp - метка времени (в мс или секундах)
 * @param {boolean} isSeconds - передан ли timestamp в секундах (по умолчанию false)
 * @returns {string}
 */
export function formatDate(
  timestamp: number | string | null | undefined,
  isSeconds = false
): string {
  if (timestamp === null || timestamp === undefined || timestamp === '') {
    return '';
  }

  const numericTs = Number(timestamp);
  if (Number.isNaN(numericTs)) {
    return '';
  }

  const ms = isSeconds ? numericTs * 1000 : numericTs;
  return dateFormatter.format(ms);
}
