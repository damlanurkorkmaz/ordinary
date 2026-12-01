import { getLocales } from 'expo-localization';

import type { Room, Task } from '@/domain/types';
import { en } from './en';
import { tr, type Dictionary } from './tr';

export type Lang = 'tr' | 'en';

const dictionaries: Record<Lang, Dictionary> = { tr, en };

export function detectLanguage(): Lang {
  const code = getLocales()[0]?.languageCode;
  return code === 'tr' ? 'tr' : 'en';
}

let current: Lang = detectLanguage();

export function setLanguage(lang: Lang) {
  current = lang;
}

export function getLanguage(): Lang {
  return current;
}

/** Raw dictionary access for arrays (weekday names, benefit lists…). */
export function dict(): Dictionary {
  return dictionaries[current];
}

function lookup(d: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((node, part) => (node && typeof node === 'object' ? (node as Record<string, unknown>)[part] : undefined), d);
}

/** t('home.streak', { n: 3 }) → "3 gün". Unknown keys fall back to the key itself so gaps are visible. */
export function t(key: string, vars?: Record<string, string | number>): string {
  const raw = lookup(dictionaries[current], key) ?? lookup(tr, key);
  if (typeof raw !== 'string') return key;
  if (!vars) return raw;
  return raw.replace(/\{(\w+)\}/g, (_, k: string) => (vars[k] !== undefined ? String(vars[k]) : `{${k}}`));
}

export const roomName = (room: Room) => room.name ?? (room.nameKey ? t(room.nameKey) : room.id);
export const taskTitle = (task: Task) => task.title ?? (task.titleKey ? t(task.titleKey) : '');
