import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Body, Pill, Row, Screen } from '@/components/ui';
import { t } from '@/i18n';
import { useAppStore } from '@/store/useAppStore';
import { colors, fonts } from '@/theme';

const MORNING = ['07:00', '08:00', '09:00', '10:00'];
const EVENING = ['19:00', '20:00', '21:00', '22:00'];

export default function Reminders() {
  const { reminderTimes, setReminderTimes } = useAppStore();

  return (
    <Screen edges={['top', 'bottom']}>
      <Row style={{ justifyContent: 'space-between' }}>
        <View style={{ minWidth: 60 }} />
        <Text accessibilityRole="header" style={styles.header}>
          {t('reminders.title')}
        </Text>
        <Pressable accessibilityRole="button" onPress={() => router.back()} style={{ paddingVertical: 12, minWidth: 60, alignItems: 'flex-end' }}>
          <Text style={styles.done}>{t('common.done')}</Text>
        </Pressable>
      </Row>

      {(
        [
          ['morning', MORNING],
          ['evening', EVENING],
        ] as const
      ).map(([slot, options]) => (
        <View key={slot}>
          <Text style={styles.label}>{t(`reminders.${slot}`)}</Text>
          <View accessibilityRole="radiogroup" accessibilityLabel={t(`reminders.${slot}`)} style={styles.row}>
            {options.map((time) => (
              <Pill key={time} label={time} selected={reminderTimes[slot] === time} onPress={() => setReminderTimes({ ...reminderTimes, [slot]: time })} />
            ))}
          </View>
        </View>
      ))}

      <Body style={{ marginTop: 20, fontSize: 13 }}>{t('reminders.hint')}</Body>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { fontFamily: fonts.display, fontSize: 18, color: colors.text },
  done: { fontFamily: fonts.semibold, fontSize: 15, color: colors.ink },
  label: { fontFamily: fonts.semibold, fontSize: 13, color: colors.textSoft, marginTop: 20, marginBottom: 8 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});
