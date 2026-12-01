export const colors = {
  bg: '#F4F1EC',
  card: '#FFFFFF',
  border: '#E2DCD2',
  borderStrong: '#CFC7BA',
  divider: '#ECE7DF',
  ink: '#2B2A28',
  text: '#2B2A28',
  textSoft: '#55514A',
  textMuted: '#6B675F',
  textFaint: '#8A857C',
  control: '#B9B2A6',
  segment: '#EAE5DD',
  sage: '#5F7A5B',
  sageDark: '#3F5A3C',
  sageLight: '#E7EDE4',
  sageTint: '#C9D3C5',
  terracotta: '#B4613F',
  terracottaText: '#A65839',
  mustard: '#D4A64A',
  mustardBg: '#F3E6CC',
  mustardText: '#6B4A12',
  track: '#ECE7DF',
  inverseMuted: '#C9C2B6',
  white: '#FFFFFF',
} as const;

export const fonts = {
  display: 'Fraunces_600SemiBold',
  displayMedium: 'Fraunces_500Medium',
  regular: 'DMSans_400Regular',
  medium: 'DMSans_500Medium',
  semibold: 'DMSans_600SemiBold',
  bold: 'DMSans_700Bold',
} as const;

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 28 } as const;

export const radius = { sm: 10, md: 12, lg: 14, xl: 16, xxl: 20, pill: 999 } as const;

export const type = {
  eyebrow: { fontFamily: fonts.bold, fontSize: 11, letterSpacing: 1.3, color: colors.textMuted },
  title: { fontFamily: fonts.display, fontSize: 30, lineHeight: 36, color: colors.text },
  h2: { fontFamily: fonts.display, fontSize: 19, lineHeight: 24, color: colors.text },
  body: { fontFamily: fonts.regular, fontSize: 15, lineHeight: 22, color: colors.textSoft },
  label: { fontFamily: fonts.semibold, fontSize: 15, color: colors.text },
  meta: { fontFamily: fonts.medium, fontSize: 12, color: colors.textMuted },
  small: { fontFamily: fonts.semibold, fontSize: 13, color: colors.textSoft },
} as const;

/** Minimum touch target (Apple HIG). */
export const HIT = 44;
