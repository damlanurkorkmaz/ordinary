import { useEffect } from 'react';
import { AppState, Platform } from 'react-native';

import { roomName, t, taskTitle } from '@/i18n';
import { useAppStore } from '@/store/useAppStore';
import { computeWidgetProps } from './props';

type WidgetModule = typeof import('./HomeWidget');
let widget: WidgetModule['default'] | null | undefined;

/**
 * The widget's native module only exists in development/production builds, not in
 * Expo Go or on web, so it is loaded lazily and failures are ignored.
 */
async function loadWidget() {
  if (widget !== undefined) return widget;
  if (Platform.OS !== 'ios') return (widget = null);
  try {
    widget = (await import('./HomeWidget')).default;
  } catch {
    widget = null;
  }
  return widget;
}

export async function updateWidget() {
  const w = await loadWidget();
  if (!w) return;
  const { rooms, tasks, completions } = useAppStore.getState();
  try {
    w.updateSnapshot(computeWidgetProps({ rooms, tasks, completions, now: Date.now(), t, roomName, taskTitle }));
  } catch {
    // Widget extension not installed in this build.
  }
}

/** Pushes fresh numbers to the widget on launch, after changes and when the app goes to the background. */
export function useWidgetSync() {
  useEffect(() => {
    updateWidget();
    let timer: ReturnType<typeof setTimeout> | undefined;
    const unsub = useAppStore.subscribe((s, prev) => {
      if (s.tasks === prev.tasks && s.completions === prev.completions) return;
      clearTimeout(timer);
      timer = setTimeout(updateWidget, 800);
    });
    const appSub = AppState.addEventListener('change', (state) => {
      if (state === 'background' || state === 'active') updateWidget();
    });
    return () => {
      unsub();
      appSub.remove();
      clearTimeout(timer);
    };
  }, []);
}
