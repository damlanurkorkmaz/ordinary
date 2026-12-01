import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SvgXml } from 'react-native-svg';

import { Icon } from '@/components/Icon';
import { Body, Row, Screen, tap, Title } from '@/components/ui';
import { scenes } from '@/domain/scenes';
import { t } from '@/i18n';
import { useAppStore } from '@/store/useAppStore';
import { colors, fonts, radius } from '@/theme';

/** Composite of the background and every messy layer, used as the card preview. */
function messyPreview(sceneIndex: number) {
  const s = scenes[sceneIndex];
  const inner = (xml: string) => xml.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 470">${inner(s.background)}${s.items.map((i) => inner(i.messy)).join('')}</svg>`;
}

export default function ScenesTab() {
  const premium = useAppStore((s) => s.premium);

  return (
    <Screen>
      <Title style={{ marginTop: 6 }}>{t('scenes.title')}</Title>
      <Body style={{ marginTop: 6 }}>{t('scenes.body')}</Body>
      <View style={{ gap: 12, marginTop: 16 }}>
        {scenes.map((scene, i) => {
          const locked = scene.premium && !premium;
          return (
            <Pressable
              key={scene.id}
              accessibilityRole="button"
              accessibilityLabel={`${t(scene.eyebrowKey)} ${t(scene.titleKey)}${locked ? `, ${t('scenes.locked')}` : ''}`}
              onPress={() => {
                tap();
                router.push(locked ? '/premium' : { pathname: '/scene/[id]', params: { id: scene.id } });
              }}
              style={({ pressed }) => [styles.card, pressed && { opacity: 0.9 }]}>
              <View style={styles.preview}>
                <SvgXml xml={messyPreview(i)} width="100%" height="100%" preserveAspectRatio="xMidYMid slice" />
              </View>
              <Row style={{ padding: 14, gap: 12 }}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.eyebrow}>{t(scene.eyebrowKey)} · {t('common.minutes', { n: scene.minutes })}</Text>
                  <Text style={styles.title}>{t(scene.titleKey)}</Text>
                </View>
                {locked ? <Text style={styles.lock}>{t('common.premium')}</Text> : <Icon name="chevron" size={16} color={colors.textFaint} strokeWidth={2} />}
              </Row>
            </Pressable>
          );
        })}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: radius.xl, overflow: 'hidden' },
  preview: { height: 150, backgroundColor: colors.bg },
  eyebrow: { fontFamily: fonts.bold, fontSize: 11, letterSpacing: 1.1, color: colors.textMuted },
  title: { fontFamily: fonts.display, fontSize: 20, color: colors.text, marginTop: 2 },
  lock: { fontFamily: fonts.bold, fontSize: 11, color: colors.mustardText, backgroundColor: colors.mustardBg, paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.pill, overflow: 'hidden' },
});
