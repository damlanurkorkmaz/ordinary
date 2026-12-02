import { currentStreak, houseScore, isDoneToday, isDue, roomScore, taskHealth } from '@/domain/scoring';
import type { Completion, Room, Task } from '@/domain/types';

export interface HomeWidgetProps {
  eyebrow: string;
  score: number;
  scoreLabel: string;
  leftLabel: string;
  headline: string;
  focusEyebrow: string;
  focusRoom: string;
  focusTask: string;
  streakLabel: string;
}

interface Input {
  rooms: Room[];
  tasks: Task[];
  completions: Completion[];
  now: number;
  t: (key: string, vars?: Record<string, string | number>) => string;
  roomName: (room: Room) => string;
  taskTitle: (task: Task) => string;
}

/** Everything the widget shows, computed and translated in the app. */
export function computeWidgetProps({ rooms, tasks, completions, now, t, roomName, taskTitle }: Input): HomeWidgetProps {
  const recurring = tasks.filter((tk) => tk.mode !== 'perfect');
  const today = recurring.filter((tk) => isDue(tk, now) || isDoneToday(tk, now));
  const left = today.filter((tk) => !isDoneToday(tk, now)).length;
  const score = houseScore(rooms.map((r) => r.id), tasks, now);
  const worst = [...rooms].sort((a, b) => roomScore(a.id, tasks, now) - roomScore(b.id, tasks, now))[0];
  const focus = recurring
    .filter((tk) => tk.roomId === worst?.id && isDue(tk, now))
    .sort((a, b) => taskHealth(a, now) - taskHealth(b, now))[0];

  return {
    eyebrow: t('widget.eyebrow'),
    score,
    scoreLabel: t('widget.score'),
    leftLabel: left === 0 ? t('widget.allDone') : t('widget.left', { n: left }),
    headline: t('widget.headline', { n: score }),
    focusEyebrow: t('widget.focus'),
    focusRoom: worst ? roomName(worst) : '',
    focusTask: focus ? `${taskTitle(focus)} · ${t('common.minutes', { n: focus.minutes })}` : t('widget.nothing'),
    streakLabel: t('widget.streak', { n: currentStreak(completions, now) }),
  };
}
