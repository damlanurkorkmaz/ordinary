import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { BackButton, Body, Button, Card, Eyebrow, Illustration, Row, Screen, tap, Title } from '@/components/ui';
import { dict, t } from '@/i18n';
import { common } from '@/illustrations/generated';
import { colors, fonts, radius } from '@/theme';

// Prices come from the App Store once purchases are wired up (RevenueCat / StoreKit).
const PRICE_YEARLY = '[YILLIK FİYAT]';
const PRICE_MONTHLY = '[AYLIK FİYAT]';

export default function Premium() {
  const [plan, setPlan] = useState<'yearly' | 'monthly'>('yearly');

  return (
    <Screen
      edges={['top', 'bottom']}
      footer={
        <>
          <Button label={t('premium.start')} onPress={() => Alert.alert(t('common.premium'), t('premium.notReady'))} />
          <Row style={{ justifyContent: 'center', gap: 20, paddingTop: 12 }}>
            {[t('premium.restore'), t('premium.terms'), t('premium.privacy')].map((l) => (
              <Pressable key={l} accessibilityRole="link" hitSlop={10}>
                <Text style={styles.link}>{l}</Text>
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

      <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', gap: 10, marginTop: 18 }}>
        {(['yearly', 'monthly'] as const).map((p) => {
          const on = plan === p;
          return (
            <Pressable
              key={p}
              accessibilityRole="radio"
              accessibilityState={{ selected: on }}
              onPress={() => {
                tap();
                setPlan(p);
              }}
              style={[styles.plan, on ? styles.planOn : styles.planOff]}>
              {p === 'yearly' ? <Text style={styles.recommended}>{t('premium.recommended')}</Text> : null}
              <Text style={styles.planName}>{t(`premium.${p}`)}</Text>
              <Text style={styles.planPrice}>{p === 'yearly' ? t('premium.perYear', { price: PRICE_YEARLY }) : t('premium.perMonth', { price: PRICE_MONTHLY })}</Text>
            </Pressable>
          );
        })}
      </View>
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
});
