import { afterEach, describe, expect, it, vi } from 'vitest';

import { formatOrderDate } from './order';

describe('formatOrderDate with future order timestamps', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it.each([
    [6, 'Завтра'],
    [7, 'Через 2 дня'],
    [16, 'Через 11 дней'],
  ] as const)('uses the future tense for June %i', (day, label) => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 5, 5, 12));
    const timestamp = new Date(2026, 5, day, 9).toISOString();

    expect(formatOrderDate(timestamp)).toMatch(new RegExp(`^${label}, `));
  });
});
