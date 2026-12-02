import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { petArt } from '@/components/petArt';
import { Body, Button, Illustration, Screen, tap, Title } from '@/components/ui';
import type { PetKind } from '@/domain/types';
import { t } from '@/i18n';
import { ensurePermission } from '@/notifications';
import { useAppStore } from '@/store/useAppStore';
import { colors, fonts, radius } from '@/theme';

const kinds: PetKind[] = ['cat', 'dog', 'rabbit', 'hamster'];

export default function Onboarding() {
  const complete = useAppStore((s) => s.completeOnboarding);
  const [choice, setChoice] = useState<PetKind | 'none'>('cat');
  const [name, setName] = useState(t('onboarding.defaultName'));

  const finish = (skip = false) => {
    complete(skip || choice === 'none' ? null : { kind: choice, name: name.trim() || t('onboarding.defaultName') });
    router.replace('/');
    // Ask once, right after the user has committed to the app.
    ensurePermission().catch(() => {});
  };

  return (
    <Screen
      footer={<Button label={t('common.continue')} onPress={() => finish()} />}
      contentStyle={{ paddingTop: 8 }}>
      <View style={styles.top}>
        <View style={styles.steps} accessibilityLabel="3 / 4">
          {[0, 1, 2, 3].map((i) => (
            <View key={i} style={[styles.step, { backgroundColor: i < 3 ? colors.ink : '#D6CFC3' }]} />
          ))}
        </View>
        <Pressable accessibilityRole="button" onPress={() => finish(true)} style={styles.skip}>
          <Text style={styles.skipText}>{t('common.skip')}</Text>
        </Pressable>
      </View>

      <Title style={{ marginTop: 14 }}>{t('onboarding.title')}</Title>
      <Body style={{ marginTop: 8 }}>{t('onboarding.body')}</Body>

      <View style={styles.grid} accessibilityRole="radiogroup">
        {kinds.map((k) => {
          const on = choice === k;
          return (
            <Pressable
              key={k}
              accessibilityRole="radio"
              accessibilityState={{ selected: on }}
              onPress={() => {
                tap();
                setChoice(k);
              }}
              style={[styles.card, on ? styles.cardOn : styles.cardOff]}>
              <Illustration xml={petArt[k]} width={76} height={76} />
              <Text style={styles.petName}>{t(`onboarding.pets.${k}.name`)}</Text>
              <Text style={styles.petDesc}>{t(`onboarding.pets.${k}.desc`)}</Text>
            </Pressable>
          );
        })}
      </View>

      <Pressable
        accessibilityRole="radio"
        accessibilityState={{ selected: choice === 'none' }}
        onPress={() => {
          tap();
          setChoice('none');
        }}
        style={[styles.none, choice === 'none' ? styles.cardOn : styles.cardOff]}>
        <View style={{ flex: 1 }}>
          <Text style={styles.petName}>{t('onboarding.noPet')}</Text>
          <Text style={styles.petDesc}>{t('onboarding.noPetHint')}</Text>
        </View>
        <View style={[styles.radio, choice === 'none' ? { borderWidth: 6, borderColor: colors.ink } : { borderWidth: 1.5, borderColor: colors.control }]} />
      </Pressable>

      {choice !== 'none' ? (
        <View style={{ marginTop: 16 }}>
          <Text nativeID="petNameLabel" style={styles.label}>
            {t('onboarding.nameLabel')}
          </Text>
          <TextInput
            accessibilityLabelledBy="petNameLabel"
            value={name}
            onChangeText={setName}
            maxLength={24}
            style={styles.input}
            returnKeyType="done"
          />
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  steps: { flexDirection: 'row', gap: 4, flex: 1, maxWidth: 200 },
  step: { flex: 1, height: 3, borderRadius: 3 },
  skip: { paddingVertical: 12, paddingLeft: 16 },
  skipText: { fontFamily: fonts.semibold, fontSize: 14, color: colors.textMuted },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 20 },
  card: { width: '48%', flexGrow: 1, alignItems: 'center', paddingVertical: 12, paddingHorizontal: 8, borderRadius: radius.xl, backgroundColor: colors.card },
  cardOn: { borderWidth: 2, borderColor: colors.ink },
  cardOff: { borderWidth: 1, borderColor: colors.border, margin: 1 },
  petName: { fontFamily: fonts.bold, fontSize: 15, color: colors.text, marginTop: 4 },
  petDesc: { fontFamily: fonts.medium, fontSize: 12, color: colors.textMuted },
  none: { marginTop: 10, flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: radius.xl, backgroundColor: colors.card },
  radio: { width: 20, height: 20, borderRadius: 10 },
  label: { fontFamily: fonts.semibold, fontSize: 13, color: colors.textSoft, marginBottom: 6 },
  input: { height: 48, borderRadius: radius.md, borderWidth: 1, borderColor: '#D6CFC3', backgroundColor: colors.card, paddingHorizontal: 14, fontFamily: fonts.semibold, fontSize: 16, color: colors.text },
});
