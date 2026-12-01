import { daysSince, isDoneToday, isDue, taskHealth } from './scoring';
import type { Task } from './types';

/**
 * Picks the most urgent tasks that fit into the given number of minutes.
 * Due tasks come first, then the ones whose rooms suffer most (lowest health),
 * then the ones that have waited longest.
 * If nothing fits, the single shortest open task is returned so the user always gets a plan.
 */
export function quickPlan(tasks: Task[], now: number, budget: number): Task[] {
  const open = tasks.filter((t) => !isDoneToday(t, now) && !(t.frequency.type === 'once' && t.lastDoneAt) && !t.premium);
  const ranked = [...open].sort((a, b) => {
    const dueDiff = Number(isDue(b, now)) - Number(isDue(a, now));
    if (dueDiff !== 0) return dueDiff;
    const healthDiff = taskHealth(a, now) - taskHealth(b, now);
    if (healthDiff !== 0) return healthDiff;
    const waitDiff = daysSince(b, now) - daysSince(a, now);
    if (waitDiff !== 0) return waitDiff;
    return a.minutes - b.minutes;
  });

  const plan: Task[] = [];
  let used = 0;
  for (const t of ranked) {
    if (used + t.minutes <= budget) {
      plan.push(t);
      used += t.minutes;
    }
  }
  if (plan.length === 0 && open.length > 0) {
    plan.push([...open].sort((a, b) => a.minutes - b.minutes)[0]);
  }
  return plan;
}
