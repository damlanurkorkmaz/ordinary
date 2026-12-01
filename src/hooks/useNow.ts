import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';

/** Current time that refreshes every minute and whenever the screen regains focus. */
export function useNow(): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(id);
  }, []);
  useFocusEffect(
    useCallback(() => {
      setNow(Date.now());
    }, []),
  );
  return now;
}
