import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { Alert, Linking, Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { petArt } from '@/components/petArt';
import { Card, Illustration, Screen, Switch, Title } from '@/components/ui';
import { currentStreak, houseScore, petMood } from '@/domain/scoring';
import { useNow } from '@/hooks/useNow';
import { getLanguage, t } from '@/i18n';
import { ensurePermission } from '@/notifications';
import { purchasesEnabled } from '@/purchases';
import { useAppStore } from '@/store/useAppStore';
import { colors, fonts, radius } from '@/theme';

function SettingRow({ label, value, onPress, last, right }: { label: string; value?: string; onPress?: () => void; last?: boolean; right?: ReactNode }) {
  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : undefined}
      disabled={!onPress}
      onPress={onPress}
      style={[styles.setting, !last && { borderBottomWidth: 1, borderBottomColor: colors.divider }]}>
      <Text style={styles.settingLabel}>{label}</Text>
      {value ? <Text style={styles.settingValue}>{value}</Text> : null}
      {right ?? (onPress ? <Icon name="chevron" size={16} color={colors.textFaint} strokeWidth={2} /> : null)}
    </Pressable>
  );
}

export default function Profile() {
  const now = useNow();
  const s = useAppStore();
  const streak = currentStreak(s.completions, now);
  const mood = petMood(houseScore(s.rooms.map((r) => r.id), s.tasks, now));

  const toggleNotifications = async (on: boolean) => {
    if (!on) return s.setNotifications(false);
    const perm = await ensurePermission();
    if (perm === 'denied') {
      Alert.alert(t('notifications.deniedTitle'), t('notifications.deniedBody'), [
        { text: t('common.cancel'), style: 'cancel' },
        { text: t('notifications.openSettings'), onPress: () => Linking.openSettings() },
      ]);
      return;
    }
    s.setNotifications(true);
  };

  return (
    <Screen>
      <Title style={{ marginTop: 6 }}>{t('profile.title')}</Title>

      <Card style={{ marginTop: 14, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 14 }}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{t('profile.you').charAt(0)}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{t('profile.you')}</Text>
          <Text style={styles.meta}>
            {t('profile.summary', { plan: s.premium ? t('profile.planPremium') : t('profile.planFree'), points: s.points, streak })}
          </Text>
        </View>
        {!s.premium ? (
          <Pressable accessibilityRole="button" onPress={() => router.push('/premium')} style={styles.upgrade}>
            <Text style={styles.upgradeText}>{t('profile.upgrade')}</Text>
          </Pressable>
        ) : null}
      </Card>

      <Card style={{ marginTop: 10, padding: 10, paddingRight: 16, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        {s.pet ? <Illustration xml={petArt[s.pet.kind]} width={52} height={52} /> : <View style={{ width: 52, height: 52 }} />}
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{s.pet ? s.pet.name : t('profile.noPet')}</Text>
          {s.pet ? (
            <Text style={styles.meta}>
              {t(`onboarding.pets.${s.pet.kind}.name`)} · {t(`profile.mood.${mood}`)}
            </Text>
          ) : null}
        </View>
      </Card>

      <Card style={{ marginTop: 10 }}>
        <SettingRow label={t('profile.report')} onPress={() => router.push('/report')} />
        <SettingRow label={t('profile.shop')} value={t('common.points', { n: s.points })} onPress={() => router.push('/shop')} last />
      </Card>

      <Text style={styles.section}>{t('profile.settings')}</Text>
      <Card>
        <SettingRow label={t('profile.notifications')} right={<Switch value={s.notifications} onChange={toggleNotifications} label={t('profile.notifications')} />} />
        <SettingRow label={t('profile.reminders')} value={`${s.reminderTimes.morning} · ${s.reminderTimes.evening}`} onPress={() => router.push('/reminders')} />
        <SettingRow label={t('profile.language')} value={getLanguage() === 'tr' ? 'Türkçe' : 'English'} />
        <SettingRow label={t('profile.household')} value={t('common.soon')} onPress={() => router.push('/household')} />
        <SettingRow
          label={t('profile.reset')}
          last
          onPress={() =>
            Alert.alert(t('profile.reset'), t('profile.resetConfirm'), [
              { text: t('common.cancel'), style: 'cancel' },
              { text: t('profile.reset'), style: 'destructive', onPress: () => s.resetAll() },
            ])
          }
        />
      </Card>

      {__DEV__ && !purchasesEnabled ? (
        <Card style={{ marginTop: 10 }}>
          <SettingRow label={t('profile.devPremium')} last right={<Switch value={s.premium} onChange={s.setPremium} label={t('profile.devPremium')} />} />
        </Card>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.ink, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontFamily: fonts.display, fontSize: 20, color: colors.white },
  name: { fontFamily: fonts.bold, fontSize: 16, color: colors.text },
  meta: { fontFamily: fonts.regular, fontSize: 13, color: colors.textMuted },
  upgrade: { borderWidth: 1, borderColor: colors.borderStrong, paddingHorizontal: 12, paddingVertical: 8, borderRadius: radius.pill },
  upgradeText: { fontFamily: fonts.semibold, fontSize: 13, color: colors.ink },
  section: { fontFamily: fonts.bold, fontSize: 11, letterSpacing: 1.3, color: colors.textMuted, marginTop: 20, marginBottom: 8, marginLeft: 4 },
  setting: { minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16 },
  settingLabel: { flex: 1, fontFamily: fonts.medium, fontSize: 15, color: colors.text },
  settingValue: { fontFamily: fonts.regular, fontSize: 14, color: colors.textMuted },
});
