import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { Button, ProgressBar, Row, Screen, tap, Title } from '@/components/ui';
import { isDue, roomScore } from '@/domain/scoring';
import { useNow } from '@/hooks/useNow';
import { roomName, t } from '@/i18n';
import { useAppStore } from '@/store/useAppStore';
import { colors, fonts, radius } from '@/theme';

export default function TasksTab() {
  const now = useNow();
  const { rooms, tasks } = useAppStore();

  return (
    <Screen>
      <Title style={{ marginTop: 6 }}>{t('tasksTab.title')}</Title>
      <Row style={{ gap: 10, marginTop: 14 }}>
        <Button label={t('tasksTab.quick')} icon="clock" variant="secondary" onPress={() => router.push('/quick')} style={{ flex: 1, height: 52 }} />
        <Button label={t('tasksTab.addTask')} icon="plus" onPress={() => router.push('/task/new')} style={{ flex: 1, height: 52 }} />
      </Row>
      <View style={{ gap: 8, marginTop: 16 }}>
        {rooms.map((room) => {
          const score = roomScore(room.id, tasks, now);
          const roomTasks = tasks.filter((tk) => tk.roomId === room.id && tk.mode !== 'perfect');
          const due = roomTasks.filter((tk) => isDue(tk, now)).length;
          return (
            <Pressable
              key={room.id}
              accessibilityRole="button"
              accessibilityLabel={`${roomName(room)}, ${score} / 100`}
              onPress={() => {
                tap();
                router.push({ pathname: '/room/[id]', params: { id: room.id } });
              }}
              style={({ pressed }) => [styles.room, pressed && { opacity: 0.85 }]}>
              <View style={{ flex: 1 }}>
                <Row style={{ justifyContent: 'space-between' }}>
                  <Text style={styles.name}>{roomName(room)}</Text>
                  <Text style={[styles.score, score < 50 && { color: colors.terracottaText }]}>{score}</Text>
                </Row>
                <ProgressBar value={score} color={score < 50 ? colors.terracotta : colors.sage} style={{ marginTop: 8 }} />
                <Text style={styles.meta}>
                  {t('room.today')}: {due} · {roomTasks.length}
                </Text>
              </View>
              <Icon name="chevron" size={16} color={colors.textFaint} strokeWidth={2} />
            </Pressable>
          );
        })}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  room: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: radius.xl, padding: 16 },
  name: { fontFamily: fonts.display, fontSize: 18, color: colors.text },
  score: { fontFamily: fonts.bold, fontSize: 14, color: colors.sageDark },
  meta: { fontFamily: fonts.medium, fontSize: 12, color: colors.textMuted, marginTop: 8 },
});
