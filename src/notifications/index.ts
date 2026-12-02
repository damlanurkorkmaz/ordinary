import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import { buildReminders, type Reminder } from '@/domain/reminders';
import { roomName, t, taskTitle } from '@/i18n';
import type { AppState } from '@/store/useAppStore';

const supported = Platform.OS !== 'web';

if (supported) {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
    }),
  });
}

export type PermissionResult = 'granted' | 'denied' | 'unsupported';

/** Asks only when the user has not decided yet; never re-prompts after a "no". */
export async function ensurePermission(): Promise<PermissionResult> {
  if (!supported) return 'unsupported';
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return 'granted';
  if (!current.canAskAgain) return 'denied';
  const asked = await Notifications.requestPermissionsAsync({ ios: { allowAlert: true, allowSound: true, allowBadge: false } });
  return asked.granted ? 'granted' : 'denied';
}

function toTrigger(r: Reminder): Notifications.NotificationTriggerInput {
  if (r.trigger.kind === 'daily') {
    return { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour: r.trigger.hour, minute: r.trigger.minute };
  }
  return { type: Notifications.SchedulableTriggerInputTypes.WEEKLY, weekday: r.trigger.weekday, hour: r.trigger.hour, minute: r.trigger.minute };
}

let inFlight: Promise<void> | null = null;

/** Replaces every scheduled reminder with a fresh, personalised set. */
export function syncReminders(state: Pick<AppState, 'notifications' | 'reminderTimes' | 'rooms' | 'tasks' | 'pet'>): Promise<void> {
  if (!supported) return Promise.resolve();
  const run = async () => {
    const perm = await Notifications.getPermissionsAsync();
    await Notifications.cancelAllScheduledNotificationsAsync();
    if (!state.notifications || !perm.granted) return;
    const reminders = buildReminders({
      enabled: true,
      times: state.reminderTimes,
      rooms: state.rooms,
      tasks: state.tasks,
      pet: state.pet,
      now: Date.now(),
      t,
      roomName,
      taskTitle,
    });
    for (const r of reminders) {
      await Notifications.scheduleNotificationAsync({ identifier: r.id, content: { title: r.title, body: r.body }, trigger: toTrigger(r) });
    }
  };
  // Serialise runs so overlapping syncs never leave duplicates behind.
  inFlight = (inFlight ?? Promise.resolve()).then(run, run).catch(() => {});
  return inFlight;
}
