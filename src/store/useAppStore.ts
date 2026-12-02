import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { isDoneToday, isSameDay, pointsFor } from '@/domain/scoring';
import { seedRooms, seedTasks } from '@/domain/seed';
import { canBuy, shopItems, type PurchaseResult } from '@/domain/shop';
import type { BeforeAfter, Completion, Frequency, Pet, Room, Task } from '@/domain/types';

export interface NewTaskInput {
  title: string;
  roomId: string;
  frequency: Frequency;
  minutes: number;
  remind: boolean;
}

export interface AppState {
  onboarded: boolean;
  pet: Pet | null;
  rooms: Room[];
  tasks: Task[];
  completions: Completion[];
  points: number;
  owned: string[];
  premium: boolean;
  notifications: boolean;
  reminderTimes: { morning: string; evening: string };
  beforeAfters: BeforeAfter[];

  completeOnboarding: (pet: Pet | null, now?: number) => void;
  toggleTask: (taskId: string, now?: number) => void;
  addTask: (input: NewTaskInput, now?: number) => string;
  removeTask: (taskId: string) => void;
  recordScene: (sceneId: string, minutes: number, points: number, now?: number) => void;
  startBeforeAfter: (input: { title: string; taskId?: string; before: string }, now?: number) => string;
  finishBeforeAfter: (id: string, after: string, now?: number) => void;
  removeBeforeAfter: (id: string) => BeforeAfter | undefined;
  buy: (itemId: string) => PurchaseResult;
  setPet: (pet: Pet | null) => void;
  setPremium: (premium: boolean) => void;
  setNotifications: (on: boolean) => void;
  setReminderTimes: (times: { morning: string; evening: string }) => void;
  resetAll: () => void;
}

const initial = {
  onboarded: false,
  pet: null,
  rooms: seedRooms,
  tasks: [] as Task[],
  completions: [] as Completion[],
  points: 0,
  owned: [] as string[],
  premium: false,
  notifications: true,
  reminderTimes: { morning: '08:00', evening: '21:00' },
  beforeAfters: [] as BeforeAfter[],
};

let idCounter = 0;
const newId = (prefix: string, now: number) => `${prefix}-${now.toString(36)}-${(idCounter++).toString(36)}`;

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      ...initial,

      completeOnboarding: (pet, now = Date.now()) =>
        set({ onboarded: true, pet, tasks: get().tasks.length ? get().tasks : seedTasks(now) }),

      toggleTask: (taskId, now = Date.now()) => {
        const { tasks, completions, points } = get();
        const task = tasks.find((t) => t.id === taskId);
        if (!task) return;

        if (isDoneToday(task, now)) {
          // Undo today's completion.
          const idx = [...completions].reverse().findIndex((c) => c.taskId === taskId && c.source === 'task' && isSameDay(c.at, now));
          if (idx === -1) return;
          const realIdx = completions.length - 1 - idx;
          const undone = completions[realIdx];
          set({
            completions: completions.filter((_, i) => i !== realIdx),
            points: Math.max(0, points - undone.points),
            tasks: tasks.map((t) => (t.id === taskId ? { ...t, lastDoneAt: undone.prevDoneAt } : t)),
          });
          return;
        }

        const earned = pointsFor(task.minutes);
        set({
          completions: [...completions, { taskId, at: now, minutes: task.minutes, points: earned, source: 'task', prevDoneAt: task.lastDoneAt }],
          points: points + earned,
          tasks: tasks.map((t) => (t.id === taskId ? { ...t, lastDoneAt: now } : t)),
        });
      },

      addTask: (input, now = Date.now()) => {
        const id = newId('task', now);
        const task: Task = {
          id,
          roomId: input.roomId,
          title: input.title.trim(),
          frequency: input.frequency,
          minutes: input.minutes,
          remind: input.remind,
          createdAt: now,
          mode: 'standard',
        };
        set({ tasks: [...get().tasks, task] });
        return id;
      },

      removeTask: (taskId) => set({ tasks: get().tasks.filter((t) => t.id !== taskId) }),

      recordScene: (sceneId, minutes, points, now = Date.now()) =>
        set({
          completions: [...get().completions, { taskId: sceneId, at: now, minutes, points, source: 'scene' }],
          points: get().points + points,
        }),

      startBeforeAfter: ({ title, taskId, before }, now = Date.now()) => {
        const id = newId('ba', now);
        set({ beforeAfters: [{ id, title, taskId, before, startedAt: now }, ...get().beforeAfters] });
        return id;
      },

      finishBeforeAfter: (id, after, now = Date.now()) => {
        const item = get().beforeAfters.find((b) => b.id === id);
        if (!item) return;
        set({ beforeAfters: get().beforeAfters.map((b) => (b.id === id ? { ...b, after, finishedAt: now } : b)) });
        // Taking the "after" photo means the job is done.
        const task = item.taskId ? get().tasks.find((t) => t.id === item.taskId) : undefined;
        if (task && !isDoneToday(task, now)) get().toggleTask(task.id, now);
      },

      removeBeforeAfter: (id) => {
        const item = get().beforeAfters.find((b) => b.id === id);
        set({ beforeAfters: get().beforeAfters.filter((b) => b.id !== id) });
        return item;
      },

      buy: (itemId) => {
        const item = shopItems.find((i) => i.id === itemId);
        if (!item) return 'insufficient';
        const { points, owned, premium } = get();
        const result = canBuy(item, points, owned, premium);
        if (result === 'ok') set({ points: points - item.price, owned: [...owned, item.id] });
        return result;
      },

      setPet: (pet) => set({ pet }),
      setPremium: (premium) => set({ premium }),
      setNotifications: (notifications) => set({ notifications }),
      setReminderTimes: (reminderTimes) => set({ reminderTimes }),
      resetAll: () => set({ ...initial }),
    }),
    {
      name: 'derli-state-v1',
      version: 1,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ onboarded, pet, rooms, tasks, completions, points, owned, premium, notifications, reminderTimes, beforeAfters }) => ({
        onboarded,
        pet,
        rooms,
        tasks,
        completions,
        points,
        owned,
        premium,
        notifications,
        reminderTimes,
        beforeAfters,
      }),
    },
  ),
);

/** Resolves to true once persisted state has been read from disk. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    (onChange) => useAppStore.persist.onFinishHydration(onChange),
    () => useAppStore.persist.hasHydrated(),
    () => false,
  );
}
