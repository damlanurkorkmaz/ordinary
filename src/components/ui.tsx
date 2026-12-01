import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { SvgXml } from 'react-native-svg';

import { t } from '@/i18n';
import { colors, fonts, HIT, radius, space, type } from '@/theme';
import { Icon, type IconName } from './Icon';

export function tap() {
  if (Platform.OS !== 'web') Haptics.selectionAsync().catch(() => {});
}

export function Screen({
  children,
  scroll = true,
  edges = ['top'],
  footer,
  contentStyle,
}: {
  children: ReactNode;
  scroll?: boolean;
  edges?: Edge[];
  footer?: ReactNode;
  contentStyle?: StyleProp<ViewStyle>;
}) {
  return (
    <SafeAreaView style={styles.screen} edges={edges}>
      {scroll ? (
        <ScrollView contentContainerStyle={[styles.content, contentStyle]} showsVerticalScrollIndicator={false}>
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.content, { flex: 1 }, contentStyle]}>{children}</View>
      )}
      {footer ? <View style={styles.footer}>{footer}</View> : null}
    </SafeAreaView>
  );
}

export function Eyebrow({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) {
  return <Text style={[type.eyebrow, style]}>{children}</Text>;
}

export function Title({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) {
  return (
    <Text accessibilityRole="header" style={[type.title, style]}>
      {children}
    </Text>
  );
}

export function H2({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) {
  return (
    <Text accessibilityRole="header" style={[type.h2, style]}>
      {children}
    </Text>
  );
}

export function Body({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) {
  return <Text style={[type.body, style]}>{children}</Text>;
}

export function Card({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  icon,
  style,
  disabled,
}: {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'inverse';
  icon?: IconName;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
}) {
  const v = buttonVariants[variant];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={() => {
        tap();
        onPress();
      }}
      style={({ pressed }) => [styles.button, v.box, pressed && { opacity: 0.85 }, disabled && { opacity: 0.4 }, style]}>
      {icon ? <Icon name={icon} size={18} color={v.text.color} strokeWidth={2.2} /> : null}
      <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8} style={[styles.buttonText, v.text, { flexShrink: 1 }]}>
        {label}
      </Text>
    </Pressable>
  );
}

const buttonVariants = {
  primary: { box: { backgroundColor: colors.ink }, text: { color: colors.white } },
  secondary: { box: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.borderStrong }, text: { color: colors.ink } },
  inverse: { box: { backgroundColor: colors.white }, text: { color: colors.ink } },
} as const;

export function IconButton({ icon, label, onPress }: { icon: IconName; label: string; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} hitSlop={4} style={({ pressed }) => [styles.iconButton, pressed && { opacity: 0.7 }]}>
      <Icon name={icon} size={18} strokeWidth={2} />
    </Pressable>
  );
}

export function BackButton({ icon = 'back' }: { icon?: 'back' | 'close' }) {
  return (
    <IconButton
      icon={icon}
      label={icon === 'back' ? t('common.back') : t('common.close')}
      onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
    />
  );
}

export function Pill({
  label,
  selected,
  onPress,
  style,
}: {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected: !!selected }}
      onPress={() => {
        tap();
        onPress?.();
      }}
      style={[styles.pill, selected ? styles.pillOn : styles.pillOff, style]}>
      <Text style={[styles.pillText, { color: selected ? colors.white : colors.ink }]}>{label}</Text>
    </Pressable>
  );
}

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={label} style={styles.segment}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <Pressable
            key={o.value}
            accessibilityRole="radio"
            accessibilityState={{ selected: on }}
            onPress={() => {
              tap();
              onChange(o.value);
            }}
            style={[styles.segmentItem, on && styles.segmentOn]}>
            <Text style={[styles.segmentText, { color: on ? colors.ink : colors.textSoft, fontFamily: on ? fonts.bold : fonts.semibold }]}>{o.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function ProgressBar({ value, color = colors.sage, height = 3, style }: { value: number; color?: string; height?: number; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ height, borderRadius: height, backgroundColor: colors.track, overflow: 'hidden' }, style]}>
      <View style={{ width: `${Math.max(0, Math.min(100, value))}%`, height, backgroundColor: color, borderRadius: height }} />
    </View>
  );
}

export function CheckCircle({ done }: { done: boolean }) {
  return (
    <View style={[styles.check, done ? { backgroundColor: colors.sage } : { borderWidth: 1.5, borderColor: colors.control }]}>
      {done ? <Icon name="check" size={12} color={colors.white} strokeWidth={3.5} /> : null}
    </View>
  );
}

export function Switch({ value, onChange, label }: { value: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: value }}
      onPress={() => {
        tap();
        onChange(!value);
      }}
      style={{ width: 60, height: HIT, alignItems: 'center', justifyContent: 'center' }}>
      <View style={[styles.track, { backgroundColor: value ? colors.sage : '#D6CFC3' }]}>
        <View style={[styles.knob, { left: value ? 23 : 3 }]} />
      </View>
    </Pressable>
  );
}

export function Illustration({
  xml,
  width,
  height,
  aspectRatio,
  style,
}: {
  xml: string;
  width?: number;
  height?: number;
  /** When set, the art fills the available width at this ratio (width / height). */
  aspectRatio?: number;
  style?: StyleProp<ViewStyle>;
}) {
  if (aspectRatio) {
    return (
      <View style={[{ width: '100%', aspectRatio }, style]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        <SvgXml xml={xml} width="100%" height="100%" />
      </View>
    );
  }
  return (
    <View style={style} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <SvgXml xml={xml} width={width} height={height} />
    </View>
  );
}

export function Row({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[{ flexDirection: 'row', alignItems: 'center' }, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { paddingHorizontal: space.xl, paddingTop: space.sm, paddingBottom: 40, gap: 0 },
  footer: { paddingHorizontal: space.xl, paddingTop: space.sm, paddingBottom: space.lg, backgroundColor: colors.bg },
  card: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: radius.xl },
  button: { height: 54, borderRadius: radius.lg, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 16 },
  buttonText: { fontFamily: fonts.semibold, fontSize: 16 },
  iconButton: { width: HIT, height: HIT, borderRadius: radius.md, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  pill: { height: 40, paddingHorizontal: 16, borderRadius: radius.pill, justifyContent: 'center', borderWidth: 1 },
  pillOn: { backgroundColor: colors.ink, borderColor: colors.ink },
  pillOff: { backgroundColor: colors.card, borderColor: '#D6CFC3' },
  pillText: { fontFamily: fonts.semibold, fontSize: 14 },
  segment: { flexDirection: 'row', backgroundColor: colors.segment, borderRadius: radius.md, padding: 3, gap: 3 },
  segmentItem: { flex: 1, height: 38, borderRadius: radius.sm, alignItems: 'center', justifyContent: 'center' },
  segmentOn: { backgroundColor: colors.card, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 2, shadowOffset: { width: 0, height: 1 } },
  segmentText: { fontSize: 13 },
  check: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  track: { width: 48, height: 28, borderRadius: 14 },
  knob: { position: 'absolute', top: 3, width: 22, height: 22, borderRadius: 11, backgroundColor: colors.white, shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 1, shadowOffset: { width: 0, height: 1 } },
});
