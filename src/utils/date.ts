import dayjs from 'dayjs';
import 'dayjs/locale/ru';

dayjs.locale('ru');

export type DateInput = Date | number | string;
export type DateFormatPreset = 'date' | 'dateTime' | 'time' | 'iso' | 'isoDay';
export type TimeUnit = 'day' | 'month' | 'year' | 'hour' | 'minute';

const FORMAT_MAP: Record<DateFormatPreset, string> = {
  date: 'DD.MM.YYYY',
  dateTime: 'DD.MM.YYYY HH:mm',
  time: 'HH:mm',
  iso: 'YYYY-MM-DDTHH:mm:ssZ',
  isoDay: 'YYYY-MM-DD',
};

export const dateService = {
  fromUnix(timestamp: number, isMs: boolean = true): number {
    return isMs ? dayjs(timestamp).valueOf() : dayjs.unix(timestamp).valueOf();
  },

  toUnix(date: DateInput, isMs: boolean = true): number {
    return isMs ? dayjs(date).valueOf() : dayjs(date).unix();
  },

  now(): number {
    return dayjs().valueOf();
  },

  format(date: DateInput, preset: DateFormatPreset = 'date'): string {
    return dayjs(date).format(FORMAT_MAP[preset]);
  },

  add(date: DateInput, amount: number, unit: TimeUnit): number {
    return dayjs(date).add(amount, unit).valueOf();
  },

  subtract(date: DateInput, amount: number, unit: TimeUnit): number {
    return dayjs(date).subtract(amount, unit).valueOf();
  },

  startOf(date: DateInput, unit: TimeUnit): number {
    return dayjs(date).startOf(unit).valueOf();
  },

  isBefore(dateA: DateInput, dateB: DateInput): boolean {
    return dayjs(dateA).isBefore(dayjs(dateB));
  },

  isAfter(dateA: DateInput, dateB: DateInput): boolean {
    return dayjs(dateA).isAfter(dayjs(dateB));
  },

  diff(dateA: DateInput, dateB: DateInput, unit: TimeUnit = 'day'): number {
    return dayjs(dateA).diff(dayjs(dateB), unit);
  },
};
