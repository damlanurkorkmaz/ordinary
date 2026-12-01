import { DAY } from '@/domain/scoring';
import { useAppStore } from '../useAppStore';

const NOW = new Date(2026, 11, 2, 10, 0, 0).getTime();

beforeEach(() => {
  useAppStore.getState().resetAll();
});

describe('app store', () => {
  it('seeds tasks on onboarding', () => {
    useAppStore.getState().completeOnboarding({ kind: 'cat', name: 'Pamuk' }, NOW);
    const s = useAppStore.getState();
    expect(s.onboarded).toBe(true);
    expect(s.pet).toEqual({ kind: 'cat', name: 'Pamuk' });
    expect(s.tasks.length).toBeGreaterThan(10);
  });

  it('completes and undoes a task on the same day', () => {
    useAppStore.getState().completeOnboarding(null, NOW);
    const id = useAppStore.getState().tasks[0].id;

    useAppStore.getState().toggleTask(id, NOW);
    let s = useAppStore.getState();
    expect(s.tasks[0].lastDoneAt).toBe(NOW);
    expect(s.completions).toHaveLength(1);
    expect(s.points).toBe(10);

    useAppStore.getState().toggleTask(id, NOW + 1000);
    s = useAppStore.getState();
    expect(s.tasks[0].lastDoneAt).toBeUndefined();
    expect(s.completions).toHaveLength(0);
    expect(s.points).toBe(0);
  });

  it('records a new completion on a later day instead of undoing', () => {
    useAppStore.getState().completeOnboarding(null, NOW);
    const id = useAppStore.getState().tasks[0].id;
    useAppStore.getState().toggleTask(id, NOW);
    useAppStore.getState().toggleTask(id, NOW + DAY);
    const s = useAppStore.getState();
    expect(s.completions).toHaveLength(2);
    expect(s.tasks[0].lastDoneAt).toBe(NOW + DAY);
  });

  it('adds custom tasks', () => {
    const id = useAppStore.getState().addTask(
      { title: '  Ocak üstünü sil ', roomId: 'kitchen', frequency: { type: 'weekly', weekdays: [3] }, minutes: 10, remind: true },
      NOW,
    );
    const t = useAppStore.getState().tasks.find((x) => x.id === id);
    expect(t?.title).toBe('Ocak üstünü sil');
    expect(t?.frequency).toEqual({ type: 'weekly', weekdays: [3] });
  });

  it('awards scene points and counts them as activity', () => {
    useAppStore.getState().recordScene('morning-bedroom', 10, 60, NOW);
    const s = useAppStore.getState();
    expect(s.points).toBe(60);
    expect(s.completions[0]).toMatchObject({ source: 'scene', taskId: 'morning-bedroom' });
  });

  it('buys shop items only when allowed', () => {
    useAppStore.setState({ points: 100 });
    expect(useAppStore.getState().buy('armchair')).toBe('insufficient');
    expect(useAppStore.getState().buy('plant')).toBe('ok');
    expect(useAppStore.getState().points).toBe(20);
    expect(useAppStore.getState().buy('plant')).toBe('owned');
    useAppStore.setState({ points: 1000 });
    expect(useAppStore.getState().buy('shelf')).toBe('premium');
    useAppStore.getState().setPremium(true);
    expect(useAppStore.getState().buy('shelf')).toBe('ok');
  });
});
