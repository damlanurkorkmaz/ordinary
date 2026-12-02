import { DAY } from '@/domain/scoring';
import type { Task } from '@/domain/types';
import { computeWidgetProps } from '../props';

const NOW = new Date(2026, 11, 2, 10, 0, 0).getTime();
const t = (k: string, v?: Record<string, string | number>) => (v ? `${k}:${Object.values(v).join(',')}` : k);
const task = (over: Partial<Task>): Task => ({ id: 'x', roomId: 'kitchen', frequency: { type: 'daily' }, minutes: 5, createdAt: NOW - 30 * DAY, title: over.id, ...over });

describe('widget props', () => {
  const rooms = [
    { id: 'kitchen', kind: 'kitchen' as const, name: 'Mutfak' },
    { id: 'bathroom', kind: 'bathroom' as const, name: 'Banyo' },
  ];

  it('shows the worst room, its most urgent task and what is left today', () => {
    const p = computeWidgetProps({
      rooms,
      tasks: [task({ id: 'counter', lastDoneAt: NOW }), task({ id: 'sink', roomId: 'bathroom', minutes: 10, lastDoneAt: NOW - 3 * DAY })],
      completions: [{ taskId: 'counter', at: NOW, minutes: 5, points: 10, source: 'task' }],
      now: NOW,
      t,
      roomName: (r) => r.name ?? r.id,
      taskTitle: (tk) => tk.title ?? tk.id,
    });
    expect(p.score).toBe(50);
    expect(p.focusRoom).toBe('Banyo');
    expect(p.focusTask).toBe('sink · common.minutes:10');
    expect(p.leftLabel).toBe('widget.left:1');
    expect(p.streakLabel).toBe('widget.streak:1');
  });

  it('celebrates when nothing is left', () => {
    const p = computeWidgetProps({ rooms, tasks: [task({ id: 'a', lastDoneAt: NOW })], completions: [], now: NOW, t, roomName: (r) => r.name!, taskTitle: (tk) => tk.id });
    expect(p.leftLabel).toBe('widget.allDone');
  });
});
