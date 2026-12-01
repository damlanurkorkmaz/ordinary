import { dict, t } from '@/i18n';
import type { Frequency } from './types';

/** "Her gün", "Perşembe", "Pazartesi, Perşembe", "Aylık"… */
export function frequencyLabel(f: Frequency): string {
  switch (f.type) {
    case 'once':
      return t('frequency.once');
    case 'daily':
      return t('frequency.everyDay');
    case 'monthly':
      return t('frequency.monthly');
    case 'weekly': {
      const names = dict().weekdays.long;
      if (f.weekdays.length === 0) return t('frequency.weekly');
      return f.weekdays.map((d) => names[d]).join(', ');
    }
  }
}

export function greeting(now: number): string {
  const h = new Date(now).getHours();
  if (h < 12) return t('home.morning');
  if (h < 18) return t('home.afternoon');
  return t('home.evening');
}

export function dateLine(now: number, locale: string): string {
  return new Date(now).toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long' }).toLocaleUpperCase(locale);
}
