import { isDue, roomScore } from './scoring';
import type { Pet, Room, Task } from './types';

export type ReminderTrigger =
  | { kind: 'daily'; hour: number; minute: number }
  /** weekday follows expo-notifications: 1 = Sunday … 7 = Saturday */
  | { kind: 'weekly'; weekday: number; hour: number; minute: number };

export interface Reminder {
  id: string;
  title: string;
  body: string;
  trigger: ReminderTrigger;
}

export interface ReminderInput {
  enabled: boolean;
  times: { morning: string; evening: string };
  rooms: Room[];
  tasks: Task[];
  pet: Pet | null;
  now: number;
  /** Translator injected so this module stays free of i18n state. */
  t: (key: string, vars?: Record<string, string | number>) => string;
  roomName: (room: Room) => string;
  taskTitle: (task: Task) => string;
}

/** iOS keeps at most 64 pending local notifications per app. */
export const MAX_REMINDERS = 60;
export const TASK_REMINDER_TIME = { hour: 9, minute: 0 };

export function parseTime(hhmm: string): { hour: number; minute: number } {
  const [h, m] = hhmm.split(':').map((n) => parseInt(n, 10));
  return { hour: Number.isFinite(h) ? Math.min(23, Math.max(0, h)) : 8, minute: Number.isFinite(m) ? Math.min(59, Math.max(0, m)) : 0 };
}

/** Our weekdays are 0 = Monday … 6 = Sunday; expo uses 1 = Sunday … 7 = Saturday. */
export function toExpoWeekday(mondayIndex: number): number {
  return ((mondayIndex + 1) % 7) + 1;
}

/**
 * Builds the full list of local reminders from app state. The content is personalised
 * at scheduling time, so the app re-runs this whenever it comes to the foreground.
 */
export function buildReminders(input: ReminderInput): Reminder[] {
  if (!input.enabled) return [];
  const { t, now, tasks, rooms, pet } = input;
  const reminders: Reminder[] = [];

  const recurring = tasks.filter((tk) => tk.mode !== 'perfect');
  const dueCount = recurring.filter((tk) => isDue(tk, now)).length;
  const worst = [...rooms].sort((a, b) => roomScore(a.id, tasks, now) - roomScore(b.id, tasks, now))[0];
  const worstScore = worst ? roomScore(worst.id, tasks, now) : 100;
  const worstName = worst ? input.roomName(worst) : '';

  let morningBody: string;
  if (pet && worst && worstScore < 50) {
    morningBody = t('notifications.morningPet', { name: pet.name, room: worstName.toLocaleLowerCase() });
  } else if (dueCount > 0 && worst) {
    morningBody = t('notifications.morningTasks', { n: dueCount, room: worstName });
  } else {
    morningBody = t('notifications.morningCalm');
  }
  reminders.push({ id: 'morning', title: t('notifications.morningTitle'), body: morningBody, trigger: { kind: 'daily', ...parseTime(input.times.morning) } });
  reminders.push({ id: 'evening', title: t('notifications.eveningTitle'), body: t('notifications.eveningBody'), trigger: { kind: 'daily', ...parseTime(input.times.evening) } });

  for (const task of recurring) {
    if (!task.remind) continue;
    const title = input.taskTitle(task);
    const body = t('notifications.taskBody', { minutes: task.minutes });
    if (task.frequency.type === 'weekly') {
      for (const day of task.frequency.weekdays) {
        reminders.push({ id: `task-${task.id}-${day}`, title, body, trigger: { kind: 'weekly', weekday: toExpoWeekday(day), ...TASK_REMINDER_TIME } });
      }
    } else if (task.frequency.type === 'daily') {
      reminders.push({ id: `task-${task.id}`, title, body, trigger: { kind: 'daily', ...TASK_REMINDER_TIME } });
    }
  }

  return reminders.slice(0, MAX_REMINDERS);
}
