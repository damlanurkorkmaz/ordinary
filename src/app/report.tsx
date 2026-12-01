import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { BackButton, Body, Button, Card, Eyebrow, H2, ProgressBar, Row, Screen, Title } from '@/components/ui';
import { currentStreak, DAY, minutesLast7Days, roomScore, startOfDay, weekdayIndex } from '@/domain/scoring';
import { useNow } from '@/hooks/useNow';
import { dict, getLanguage, roomName, t } from '@/i18n';
import { useAppStore } from '@/store/useAppStore';
import { colors, fonts } from '@/theme';

export default function Report() {
  const now = useNow();
  const { completions, rooms, tasks, premium } = useAppStore();

  if (!premium) {
    return (
      <Screen edges={['top', 'bottom']} footer={<Button label={t('shop.getPremium')} onPress={() => router.push('/premium')} />}>
        <BackButton />
        <Eyebrow style={{ marginTop: 14 }}>{t('report.eyebrow')}</Eyebrow>
        <Body style={{ marginTop: 8 }}>{t('report.locked')}</Body>
      </Screen>
    );
  }

  const week = completions.filter((c) => c.at >= startOfDay(now) - 6 * DAY);
  const minutes = minutesLast7Days(completions, now);
  const total = minutes.reduce((a, b) => a + b, 0);
  const max = Math.max(1, ...minutes);
  const short = dict().weekdays.short;
  const labels = minutes.map((_, i) => short[weekdayIndex(now - (6 - i) * DAY)]);
  const scores = rooms.map((r) => ({ room: r, score: roomScore(r.id, tasks, now) })).sort((a, b) => b.score - a.score);
  const worst = scores[scores.length - 1];
  const locale = getLanguage() === 'tr' ? 'tr-TR' : 'en-GB';
  const range = `${new Date(now - 6 * DAY).toLocaleDateString(locale, { day: 'numeric', month: 'short' })} – ${new Date(now).toLocaleDateString(locale, { day: 'numeric', month: 'short' })}`;

  return (
    <Screen
      edges={['top', 'bottom']}
      footer={worst ? <Button label={t('report.plan', { room: roomName(worst.room) })} onPress={() => router.push('/quick')} /> : undefined}>
      <BackButton />
      <Eyebrow style={{ marginTop: 14 }}>{t('report.eyebrow')}</Eyebrow>
      <Title>{range}</Title>

      <Row style={{ gap: 8, marginTop: 16 }}>
        {[
          [String(week.length), t('report.tasks')],
          [String(total), t('report.minutes')],
          [t('common.days', { n: currentStreak(completions, now) }), t('report.streak')],
        ].map(([v, l]) => (
          <Card key={l} style={{ flex: 1, padding: 12 }}>
            <Text style={styles.stat}>{v}</Text>
            <Text style={styles.meta}>{l}</Text>
          </Card>
        ))}
      </Row>

      <Card style={{ marginTop: 12, padding: 16 }}>
        <Row style={{ justifyContent: 'space-between' }}>
          <H2 style={{ fontSize: 18 }}>{t('report.daily')}</H2>
          <Text style={styles.meta}>{t('report.unit')}</Text>
        </Row>
        <View
          accessible
          accessibilityRole="image"
          accessibilityLabel={minutes.map((m, i) => `${labels[i]} ${m}`).join(', ')}
          style={styles.chart}>
          {minutes.map((m, i) => (
            <View key={i} style={styles.barCol}>
              <Text style={[styles.barValue, m === max && m > 0 && { color: colors.text }]}>{m}</Text>
              <View style={{ width: '100%', height: Math.round((m / max) * 118), borderTopLeftRadius: 4, borderTopRightRadius: 4, backgroundColor: m === max && m > 0 ? colors.sage : colors.sageTint }} />
            </View>
          ))}
        </View>
        <Row style={{ marginTop: 6 }}>
          {labels.map((l, i) => (
            <Text key={i} style={[styles.dayLabel, i === 6 && { color: colors.text }]}>
              {l}
            </Text>
          ))}
        </Row>
      </Card>

      <Card style={{ marginTop: 12, paddingHorizontal: 16, paddingVertical: 6 }}>
        {scores.map(({ room, score }, i) => (
          <Row key={room.id} style={[{ gap: 12, paddingVertical: 10 }, i < scores.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.divider }]}>
            <Text style={[styles.roomName]}>{roomName(room)}</Text>
            <ProgressBar value={score} color={score < 50 ? colors.terracotta : colors.sage} style={{ width: 84 }} />
            <Text style={styles.score}>{score}</Text>
          </Row>
        ))}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  stat: { fontFamily: fonts.display, fontSize: 24, color: colors.text },
  meta: { fontFamily: fonts.medium, fontSize: 12, color: colors.textMuted },
  chart: { flexDirection: 'row', gap: 10, alignItems: 'flex-end', height: 150, marginTop: 12, borderBottomWidth: 1, borderBottomColor: colors.border },
  barCol: { flex: 1, alignItems: 'center', justifyContent: 'flex-end', gap: 4, height: 150 },
  barValue: { fontFamily: fonts.bold, fontSize: 11, color: colors.textMuted },
  dayLabel: { flex: 1, textAlign: 'center', fontFamily: fonts.semibold, fontSize: 12, color: colors.textMuted },
  roomName: { flex: 1, fontFamily: fonts.semibold, fontSize: 14, color: colors.text },
  score: { width: 28, textAlign: 'right', fontFamily: fonts.bold, fontSize: 14, color: colors.text },
});

