import type { Completion, Frequency, PetMood, Task } from './types';

export const DAY = 24 * 60 * 60 * 1000;

export function startOfDay(ts: number): number {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

export function isSameDay(a: number, b: number): boolean {
  return startOfDay(a) === startOfDay(b);
}

/** 0 = Monday … 6 = Sunday */
export function weekdayIndex(ts: number): number {
  return (new Date(ts).getDay() + 6) % 7;
}

export function intervalDays(f: Frequency): number {
  switch (f.type) {
    case 'daily':
      return 1;
    case 'weekly':
      return 7;
    case 'monthly':
      return 30;
    case 'once':
      return Infinity;
  }
}

/** Whole calendar days between the last completion (or creation) and today. */
export function daysSince(task: Task, now: number): number {
  const ref = task.lastDoneAt ?? task.createdAt;
  return Math.round((startOfDay(now) - startOfDay(ref)) / DAY);
}

export function isDoneToday(task: Task, now: number): boolean {
  return task.lastDoneAt !== undefined && isSameDay(task.lastDoneAt, now);
}

export function isDue(task: Task, now: number): boolean {
  if (isDoneToday(task, now)) return false;
  const f = task.frequency;
  switch (f.type) {
    case 'once':
      return task.lastDoneAt === undefined;
    case 'daily':
      return true;
    case 'weekly':
      return f.weekdays.includes(weekdayIndex(now)) || (task.lastDoneAt !== undefined && daysSince(task, now) >= 7);
    case 'monthly':
      return task.lastDoneAt === undefined || daysSince(task, now) >= 30;
  }
}

/** Days past the expected interval; 0 when on time or never done. */
export function daysOverdue(task: Task, now: number): number {
  if (task.lastDoneAt === undefined || !isDue(task, now)) return 0;
  const interval = intervalDays(task.frequency);
  if (!Number.isFinite(interval)) return 0;
  return Math.max(0, daysSince(task, now) - interval);
}

/**
 * 1 = freshly done, 0.5 = due now, 0 = twice the interval has passed.
 * Never-done recurring tasks count as "due" (0.5).
 */
export function taskHealth(task: Task, now: number): number {
  const interval = intervalDays(task.frequency);
  if (!Number.isFinite(interval)) return task.lastDoneAt ? 1 : 0.5;
  if (task.lastDoneAt === undefined) return 0.5;
  const elapsed = (now - task.lastDoneAt) / DAY;
  return Math.min(1, Math.max(0, 1 - elapsed / (2 * interval)));
}

/** 0–100. Rooms without recurring tasks are considered clean. */
export function roomScore(roomId: string, tasks: Task[], now: number): number {
  const relevant = tasks.filter((t) => t.roomId === roomId && t.frequency.type !== 'once' && t.mode !== 'perfect');
  if (relevant.length === 0) return 100;
  const avg = relevant.reduce((s, t) => s + taskHealth(t, now), 0) / relevant.length;
  return Math.round(avg * 100);
}

export function houseScore(roomIds: string[], tasks: Task[], now: number): number {
  if (roomIds.length === 0) return 100;
  return Math.round(roomIds.reduce((s, id) => s + roomScore(id, tasks, now), 0) / roomIds.length);
}

export function pointsFor(minutes: number): number {
  return Math.max(5, Math.round(minutes * 2));
}

/** Consecutive days with at least one completion, ending today (or yesterday if today is still empty). */
export function currentStreak(completions: Completion[], now: number): number {
  const days = new Set(completions.map((c) => startOfDay(c.at)));
  let cursor = startOfDay(now);
  if (!days.has(cursor)) cursor -= DAY;
  let streak = 0;
  while (days.has(cursor)) {
    streak += 1;
    cursor -= DAY;
  }
  return streak;
}

export function petMood(score: number): PetMood {
  if (score >= 75) return 'content';
  if (score >= 50) return 'okay';
  return 'grumpy';
}

/** Minutes per day for the 7 days ending today, oldest first. */
export function minutesLast7Days(completions: Completion[], now: number): number[] {
  const today = startOfDay(now);
  return Array.from({ length: 7 }, (_, i) => {
    const day = today - (6 - i) * DAY;
    return completions.filter((c) => startOfDay(c.at) === day).reduce((s, c) => s + c.minutes, 0);
  });
}
