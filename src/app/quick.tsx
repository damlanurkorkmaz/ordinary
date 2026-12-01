import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { Icon } from '@/components/Icon';
import { BackButton, Body, Button, Card, Eyebrow, Row, Screen, tap, Title } from '@/components/ui';
import { quickPlan } from '@/domain/plan';
import { isDoneToday, pointsFor, roomScore } from '@/domain/scoring';
import type { Task } from '@/domain/types';
import { useNow } from '@/hooks/useNow';
import { roomName, t, taskTitle } from '@/i18n';
import { useAppStore } from '@/store/useAppStore';
import { colors, fonts, radius } from '@/theme';

type Phase = 'idle' | 'run' | 'done';
const R = 108;
const C = 2 * Math.PI * R;

export default function QuickMode() {
  const { rooms, tasks, toggleTask } = useAppStore();
  const now = useNow();
  const [budget, setBudget] = useState(15);
  const [phase, setPhase] = useState<Phase>('idle');
  const [plan, setPlan] = useState<Task[]>([]);
  const [step, setStep] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);

  const preview = useMemo(() => quickPlan(tasks, now, budget), [tasks, now, budget]);
  const total = (phase === 'idle' ? preview : plan).reduce((s, tk) => s + tk.minutes, 0);
  const worst = [...rooms].sort((a, b) => roomScore(a.id, tasks, now) - roomScore(b.id, tasks, now))[0];
  const room = (id: string) => rooms.find((r) => r.id === id);

  useEffect(() => {
    if (phase !== 'run') return;
    const id = setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [phase]);

  const start = () => {
    setPlan(preview);
    setStep(0);
    setSecondsLeft(total * 60);
    setPhase('run');
  };

  const completeCurrent = () => {
    const current = plan[step];
    const live = useAppStore.getState().tasks.find((tk) => tk.id === current.id);
    if (live && !isDoneToday(live, Date.now())) toggleTask(current.id);
    if (step >= plan.length - 1) setPhase('done');
    else setStep(step + 1);
  };

  if (phase === 'done') {
    return (
      <Screen edges={['top', 'bottom']} footer={<Button label={t('quick.home')} onPress={() => router.back()} />}>
        <View style={{ alignItems: 'center', marginTop: 60 }}>
          <View style={styles.doneBadge}>
            <Icon name="check" size={30} color={colors.sageDark} strokeWidth={2.5} />
          </View>
          <Title style={{ textAlign: 'center', marginTop: 18 }}>{t('quick.doneTitle', { n: total })}</Title>
          <Body style={{ textAlign: 'center', marginTop: 6 }}>{t('quick.doneBody', { n: plan.length })}</Body>
          <Text style={styles.pointsPill}>+{plan.reduce((s, tk) => s + pointsFor(tk.minutes), 0)}</Text>
        </View>
      </Screen>
    );
  }

  if (phase === 'run') {
    const current = plan[step];
    const next = plan[step + 1];
    const mm = Math.floor(secondsLeft / 60);
    const ss = secondsLeft % 60;
    const frac = total > 0 ? secondsLeft / (total * 60) : 0;
    return (
      <Screen
        edges={['top', 'bottom']}
        footer={
          <Row style={{ gap: 10 }}>
            <Button label={t('quick.pause')} variant="secondary" onPress={() => setPhase('idle')} style={{ flex: 1 }} />
            <Button label={next ? t('quick.doneNext') : t('quick.finish')} onPress={completeCurrent} style={{ flex: 1.6 }} />
          </Row>
        }>
        <Row style={{ justifyContent: 'space-between' }}>
          <BackButton icon="close" />
          <Eyebrow>{t('quick.eyebrow')}</Eyebrow>
          <View style={{ width: 44 }} />
        </Row>
        <View style={{ alignItems: 'center', marginTop: 22 }} accessible accessibilityLabel={`${mm}:${String(ss).padStart(2, '0')} ${t('quick.left')}`}>
          <View style={{ width: 240, height: 240 }}>
            <Svg width={240} height={240} viewBox="0 0 240 240">
              <Circle cx={120} cy={120} r={R} fill="none" stroke={colors.border} strokeWidth={6} />
              <Circle cx={120} cy={120} r={R} fill="none" stroke={colors.sage} strokeWidth={6} strokeLinecap="round" strokeDasharray={`${C * frac} ${C}`} transform="rotate(-90 120 120)" />
            </Svg>
            <View style={StyleSheet.absoluteFill}>
              <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={styles.clock}>
                  {String(mm).padStart(2, '0')}:{String(ss).padStart(2, '0')}
                </Text>
                <Text style={styles.meta}>{t('quick.left')}</Text>
              </View>
            </View>
          </View>
        </View>
        <Card style={{ marginTop: 22, padding: 16 }}>
          <Eyebrow>{t('quick.now', { i: step + 1, n: plan.length })}</Eyebrow>
          <Text style={styles.current}>{taskTitle(current)}</Text>
          <Text style={styles.meta}>
            {room(current.roomId) ? roomName(room(current.roomId)!) : ''} · {t('common.minutes', { n: current.minutes })}
          </Text>
        </Card>
        {next ? <Text style={[styles.meta, { marginTop: 10, paddingHorizontal: 4 }]}>{t('quick.next', { t: taskTitle(next) })}</Text> : null}
      </Screen>
    );
  }

  return (
    <Screen
      edges={['top', 'bottom']}
      footer={preview.length ? <Button label={t('quick.start', { n: total })} onPress={start} /> : undefined}>
      <Row style={{ justifyContent: 'space-between' }}>
        <BackButton icon="close" />
        <Eyebrow>{t('quick.eyebrow')}</Eyebrow>
        <View style={{ width: 44 }} />
      </Row>
      <Title style={{ marginTop: 18 }}>{t('quick.title')}</Title>
      <View accessibilityRole="radiogroup" style={styles.options}>
        {[5, 15, 30].map((n) => {
          const on = n === budget;
          return (
            <Pressable
              key={n}
              accessibilityRole="radio"
              accessibilityState={{ selected: on }}
              onPress={() => {
                tap();
                setBudget(n);
              }}
              style={[styles.option, on ? styles.optionOn : styles.optionOff]}>
              <Text style={[styles.optionNum, on && { color: colors.white }]}>{n}</Text>
              <Text style={[styles.optionUnit, on && { color: colors.white }]}>{t('quick.minutesUnit')}</Text>
            </Pressable>
          );
        })}
      </View>

      {preview.length ? (
        <>
          <Card style={{ marginTop: 18, paddingHorizontal: 16, paddingVertical: 6 }}>
            {preview.map((tk, i) => (
              <Row key={tk.id} style={[{ gap: 12, paddingVertical: 10 }, i < preview.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.divider }]}>
                <View style={styles.index}>
                  <Text style={styles.indexText}>{i + 1}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.taskTitle}>{taskTitle(tk)}</Text>
                  <Text style={styles.meta}>{room(tk.roomId) ? roomName(room(tk.roomId)!) : ''}</Text>
                </View>
                <Text style={styles.minutes}>{t('common.minutes', { n: tk.minutes })}</Text>
              </Row>
            ))}
          </Card>
          {worst ? <Text style={[styles.meta, { marginTop: 12, paddingHorizontal: 4, fontSize: 13 }]}>{t('quick.priority', { room: roomName(worst) })}</Text> : null}
        </>
      ) : (
        <Body style={{ marginTop: 18 }}>{t('quick.empty')}</Body>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  options: { flexDirection: 'row', gap: 8, marginTop: 16 },
  option: { flex: 1, height: 72, borderRadius: radius.lg, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  optionOn: { backgroundColor: colors.ink, borderColor: colors.ink },
  optionOff: { backgroundColor: colors.card, borderColor: colors.border },
  optionNum: { fontFamily: fonts.display, fontSize: 22, color: colors.text },
  optionUnit: { fontFamily: fonts.semibold, fontSize: 12, color: colors.text },
  index: { width: 24, height: 24, borderRadius: 12, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' },
  indexText: { fontFamily: fonts.bold, fontSize: 12, color: colors.text },
  taskTitle: { fontFamily: fonts.semibold, fontSize: 15, color: colors.text },
  minutes: { fontFamily: fonts.semibold, fontSize: 13, color: colors.textSoft },
  meta: { fontFamily: fonts.medium, fontSize: 12, color: colors.textMuted },
  clock: { fontFamily: fonts.display, fontSize: 52, color: colors.text },
  current: { fontFamily: fonts.display, fontSize: 22, color: colors.text, marginTop: 4 },
  doneBadge: { width: 72, height: 72, borderRadius: 36, backgroundColor: colors.sageLight, alignItems: 'center', justifyContent: 'center' },
  pointsPill: { marginTop: 16, fontFamily: fonts.bold, fontSize: 14, color: colors.mustardText, backgroundColor: colors.mustardBg, paddingHorizontal: 12, paddingVertical: 6, borderRadius: radius.pill, overflow: 'hidden' },
});
