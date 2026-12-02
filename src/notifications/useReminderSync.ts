import { useEffect } from 'react';
import { AppState } from 'react-native';

import { useAppStore } from '@/store/useAppStore';
import { syncReminders } from './index';

/**
 * Keeps scheduled reminders in step with the app: on launch, whenever the app
 * returns to the foreground (so the morning text reflects today's state) and
 * shortly after tasks or settings change.
 */
export function useReminderSync() {
  useEffect(() => {
    syncReminders(useAppStore.getState());

    const appSub = AppState.addEventListener('change', (s) => {
      if (s === 'active') syncReminders(useAppStore.getState());
    });

    let timer: ReturnType<typeof setTimeout> | undefined;
    const unsub = useAppStore.subscribe((state, prev) => {
      if (
        state.tasks === prev.tasks &&
        state.notifications === prev.notifications &&
        state.reminderTimes === prev.reminderTimes &&
        state.pet === prev.pet
      ) {
        return;
      }
      clearTimeout(timer);
      timer = setTimeout(() => syncReminders(useAppStore.getState()), 1500);
    });

    return () => {
      appSub.remove();
      unsub();
      clearTimeout(timer);
    };
  }, []);
}
