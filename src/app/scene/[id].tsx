import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Icon } from '@/components/Icon';
import { ScenePlayer } from '@/components/ScenePlayer';
import { BackButton, Body, Button, Card, Eyebrow, ProgressBar, Row } from '@/components/ui';
import { getScene } from '@/domain/scenes';
import { t } from '@/i18n';
import { useAppStore } from '@/store/useAppStore';
import { colors, fonts, radius } from '@/theme';

export default function SceneScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const scene = getScene(id);
  const recordScene = useAppStore((s) => s.recordScene);
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [recorded, setRecorded] = useState(false);

  if (!scene) return null;
  const count = scene.items.filter((i) => done[i.key]).length;
  const finished = count === scene.items.length;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <Row style={{ gap: 12, paddingHorizontal: 20, paddingTop: 8 }}>
          <BackButton icon="close" />
          <View style={{ flex: 1 }}>
            <Eyebrow>{t(scene.eyebrowKey)}</Eyebrow>
            <Text style={styles.title}>{t(scene.titleKey)}</Text>
          </View>
          <Text style={styles.counter}>
            {count} / {scene.items.length}
          </Text>
        </Row>
        <ProgressBar value={(count / scene.items.length) * 100} height={4} style={{ marginHorizontal: 20, marginTop: 14 }} />

        <View style={{ marginTop: 14 }}>
          <ScenePlayer scene={scene} done={done} onTidy={(k) => setDone((d) => ({ ...d, [k]: true }))} />
        </View>

        {!finished ? (
          <View style={{ paddingHorizontal: 20, paddingTop: 14 }}>
            <Text style={styles.hint}>{t('scenes.hint')}</Text>
            <View style={styles.chips}>
              {scene.hitOrder.map((key) => {
                const item = scene.items.find((i) => i.key === key)!;
                const on = !!done[key];
                return (
                  <View key={key} style={[styles.chip, on ? styles.chipOn : styles.chipOff]} accessibilityState={{ checked: on }} accessible accessibilityLabel={t(item.labelKey)}>
                    <View style={[styles.chipDot, on ? { backgroundColor: colors.sage } : { borderWidth: 1.5, borderColor: colors.control }]}>
                      {on ? <Icon name="check" size={10} color={colors.white} strokeWidth={4} /> : null}
                    </View>
                    <Text style={[styles.chipText, on && { color: colors.sageDark }]} numberOfLines={1}>
                      {t(item.labelKey)}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>
        ) : (
          <Card style={{ marginHorizontal: 20, marginTop: 16, padding: 18 }}>
            <Row style={{ justifyContent: 'space-between' }}>
              <Text style={styles.doneTitle}>{t(scene.doneTitleKey)}</Text>
              <Text style={styles.points}>{t('common.points', { n: scene.points })}</Text>
            </Row>
            <Body style={{ marginTop: 4, fontSize: 14 }}>{t(scene.doneBodyKey)}</Body>
            <Row style={{ gap: 8, marginTop: 14 }}>
              <Button
                label={t('scenes.replay')}
                variant="secondary"
                onPress={() => {
                  setDone({});
                }}
                style={{ flex: 1, height: 48 }}
              />
              <Button
                label={recorded ? t('common.done') : t('scenes.didItForReal')}
                disabled={recorded}
                onPress={() => {
                  recordScene(scene.id, scene.minutes, scene.points);
                  setRecorded(true);
                  router.back();
                }}
                style={{ flex: 1.4, height: 48 }}
              />
            </Row>
          </Card>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  title: { fontFamily: fonts.display, fontSize: 22, color: colors.text },
  counter: { fontFamily: fonts.bold, fontSize: 14, color: colors.text, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: radius.pill, paddingHorizontal: 12, paddingVertical: 8, overflow: 'hidden' },
  hint: { fontFamily: fonts.medium, fontSize: 13, color: colors.textMuted, marginBottom: 10 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  chip: { width: '48.8%', height: 34, borderRadius: radius.sm, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 10, borderWidth: 1 },
  chipOn: { backgroundColor: colors.sageLight, borderColor: '#D3DECE' },
  chipOff: { backgroundColor: colors.card, borderColor: colors.border },
  chipDot: { width: 16, height: 16, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  chipText: { flex: 1, fontFamily: fonts.semibold, fontSize: 13, color: colors.text },
  doneTitle: { fontFamily: fonts.display, fontSize: 24, color: colors.text },
  points: { fontFamily: fonts.bold, fontSize: 13, color: colors.mustardText, backgroundColor: colors.mustardBg, paddingHorizontal: 10, paddingVertical: 5, borderRadius: radius.pill, overflow: 'hidden' },
});
