import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Alert, Linking, Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { BackButton, Body, Button, Card, Eyebrow, Illustration, Row, Screen, tap, Title } from '@/components/ui';
import { PRIVACY_URL, TERMS_URL } from '@/constants/links';
import { dict, t } from '@/i18n';
import { common } from '@/illustrations/generated';
import { buy, purchasesEnabled, restore, usePlans, type Plan } from '@/purchases';
import { colors, fonts, radius } from '@/theme';

export default function Premium() {
  const { plans, status } = usePlans();
  const [kind, setKind] = useState<Plan['kind']>('yearly');
  const [busy, setBusy] = useState(false);
  const selected = plans.find((p) => p.kind === kind) ?? plans[0];

  const onBuy = async () => {
    if (!purchasesEnabled || !selected) return Alert.alert(t('common.premium'), t('premium.notReady'));
    setBusy(true);
    const outcome = await buy(selected);
    setBusy(false);
    if (outcome === 'success') {
      Alert.alert(t('common.premium'), t('premium.welcome'));
      router.back();
    } else if (outcome === 'error') {
      Alert.alert(t('common.premium'), t('premium.error'));
    }
  };

  const onRestore = async () => {
    if (!purchasesEnabled) return Alert.alert(t('common.premium'), t('premium.notReady'));
    setBusy(true);
    try {
      const ok = await restore();
      Alert.alert(t('common.premium'), ok ? t('premium.restored') : t('premium.nothingToRestore'));
      if (ok) router.back();
    } catch {
      Alert.alert(t('common.premium'), t('premium.error'));
    } finally {
      setBusy(false);
    }
  };

  const cta = selected?.trialDays ? t('premium.trial', { n: selected.trialDays }) : purchasesEnabled ? t('premium.subscribe') : t('premium.start');
  const links: [string, () => void][] = [
    [t('premium.restore'), onRestore],
    [t('premium.terms'), () => Linking.openURL(TERMS_URL)],
    ...(PRIVACY_URL ? ([[t('premium.privacy'), () => Linking.openURL(PRIVACY_URL)]] as [string, () => void][]) : []),
  ];

  return (
    <Screen
      edges={['top', 'bottom']}
      footer={
        <>
          <Button label={busy ? '…' : cta} onPress={onBuy} disabled={busy || (purchasesEnabled && status === 'loading')} />
          <Row style={{ justifyContent: 'center', gap: 20, paddingTop: 12 }}>
            {links.map(([label, onPress]) => (
              <Pressable key={label} accessibilityRole="link" hitSlop={10} onPress={onPress} disabled={busy}>
                <Text style={styles.link}>{label}</Text>
              </Pressable>
            ))}
          </Row>
        </>
      }>
      <Row style={{ justifyContent: 'space-between' }}>
        <Eyebrow>{t('premium.eyebrow')}</Eyebrow>
        <BackButton icon="close" />
      </Row>
      <View style={{ alignItems: 'center' }}>
        <Illustration xml={common.house} width={256} height={160} />
      </View>
      <Title style={{ textAlign: 'center', marginTop: 10 }}>{t('premium.title')}</Title>
      <Body style={{ textAlign: 'center', fontSize: 14, marginTop: 6, paddingHorizontal: 16 }}>{t('premium.body')}</Body>

      <Card style={{ marginTop: 20, padding: 16, gap: 12 }}>
        {dict().premium.benefits.map((b) => (
          <Row key={b} style={{ gap: 12 }}>
            <Icon name="check" size={18} color={colors.sage} strokeWidth={2.5} />
            <Text style={styles.benefit}>{b}</Text>
          </Row>
        ))}
      </Card>

      {purchasesEnabled && status === 'loading' ? (
        <Row style={{ gap: 8, justifyContent: 'center', marginTop: 24 }}>
          <ActivityIndicator color={colors.ink} />
          <Text style={styles.meta}>{t('premium.loading')}</Text>
        </Row>
      ) : (
        <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', gap: 10, marginTop: 18 }}>
          {(['yearly', 'monthly'] as const).map((k) => {
            const plan = plans.find((p) => p.kind === k);
            if (purchasesEnabled && !plan) return null;
            const on = kind === k;
            const price = plan?.price ?? (k === 'yearly' ? '[YILLIK FİYAT]' : '[AYLIK FİYAT]');
            return (
              <Pressable
                key={k}
                accessibilityRole="radio"
                accessibilityState={{ selected: on }}
                onPress={() => {
                  tap();
                  setKind(k);
                }}
                style={[styles.plan, on ? styles.planOn : styles.planOff]}>
                {k === 'yearly' ? <Text style={styles.recommended}>{t('premium.recommended')}</Text> : null}
                <Text style={styles.planName}>{t(`premium.${k}`)}</Text>
                <Text style={styles.planPrice}>{k === 'yearly' ? t('premium.perYear', { price }) : t('premium.perMonth', { price })}</Text>
              </Pressable>
            );
          })}
        </View>
      )}

      <Text style={[styles.meta, { marginTop: 16, textAlign: 'center', lineHeight: 17 }]}>{t('premium.legal')}</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  benefit: { flex: 1, fontFamily: fonts.medium, fontSize: 15, color: colors.text },
  plan: { flex: 1, padding: 14, borderRadius: radius.lg, backgroundColor: colors.card },
  planOn: { borderWidth: 2, borderColor: colors.ink },
  planOff: { borderWidth: 1, borderColor: '#D6CFC3', margin: 1 },
  recommended: { position: 'absolute', top: -10, right: 10, fontFamily: fonts.bold, fontSize: 11, color: colors.white, backgroundColor: colors.ink, paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.pill, overflow: 'hidden' },
  planName: { fontFamily: fonts.bold, fontSize: 15, color: colors.text },
  planPrice: { fontFamily: fonts.regular, fontSize: 13, color: colors.textSoft, marginTop: 2 },
  link: { fontFamily: fonts.semibold, fontSize: 12, color: colors.textSoft },
  meta: { fontFamily: fonts.regular, fontSize: 11, color: colors.textMuted },
});
