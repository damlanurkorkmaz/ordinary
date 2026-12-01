import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BackButton, Illustration, Pill, Row, Screen, tap, Title } from '@/components/ui';
import { canBuy, shopItems, type ShopCategory } from '@/domain/shop';
import { t } from '@/i18n';
import { useAppStore } from '@/store/useAppStore';
import { colors, fonts, radius } from '@/theme';

type Tab = 'all' | ShopCategory;

export default function Shop() {
  const { points, owned, premium, buy } = useAppStore();
  const [tab, setTab] = useState<Tab>('all');
  const [selected, setSelected] = useState<string | null>(shopItems[0].id);
  const [justBought, setJustBought] = useState<string | null>(null);

  const items = shopItems.filter((i) => tab === 'all' || i.category === tab);
  const sel = shopItems.find((i) => i.id === selected);
  const status = sel ? canBuy(sel, points, owned, premium) : null;

  const cta = () => {
    if (!sel || !status) return;
    if (status === 'premium') return router.push('/premium');
    if (status === 'insufficient') return router.push('/quick');
    if (status === 'ok' && buy(sel.id) === 'ok') setJustBought(sel.id);
  };
  const ctaLabel = status === 'premium' ? t('shop.getPremium') : status === 'insufficient' ? t('shop.earn') : status === 'owned' ? t('shop.owned') : t('shop.place');

  return (
    <Screen
      edges={['top', 'bottom']}
      footer={
        sel ? (
          <View style={styles.bar}>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.barTitle}>{t(sel.nameKey)}</Text>
              <Text style={styles.barMeta}>
                {justBought === sel.id ? t('shop.bought') : `${t(sel.roomKey)} · ${t('common.points', { n: sel.price })}`}
              </Text>
            </View>
            <Pressable accessibilityRole="button" disabled={status === 'owned'} onPress={cta} style={[styles.barButton, status === 'owned' && { opacity: 0.5 }]}>
              <Text style={styles.barButtonText}>{ctaLabel}</Text>
            </Pressable>
          </View>
        ) : undefined
      }>
      <Row style={{ gap: 12 }}>
        <BackButton />
        <Title style={{ flex: 1, fontSize: 28 }}>{t('shop.title')}</Title>
        <View style={styles.balance}>
          <View style={styles.dot} />
          <Text style={styles.balanceText}>{t('common.points', { n: points })}</Text>
        </View>
      </Row>

      <View accessibilityRole="tablist" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 16 }}>
        {(['all', 'furniture', 'plant', 'light', 'pet'] as Tab[]).map((c) => (
          <Pill key={c} label={t(`shop.categories.${c}`)} selected={tab === c} onPress={() => setTab(c)} style={{ height: 38, paddingHorizontal: 14 }} />
        ))}
      </View>

      <View style={styles.grid}>
        {items.map((item) => {
          const on = item.id === selected;
          const st = canBuy(item, points, owned, premium);
          const price =
            st === 'owned' ? t('shop.owned') : item.premium && !premium ? t('common.premium') : st === 'insufficient' ? `${t('common.points', { n: item.price })} · ${t('shop.missing', { n: item.price - points })}` : t('common.points', { n: item.price });
          return (
            <Pressable
              key={item.id}
              accessibilityRole="button"
              accessibilityState={{ selected: on }}
              onPress={() => {
                tap();
                setSelected(item.id);
              }}
              style={[styles.card, on ? styles.cardOn : styles.cardOff]}>
              <View style={styles.art}>
                <Illustration xml={item.art} width={90} height={72} />
              </View>
              <Text style={styles.name}>{t(item.nameKey)}</Text>
              <Text style={[styles.price, item.premium && !premium && { color: colors.mustardText }]}>{price}</Text>
            </Pressable>
          );
        })}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  balance: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: radius.pill, paddingHorizontal: 12, paddingVertical: 8 },
  balanceText: { fontFamily: fonts.bold, fontSize: 14, color: colors.text },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.mustard },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 14 },
  card: { width: '48%', flexGrow: 1, padding: 8, paddingBottom: 10, borderRadius: radius.lg, backgroundColor: colors.card },
  cardOn: { borderWidth: 2, borderColor: colors.ink },
  cardOff: { borderWidth: 1, borderColor: colors.border, margin: 1 },
  art: { alignItems: 'center', backgroundColor: colors.bg, borderRadius: radius.sm, paddingVertical: 4 },
  name: { fontFamily: fonts.semibold, fontSize: 14, color: colors.text, marginTop: 8 },
  price: { fontFamily: fonts.semibold, fontSize: 12, color: colors.textSoft, marginTop: 2 },
  bar: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.ink, borderRadius: radius.xl, paddingVertical: 10, paddingLeft: 16, paddingRight: 10 },
  barTitle: { fontFamily: fonts.semibold, fontSize: 15, color: colors.white },
  barMeta: { fontFamily: fonts.regular, fontSize: 12, color: colors.inverseMuted },
  barButton: { height: 44, borderRadius: radius.md, backgroundColor: colors.white, paddingHorizontal: 16, justifyContent: 'center' },
  barButtonText: { fontFamily: fonts.bold, fontSize: 14, color: colors.ink },
});
