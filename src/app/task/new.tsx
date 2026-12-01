import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Button, Card, Pill, Row, Screen, Segmented, Switch, tap } from '@/components/ui';
import { pointsFor, weekdayIndex } from '@/domain/scoring';
import type { Frequency } from '@/domain/types';
import { dict, roomName, t } from '@/i18n';
import { useAppStore } from '@/store/useAppStore';
import { colors, fonts, HIT, radius } from '@/theme';

type FreqType = Frequency['type'];

export default function NewTask() {
  const params = useLocalSearchParams<{ room?: string }>();
  const { rooms, addTask } = useAppStore();
  const [title, setTitle] = useState('');
  const [roomId, setRoomId] = useState(params.room ?? rooms[0]?.id);
  const [freq, setFreq] = useState<FreqType>('weekly');
  const [days, setDays] = useState<number[]>(() => [weekdayIndex(Date.now())]);
  const [minutes, setMinutes] = useState(10);
  const [remind, setRemind] = useState(true);

  const weekdays = dict().weekdays;
  const canSave = title.trim().length > 0 && !!roomId && (freq !== 'weekly' || days.length > 0);

  const save = () => {
    const frequency: Frequency = freq === 'weekly' ? { type: 'weekly', weekdays: [...days].sort() } : { type: freq };
    addTask({ title, roomId: roomId!, frequency, minutes, remind });
    router.back();
  };

  const remindText = !remind ? t('newTask.remindOff') : freq === 'weekly' && days.length ? `${weekdays.long[days[0]]} · 09:00` : '09:00';

  return (
    <Screen edges={['top', 'bottom']} footer={<Button label={t('newTask.save')} onPress={save} disabled={!canSave} />}>
      <Row style={{ justifyContent: 'space-between' }}>
        <Pressable accessibilityRole="button" onPress={() => router.back()} style={{ paddingVertical: 12, minWidth: 60 }}>
          <Text style={styles.cancel}>{t('common.cancel')}</Text>
        </Pressable>
        <Text accessibilityRole="header" style={styles.header}>
          {t('newTask.title')}
        </Text>
        <View style={{ minWidth: 60 }} />
      </Row>

      <Text nativeID="taskName" style={styles.label}>
        {t('newTask.name')}
      </Text>
      <TextInput
        accessibilityLabelledBy="taskName"
        value={title}
        onChangeText={setTitle}
        placeholder={t('newTask.namePlaceholder')}
        placeholderTextColor={colors.textFaint}
        style={styles.input}
        maxLength={60}
        autoFocus
      />

      <Text style={styles.label}>{t('newTask.room')}</Text>
      <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {rooms.map((r) => (
          <Pill key={r.id} label={roomName(r)} selected={r.id === roomId} onPress={() => setRoomId(r.id)} />
        ))}
      </View>

      <Text style={styles.label}>{t('newTask.frequency')}</Text>
      <Segmented<FreqType>
        label={t('newTask.frequency')}
        value={freq}
        onChange={setFreq}
        options={(['once', 'daily', 'weekly', 'monthly'] as FreqType[]).map((v) => ({ value: v, label: t(`frequency.${v}`) }))}
      />
      {freq === 'weekly' ? (
        <View accessibilityLabel={t('newTask.days')} style={styles.days}>
          {weekdays.short.map((d, i) => {
            const on = days.includes(i);
            return (
              <Pressable
                key={d}
                accessibilityRole="checkbox"
                accessibilityLabel={weekdays.long[i]}
                accessibilityState={{ checked: on }}
                onPress={() => {
                  tap();
                  setDays(on ? days.filter((x) => x !== i) : [...days, i]);
                }}
                style={[styles.day, on ? { backgroundColor: colors.sage, borderColor: colors.sage } : null]}>
                <Text style={[styles.dayText, on && { color: colors.white }]}>{d}</Text>
              </Pressable>
            );
          })}
        </View>
      ) : null}

      <Card style={{ marginTop: 18 }}>
        <Row style={{ justifyContent: 'space-between', paddingLeft: 16, paddingRight: 6, paddingVertical: 6 }}>
          <Text style={styles.rowLabel}>{t('newTask.duration')}</Text>
          <Row style={{ gap: 4 }}>
            <Pressable accessibilityRole="button" accessibilityLabel={t('newTask.decrease')} onPress={() => setMinutes(Math.max(5, minutes - 5))} style={styles.stepper}>
              <Text style={styles.stepperText}>−</Text>
            </Pressable>
            <Text style={styles.value}>{t('common.minutes', { n: minutes })}</Text>
            <Pressable accessibilityRole="button" accessibilityLabel={t('newTask.increase')} onPress={() => setMinutes(Math.min(120, minutes + 5))} style={styles.stepper}>
              <Text style={styles.stepperText}>+</Text>
            </Pressable>
          </Row>
        </Row>
        <View style={styles.divider} />
        <Row style={{ justifyContent: 'space-between', paddingLeft: 16, paddingRight: 6, paddingVertical: 6 }}>
          <View>
            <Text style={styles.rowLabel}>{t('newTask.remind')}</Text>
            <Text style={styles.meta}>{remindText}</Text>
          </View>
          <Switch value={remind} onChange={setRemind} label={t('newTask.remind')} />
        </Row>
      </Card>

      <Row style={{ gap: 8, marginTop: 14 }}>
        <View style={styles.dot} />
        <Text style={styles.meta}>{t('newTask.pointsHint', { n: pointsFor(minutes) })}</Text>
      </Row>
    </Screen>
  );
}

const styles = StyleSheet.create({
  cancel: { fontFamily: fonts.semibold, fontSize: 15, color: colors.textSoft },
  header: { fontFamily: fonts.display, fontSize: 18, color: colors.text },
  label: { fontFamily: fonts.semibold, fontSize: 13, color: colors.textSoft, marginTop: 18, marginBottom: 8 },
  input: { height: 50, borderRadius: radius.md, borderWidth: 1, borderColor: '#D6CFC3', backgroundColor: colors.card, paddingHorizontal: 14, fontFamily: fonts.semibold, fontSize: 16, color: colors.text },
  days: { flexDirection: 'row', gap: 6, marginTop: 10 },
  day: { flex: 1, height: HIT, borderRadius: radius.sm, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center' },
  dayText: { fontFamily: fonts.semibold, fontSize: 13, color: colors.text },
  rowLabel: { fontFamily: fonts.semibold, fontSize: 15, color: colors.text },
  meta: { fontFamily: fonts.medium, fontSize: 12, color: colors.textMuted },
  stepper: { width: HIT, height: HIT, borderRadius: radius.sm, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' },
  stepperText: { fontSize: 20, color: colors.text },
  value: { minWidth: 64, textAlign: 'center', fontFamily: fonts.bold, fontSize: 15, color: colors.text },
  divider: { height: 1, backgroundColor: colors.divider, marginLeft: 16 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.mustard },
});
