import { router } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { Body, Card, CheckCircle, Eyebrow, H2, Illustration, Row, Screen, tap, Title } from '@/components/ui';
import { pointsFor } from '@/domain/scoring';
import type { Task } from '@/domain/types';
import { useNow } from '@/hooks/useNow';
import { roomName, t, taskTitle } from '@/i18n';
import { common } from '@/illustrations/generated';
import { photoUri } from '@/photos';
import { useAppStore } from '@/store/useAppStore';
import { colors, fonts, HIT, radius } from '@/theme';

const iconFor: Record<string, string> = {
  'seed-spicesAlphabetical': common.iSpice,
  'seed-booksByColor': common.iBooks,
  'seed-labelCables': common.iCable,
  'seed-fridgeZones': common.iFridge,
  'seed-rainbowWardrobe': common.iBooks,
};

export default function ModesTab() {
  useNow();
  const { tasks, rooms, premium, toggleTask, beforeAfters } = useAppStore();
  const openPhotos = (taskId?: string) => {
    const open = beforeAfters.find((b) => b.taskId === taskId && taskId && !b.after);
    router.push(open ? { pathname: '/before-after/[id]', params: { id: open.id } } : { pathname: '/before-after/[id]', params: { id: 'new', ...(taskId ? { taskId } : {}) } });
  };
  const perfect = tasks.filter((tk) => tk.mode === 'perfect');
  const room = (tk: Task) => rooms.find((r) => r.id === tk.roomId);

  return (
    <Screen>
      <Row style={{ justifyContent: 'flex-end' }}>
        <Text style={styles.badge}>{t('modes.badge')}</Text>
      </Row>
      <Eyebrow style={{ marginTop: 10 }}>{t('modes.eyebrow')}</Eyebrow>
      <Title style={{ fontSize: 32 }}>{t('modes.title')}</Title>
      <Body>{t('modes.body')}</Body>

      <Card style={{ marginTop: 14, padding: 10 }}>
        <View style={{ borderRadius: 12, overflow: 'hidden' }}>
          <Illustration xml={common.wardrobe} aspectRatio={652 / 280} />
          <Text style={[styles.tag, { left: 8, backgroundColor: colors.white, color: colors.ink }]}>{t('modes.before')}</Text>
          <Text style={[styles.tag, { left: '52%', backgroundColor: colors.ink, color: colors.white }]}>{t('modes.after')}</Text>
        </View>
        <Text style={[styles.title, { marginTop: 10, paddingHorizontal: 4 }]}>{t('modes.beforeAfter')}</Text>
      </Card>

      <Row style={{ justifyContent: 'space-between', marginTop: 16, marginBottom: 8 }}>
        <H2>{t('beforeAfter.album')}</H2>
      </Row>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        <Pressable accessibilityRole="button" onPress={() => openPhotos()} style={[styles.thumb, styles.thumbNew]}>
          <Icon name="camera" size={22} color={colors.textSoft} />
          <Text style={styles.thumbNewText}>{t('beforeAfter.new')}</Text>
        </Pressable>
        {beforeAfters.map((b) => (
          <Pressable
            key={b.id}
            accessibilityRole="button"
            accessibilityLabel={`${b.title}${b.after ? '' : `, ${t('beforeAfter.inProgress')}`}`}
            onPress={() => router.push({ pathname: '/before-after/[id]', params: { id: b.id } })}
            style={styles.thumb}>
            <Image source={{ uri: photoUri(b.after ?? b.before) }} style={StyleSheet.absoluteFill} resizeMode="cover" />
            {!b.after ? <Text style={styles.thumbTag}>{t('beforeAfter.inProgress')}</Text> : null}
          </Pressable>
        ))}
      </ScrollView>

      <H2 style={{ marginTop: 16, marginBottom: 8 }}>{t('modes.tasks')}</H2>
      <View style={{ gap: 8 }}>
        {perfect.map((tk) => {
          const locked = tk.premium && !premium;
          const done = !!tk.lastDoneAt;
          return (
            <View key={tk.id} style={styles.row}>
              <View style={styles.icon}>
                <Illustration xml={iconFor[tk.id] ?? common.iBooks} width={34} height={34} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.title, done && { color: colors.textFaint, textDecorationLine: 'line-through' }]}>{tk.title ?? taskTitle(tk)}</Text>
                <Text style={styles.meta}>
                  {room(tk) ? roomName(room(tk)!) : ''} · {t('common.minutes', { n: tk.minutes })}
                </Text>
              </View>
              {!locked ? (
                <Pressable accessibilityRole="button" accessibilityLabel={`${t('beforeAfter.takePhoto')}: ${taskTitle(tk)}`} onPress={() => openPhotos(tk.id)} style={styles.cam}>
                  <Icon name="camera" size={20} color={colors.textSoft} strokeWidth={1.8} />
                </Pressable>
              ) : null}
              {locked ? (
                <Pressable accessibilityRole="button" onPress={() => router.push('/premium')} style={styles.unlock}>
                  <Text style={styles.unlockText}>{t('modes.unlock')}</Text>
                </Pressable>
              ) : (
                <Pressable
                  accessibilityRole="checkbox"
                  accessibilityLabel={taskTitle(tk)}
                  accessibilityState={{ checked: done }}
                  onPress={() => {
                    tap();
                    toggleTask(tk.id);
                  }}
                  style={{ width: HIT, height: HIT, alignItems: 'center', justifyContent: 'center' }}>
                  {done ? <CheckCircle done /> : <Text style={styles.points}>+{pointsFor(tk.minutes)}</Text>}
                </Pressable>
              )}
            </View>
          );
        })}
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={() => router.push({ pathname: '/scene/[id]', params: { id: 'morning-bedroom' } })}
        style={({ pressed }) => [styles.sceneCard, pressed && { opacity: 0.9 }]}>
        <View style={{ flex: 1 }}>
          <Text style={styles.sceneEyebrow}>
            {t('modes.sceneEyebrow')} · {t('scenes.morning.eyebrow')}
          </Text>
          <Text style={styles.sceneTitle}>{t('rooms.bedroom')}</Text>
        </View>
        <Icon name="chevron" size={18} color={colors.white} strokeWidth={2} />
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  badge: { fontFamily: fonts.semibold, fontSize: 12, color: colors.textSoft, borderWidth: 1, borderColor: '#D6CFC3', paddingHorizontal: 10, paddingVertical: 6, borderRadius: radius.pill },
  tag: { position: 'absolute', top: 8, fontFamily: fonts.bold, fontSize: 11, letterSpacing: 0.9, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: radius.lg, padding: 6, paddingRight: 8 },
  icon: { width: 44, height: 44, borderRadius: radius.sm, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' },
  title: { fontFamily: fonts.semibold, fontSize: 15, color: colors.text },
  meta: { fontFamily: fonts.medium, fontSize: 12, color: colors.textMuted },
  points: { fontFamily: fonts.bold, fontSize: 13, color: colors.textMuted },
  unlock: { height: 36, paddingHorizontal: 12, borderRadius: radius.pill, borderWidth: 1, borderColor: colors.borderStrong, justifyContent: 'center' },
  unlockText: { fontFamily: fonts.semibold, fontSize: 13, color: colors.ink },
  cam: { width: HIT, height: HIT, alignItems: 'center', justifyContent: 'center' },
  thumb: { width: 96, height: 128, borderRadius: radius.md, overflow: 'hidden', backgroundColor: colors.segment },
  thumbNew: { alignItems: 'center', justifyContent: 'center', gap: 6, backgroundColor: colors.card, borderWidth: 1.5, borderStyle: 'dashed', borderColor: colors.control },
  thumbNewText: { fontFamily: fonts.semibold, fontSize: 12, color: colors.textSoft },
  thumbTag: { position: 'absolute', left: 6, bottom: 6, fontFamily: fonts.bold, fontSize: 10, color: colors.white, backgroundColor: 'rgba(43,42,40,0.8)', paddingHorizontal: 6, paddingVertical: 3, borderRadius: 6, overflow: 'hidden' },
  sceneCard: { marginTop: 12, flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: colors.ink, borderRadius: radius.xl, padding: 16 },
  sceneEyebrow: { fontFamily: fonts.bold, fontSize: 11, letterSpacing: 1.3, color: colors.inverseMuted },
  sceneTitle: { fontFamily: fonts.display, fontSize: 18, color: colors.white, marginTop: 2 },
});
