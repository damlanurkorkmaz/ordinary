import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { TaskRow } from '@/components/TaskRow';
import { BackButton, Button, Card, H2, Illustration, ProgressBar, Row, Screen, Segmented, Title } from '@/components/ui';
import { frequencyLabel } from '@/domain/format';
import { DAY, isDoneToday, isDue, roomScore, startOfDay } from '@/domain/scoring';
import { useNow } from '@/hooks/useNow';
import { roomName, t } from '@/i18n';
import { common } from '@/illustrations/generated';
import { useAppStore } from '@/store/useAppStore';
import { colors, fonts } from '@/theme';

type Filter = 'all' | 'daily' | 'weekly';

export default function RoomScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const now = useNow();
  const { rooms, tasks } = useAppStore();
  const room = rooms.find((r) => r.id === id);
  const [filter, setFilter] = useState<Filter>('all');

  const roomTasks = useMemo(
    () =>
      tasks.filter(
        (tk) => tk.roomId === id && tk.mode !== 'perfect' && (filter === 'all' || tk.frequency.type === filter),
      ),
    [tasks, id, filter],
  );
  if (!room) return null;

  const score = roomScore(room.id, tasks, now);
  const lastDone = Math.max(0, ...tasks.filter((tk) => tk.roomId === id && tk.lastDoneAt).map((tk) => tk.lastDoneAt!));
  const daysAgo = lastDone ? Math.round((startOfDay(now) - startOfDay(lastDone)) / DAY) : null;
  const todayList = roomTasks.filter((tk) => isDue(tk, now) || isDoneToday(tk, now));
  const later = roomTasks.filter((tk) => !todayList.includes(tk));

  return (
    <Screen
      footer={
        <Row style={{ gap: 10 }}>
          <Button label={t('tasksTab.quick')} icon="clock" variant="secondary" onPress={() => router.push('/quick')} style={{ flex: 1, height: 52 }} />
          <Button label={t('tasksTab.addTask')} icon="plus" onPress={() => router.push({ pathname: '/task/new', params: { room: room.id } })} style={{ flex: 1, height: 52 }} />
        </Row>
      }>
      <Row style={{ justifyContent: 'space-between' }}>
        <BackButton />
      </Row>

      <Card style={{ marginTop: 12, padding: 8 }}>
        {room.kind === 'kitchen' ? <Illustration xml={common.kitchen} aspectRatio={270 / 116} style={{ borderRadius: 14, overflow: 'hidden' }} /> : null}
        <Row style={{ justifyContent: 'space-between', alignItems: 'baseline', paddingHorizontal: 8, paddingTop: 8 }}>
          <Title style={{ fontSize: 28 }}>{roomName(room)}</Title>
          <Text style={styles.score}>{t('room.score', { n: score })}</Text>
        </Row>
        <Row style={{ justifyContent: 'space-between', paddingHorizontal: 8, paddingBottom: 8, paddingTop: 4 }}>
          <Text style={styles.meta}>{daysAgo === null ? t('room.never') : daysAgo === 0 ? t('room.lastDeepToday') : t('room.lastDeep', { n: daysAgo })}</Text>
          <ProgressBar value={score} style={{ width: 96 }} color={score < 50 ? colors.terracotta : colors.sage} />
        </Row>
      </Card>

      <View style={{ marginTop: 12 }}>
        <Segmented
          label={t('newTask.frequency')}
          value={filter}
          onChange={setFilter}
          options={[
            { value: 'all', label: t('common.all') },
            { value: 'daily', label: t('frequency.daily') },
            { value: 'weekly', label: t('frequency.weekly') },
          ]}
        />
      </View>

      {todayList.length > 0 ? <H2 style={{ marginTop: 16, marginBottom: 8 }}>{t('room.today')}</H2> : null}
      <View style={{ gap: 8 }}>
        {todayList.map((tk) => (
          <TaskRow key={tk.id} task={tk} now={now} meta={`${frequencyLabel(tk.frequency)} · ${t('common.minutes', { n: tk.minutes })}`} />
        ))}
      </View>

      {later.length > 0 ? <H2 style={{ marginTop: 16, marginBottom: 8 }}>{t('room.later')}</H2> : null}
      <View style={{ gap: 8 }}>
        {later.map((tk) => (
          <TaskRow key={tk.id} task={tk} now={now} meta={`${frequencyLabel(tk.frequency)} · ${t('common.minutes', { n: tk.minutes })}`} />
        ))}
      </View>
      {roomTasks.length === 0 ? <Text style={[styles.meta, { marginTop: 16 }]}>{t('room.empty')}</Text> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  score: { fontFamily: fonts.bold, fontSize: 14, color: colors.sageDark },
  meta: { fontFamily: fonts.medium, fontSize: 13, color: colors.textMuted },
});
