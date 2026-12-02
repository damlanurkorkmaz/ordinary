import { buildReminders, parseTime, toExpoWeekday, type ReminderInput } from '../reminders';
import { DAY } from '../scoring';
import type { Task } from '../types';

const NOW = new Date(2026, 11, 2, 10, 0, 0).getTime();
const t = (key: string, vars?: Record<string, string | number>) => `${key}${vars ? JSON.stringify(vars) : ''}`;

const task = (over: Partial<Task>): Task => ({ id: 'x', roomId: 'kitchen', frequency: { type: 'daily' }, minutes: 5, createdAt: NOW - 30 * DAY, ...over });

const base = (over: Partial<ReminderInput> = {}): ReminderInput => ({
  enabled: true,
  times: { morning: '08:30', evening: '21:00' },
  rooms: [
    { id: 'kitchen', kind: 'kitchen', name: 'Mutfak' },
    { id: 'bathroom', kind: 'bathroom', name: 'Banyo' },
  ],
  tasks: [],
  pet: null,
  now: NOW,
  t,
  roomName: (r) => r.name ?? r.id,
  taskTitle: (tk) => tk.title ?? tk.id,
  ...over,
});

describe('reminders', () => {
  it('maps Monday-first weekdays to expo weekdays', () => {
    expect(toExpoWeekday(0)).toBe(2); // Monday
    expect(toExpoWeekday(5)).toBe(7); // Saturday
    expect(toExpoWeekday(6)).toBe(1); // Sunday
  });

  it('parses and clamps times', () => {
    expect(parseTime('08:30')).toEqual({ hour: 8, minute: 30 });
    expect(parseTime('99:99')).toEqual({ hour: 23, minute: 59 });
  });

  it('schedules nothing when disabled', () => {
    expect(buildReminders(base({ enabled: false }))).toEqual([]);
  });

  it('always has a morning and an evening reminder at the chosen times', () => {
    const r = buildReminders(base());
    expect(r.find((x) => x.id === 'morning')?.trigger).toEqual({ kind: 'daily', hour: 8, minute: 30 });
    expect(r.find((x) => x.id === 'evening')?.trigger).toEqual({ kind: 'daily', hour: 21, minute: 0 });
    expect(r.find((x) => x.id === 'morning')?.body).toContain('morningCalm');
  });

  it('lets the pet speak about the worst room', () => {
    const r = buildReminders(base({ pet: { kind: 'cat', name: 'Pamuk' }, tasks: [task({ roomId: 'bathroom', lastDoneAt: NOW - 5 * DAY })] }));
    expect(r[0].body).toBe('notifications.morningPet{"name":"Pamuk","room":"banyo"}');
  });

  it('counts due tasks when there is no pet', () => {
    const r = buildReminders(base({ tasks: [task({ id: 'a' }), task({ id: 'b', lastDoneAt: NOW })] }));
    expect(r[0].body).toContain('morningTasks');
    expect(r[0].body).toContain('"n":1');
  });

  it('adds weekly and daily task reminders only for tasks that ask for one', () => {
    const r = buildReminders(
      base({
        tasks: [
          task({ id: 'w', remind: true, frequency: { type: 'weekly', weekdays: [0, 3] } }),
          task({ id: 'd', remind: true }),
          task({ id: 'quiet' }),
          task({ id: 'p', remind: true, mode: 'perfect', frequency: { type: 'once' } }),
        ],
      }),
    );
    const ids = r.map((x) => x.id);
    expect(ids).toEqual(['morning', 'evening', 'task-w-0', 'task-w-3', 'task-d']);
    expect(r[2].trigger).toEqual({ kind: 'weekly', weekday: 2, hour: 9, minute: 0 });
  });
});
