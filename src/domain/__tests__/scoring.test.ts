import { quickPlan } from '../plan';
import {
  DAY,
  currentStreak,
  daysOverdue,
  isDue,
  minutesLast7Days,
  petMood,
  pointsFor,
  roomScore,
  taskHealth,
  weekdayIndex,
} from '../scoring';
import type { Completion, Task } from '../types';

// Wednesday 2 December 2026, 10:00 local time
const NOW = new Date(2026, 11, 2, 10, 0, 0).getTime();

const task = (over: Partial<Task>): Task => ({
  id: 't',
  roomId: 'kitchen',
  frequency: { type: 'daily' },
  minutes: 5,
  createdAt: NOW - 30 * DAY,
  ...over,
});

describe('weekdayIndex', () => {
  it('treats Monday as 0 and Sunday as 6', () => {
    expect(weekdayIndex(NOW)).toBe(2);
    expect(weekdayIndex(new Date(2026, 11, 6).getTime())).toBe(6);
  });
});

describe('isDue', () => {
  it('daily tasks are due unless done today', () => {
    expect(isDue(task({}), NOW)).toBe(true);
    expect(isDue(task({ lastDoneAt: NOW - 60_000 }), NOW)).toBe(false);
    expect(isDue(task({ lastDoneAt: NOW - DAY }), NOW)).toBe(true);
  });

  it('weekly tasks are due on their weekday or when a week has passed', () => {
    const wed = task({ frequency: { type: 'weekly', weekdays: [2] } });
    const fri = task({ frequency: { type: 'weekly', weekdays: [4] } });
    expect(isDue(wed, NOW)).toBe(true);
    expect(isDue(fri, NOW)).toBe(false);
    expect(isDue({ ...fri, lastDoneAt: NOW - 8 * DAY }, NOW)).toBe(true);
  });

  it('one-off tasks are due until done once', () => {
    expect(isDue(task({ frequency: { type: 'once' } }), NOW)).toBe(true);
    expect(isDue(task({ frequency: { type: 'once' }, lastDoneAt: NOW - 3 * DAY }), NOW)).toBe(false);
  });

  it('monthly tasks wait 30 days', () => {
    expect(isDue(task({ frequency: { type: 'monthly' }, lastDoneAt: NOW - 10 * DAY }), NOW)).toBe(false);
    expect(isDue(task({ frequency: { type: 'monthly' }, lastDoneAt: NOW - 31 * DAY }), NOW)).toBe(true);
  });
});

describe('health and scores', () => {
  it('decays from 1 to 0 over two intervals', () => {
    expect(taskHealth(task({ lastDoneAt: NOW }), NOW)).toBe(1);
    expect(taskHealth(task({ lastDoneAt: NOW - DAY }), NOW)).toBeCloseTo(0.5);
    expect(taskHealth(task({ lastDoneAt: NOW - 5 * DAY }), NOW)).toBe(0);
    expect(taskHealth(task({}), NOW)).toBe(0.5);
  });

  it('averages recurring tasks per room and ignores perfect-order tasks', () => {
    const tasks = [
      task({ id: 'a', lastDoneAt: NOW }),
      task({ id: 'b', lastDoneAt: NOW - DAY }),
      task({ id: 'c', mode: 'perfect', frequency: { type: 'once' } }),
      task({ id: 'd', roomId: 'bathroom' }),
    ];
    expect(roomScore('kitchen', tasks, NOW)).toBe(75);
    expect(roomScore('bathroom', tasks, NOW)).toBe(50);
    expect(roomScore('bedroom', tasks, NOW)).toBe(100);
  });

  it('reports overdue days past the interval', () => {
    expect(daysOverdue(task({ lastDoneAt: NOW - 3 * DAY }), NOW)).toBe(2);
    expect(daysOverdue(task({}), NOW)).toBe(0);
  });

  it('maps scores to pet moods', () => {
    expect(petMood(90)).toBe('content');
    expect(petMood(60)).toBe('okay');
    expect(petMood(20)).toBe('grumpy');
  });

  it('gives at least 5 points', () => {
    expect(pointsFor(2)).toBe(5);
    expect(pointsFor(10)).toBe(20);
  });
});

describe('streaks and reports', () => {
  const c = (daysAgo: number, minutes = 5): Completion => ({ taskId: 'x', at: NOW - daysAgo * DAY, minutes, points: 10, source: 'task' });

  it('counts consecutive days including today', () => {
    expect(currentStreak([c(0), c(1), c(2), c(4)], NOW)).toBe(3);
  });

  it('keeps yesterday’s streak alive before anything is done today', () => {
    expect(currentStreak([c(1), c(2)], NOW)).toBe(2);
    expect(currentStreak([c(2)], NOW)).toBe(0);
  });

  it('sums minutes for the last seven days, oldest first', () => {
    expect(minutesLast7Days([c(0, 10), c(0, 5), c(6, 3), c(7, 99)], NOW)).toEqual([3, 0, 0, 0, 0, 0, 15]);
  });
});

describe('quickPlan', () => {
  const tasks = [
    task({ id: 'long', minutes: 20 }),
    task({ id: 'sink', minutes: 6, lastDoneAt: NOW - 4 * DAY }),
    task({ id: 'floor', minutes: 4, lastDoneAt: NOW - 2 * DAY }),
    task({ id: 'done', minutes: 3, lastDoneAt: NOW }),
    task({ id: 'later', minutes: 3, frequency: { type: 'weekly', weekdays: [5] }, lastDoneAt: NOW - 2 * DAY }),
    task({ id: 'locked', minutes: 2, premium: true }),
  ];

  it('fills the budget with the most urgent tasks first', () => {
    expect(quickPlan(tasks, NOW, 15).map((t) => t.id)).toEqual(['sink', 'floor', 'later']);
  });

  it('always returns something when tasks exist', () => {
    expect(quickPlan(tasks, NOW, 1).map((t) => t.id)).toEqual(['later']);
  });

  it('skips tasks already done today and premium-only tasks', () => {
    const ids = quickPlan(tasks, NOW, 120).map((t) => t.id);
    expect(ids).not.toContain('done');
    expect(ids).not.toContain('locked');
  });
});
