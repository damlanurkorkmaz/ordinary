import { getLocales } from 'expo-localization';
import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { petArt } from '@/components/petArt';
import { TaskRow } from '@/components/TaskRow';
import { Card, H2, Illustration, ProgressBar, Row, Screen, Title } from '@/components/ui';
import { dateLine, greeting } from '@/domain/format';
import { currentStreak, houseScore, isDoneToday, isDue, petMood, roomScore } from '@/domain/scoring';
import { useNow } from '@/hooks/useNow';
import { roomName, t } from '@/i18n';
import { common } from '@/illustrations/generated';
import { useAppStore } from '@/store/useAppStore';
import { colors, fonts, radius } from '@/theme';

export default function Home() {
  const now = useNow();
  const { rooms, tasks, completions, points, pet } = useAppStore();

  const scores = useMemo(() => rooms.map((r) => ({ room: r, score: roomScore(r.id, tasks, now) })), [rooms, tasks, now]);
  const worst = [...scores].sort((a, b) => a.score - b.score)[0];
  const mood = petMood(houseScore(rooms.map((r) => r.id), tasks, now));
  const streak = currentStreak(completions, now);

  const today = useMemo(
    () =>
      tasks
        .filter((tk) => tk.mode !== 'perfect' && (isDue(tk, now) || isDoneToday(tk, now)))
        .sort((a, b) => Number(isDoneToday(a, now)) - Number(isDoneToday(b, now))),
    [tasks, now],
  );
  const doneCount = today.filter((tk) => isDoneToday(tk, now)).length;
  const roomById = (id: string) => rooms.find((r) => r.id === id);

  return (
    <Screen>
      <Row style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <View>
          <Text style={styles.eyebrow}>{dateLine(now, getLocales()[0]?.languageTag ?? 'tr-TR')}</Text>
          <Title>{greeting(now)}</Title>
        </View>
        <Row style={{ gap: 6, paddingBottom: 4 }}>
          <View style={styles.chip} accessibilityLabel={t('common.points', { n: points })}>
            <View style={styles.dot} />
            <Text style={styles.chipText}>{points}</Text>
          </View>
          <View style={styles.chip} accessibilityLabel={t('home.streak', { n: streak })}>
            <Icon name="flame" size={13} color={colors.terracotta} />
            <Text style={styles.chipText}>{t('home.streak', { n: streak })}</Text>
          </View>
        </Row>
      </Row>

      <Card style={{ marginTop: 16, padding: 12 }}>
        <View accessible accessibilityRole="image" accessibilityLabel={t('home.houseAlt')}>
          <Illustration xml={common.house} aspectRatio={640 / 400} />
        </View>
        <View style={styles.rooms}>
          {scores.map(({ room, score }) => (
            <View key={room.id} style={styles.roomCell}>
              <Row style={{ justifyContent: 'space-between' }}>
                <Text style={styles.roomName}>{roomName(room)}</Text>
                <Text style={[styles.roomScore, score < 50 && { color: colors.terracottaText }]}>{score}</Text>
              </Row>
              <ProgressBar value={score} color={score < 50 ? colors.terracotta : colors.sage} style={{ marginTop: 6 }} />
            </View>
          ))}
        </View>
      </Card>

      {pet ? (
        <Row style={{ gap: 10, marginTop: 10 }}>
          <Illustration xml={petArt[pet.kind]} width={36} height={36} />
          <Text style={styles.petLine}>
            {t(`home.mood.${mood}`, { name: pet.name, room: worst ? roomName(worst.room).toLocaleLowerCase() : '' })}
          </Text>
        </Row>
      ) : null}

      <Row style={{ justifyContent: 'space-between', marginTop: 18, marginBottom: 8 }}>
        <H2>{t('home.today')}</H2>
        <Text style={styles.count}>
          {doneCount} / {today.length}
        </Text>
      </Row>
      <View style={{ gap: 8 }}>
        {today.map((tk) => (
          <TaskRow key={tk.id} task={tk} now={now} meta={`${roomById(tk.roomId) ? roomName(roomById(tk.roomId)!) : ''} · ${t('common.minutes', { n: tk.minutes })}`} />
        ))}
        {today.length === 0 ? <Text style={styles.petLine}>{t('home.allDone')}</Text> : null}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  eyebrow: { fontFamily: fonts.bold, fontSize: 11, letterSpacing: 1.3, color: colors.textMuted },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 6 },
  chipText: { fontFamily: fonts.bold, fontSize: 13, color: colors.text },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.mustard },
  rooms: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 12, rowGap: 10, columnGap: 16 },
  roomCell: { width: '46%', flexGrow: 1 },
  roomName: { fontFamily: fonts.semibold, fontSize: 13, color: colors.text },
  roomScore: { fontFamily: fonts.semibold, fontSize: 13, color: colors.textMuted },
  petLine: { flex: 1, fontFamily: fonts.regular, fontSize: 14, color: colors.textSoft },
  count: { fontFamily: fonts.semibold, fontSize: 13, color: colors.textMuted },
});
