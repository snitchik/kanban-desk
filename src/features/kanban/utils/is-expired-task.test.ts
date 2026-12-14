import { dateService } from '@/utils/date';
import { isExpiredTask } from './is-expired-task';

jest.mock('@/utils/date', () => ({
  dateService: {
    isBefore: jest.fn(),
  },
}));

const isBeforeMock = jest.mocked(dateService.isBefore);

describe('isExpiredTask', () => {
  const MOCK_NOW = 1778846400000; // 15 мая 2026

  beforeEach(() => {
    jest.spyOn(Date, 'now').mockReturnValue(MOCK_NOW);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('возвращает true, если дедлайн прошёл и задача не выполнена', () => {
    isBeforeMock.mockReturnValue(true);

    const result = isExpiredTask('2026-05-10', 'todo');

    expect(dateService.isBefore).toHaveBeenCalledWith('2026-05-10', MOCK_NOW);
    expect(result).toBe(true);
  });

  test('возвращает false, если дедлайн прошёл, но задача уже в статусе done', () => {
    isBeforeMock.mockReturnValue(true);

    const result = isExpiredTask('2026-05-10', 'done');

    expect(result).toBe(false);
  });

  test('возвращает false, если дедлайн ещё не наступил', () => {
    isBeforeMock.mockReturnValue(false);

    const result = isExpiredTask('2026-05-20', 'in-progress');

    expect(result).toBe(false);
  });
});
