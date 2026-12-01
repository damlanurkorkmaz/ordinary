import { Pressable, StyleSheet, Text, View } from 'react-native';

import { daysOverdue, isDoneToday, pointsFor } from '@/domain/scoring';
import type { Task } from '@/domain/types';
import { t, taskTitle } from '@/i18n';
import { useAppStore } from '@/store/useAppStore';
import { colors, fonts, HIT, radius } from '@/theme';
import { CheckCircle, tap } from './ui';

export function TaskRow({ task, meta, now }: { task: Task; meta: string; now: number }) {
  const toggle = useAppStore((s) => s.toggleTask);
  const done = isDoneToday(task, now);
  const late = daysOverdue(task, now);
  const title = taskTitle(task);

  return (
    <View style={styles.row}>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: done }}
        accessibilityLabel={title}
        onPress={() => {
          tap();
          toggle(task.id);
        }}
        style={styles.check}>
        <CheckCircle done={done} />
      </Pressable>
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={[styles.title, done && styles.titleDone]} numberOfLines={2}>
          {title}
        </Text>
        <Text style={[styles.meta, late > 0 && !done && { color: colors.terracottaText, fontFamily: fonts.semibold }]}>
          {late > 0 && !done ? `${t('frequency.overdue', { n: late })} · ${t('common.minutes', { n: task.minutes })}` : meta}
        </Text>
      </View>
      <Text style={styles.points}>{t('common.plusPoints', { n: pointsFor(task.minutes) })}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingVertical: 4,
    paddingLeft: 4,
    paddingRight: 14,
  },
  check: { width: HIT, height: HIT, alignItems: 'center', justifyContent: 'center' },
  title: { fontFamily: fonts.semibold, fontSize: 15, color: colors.text },
  titleDone: { color: colors.textFaint, textDecorationLine: 'line-through' },
  meta: { fontFamily: fonts.medium, fontSize: 12, color: colors.textMuted, marginTop: 1 },
  points: { fontFamily: fonts.bold, fontSize: 13, color: colors.textMuted },
});
