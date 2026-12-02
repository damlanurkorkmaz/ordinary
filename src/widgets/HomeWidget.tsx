import { HStack, ProgressView, Spacer, Text, VStack } from '@expo/ui/swift-ui';
import { containerBackground, font, foregroundStyle, padding, tint, widgetURL } from '@expo/ui/swift-ui/modifiers';
import { createWidget, type WidgetEnvironment } from 'expo-widgets';

import type { HomeWidgetProps } from './props';

/**
 * Home screen widget: house score, how many jobs are left today and the room that
 * needs the most attention. Strings arrive already translated from the app.
 * Rules of the 'widget' directive: Expo UI components only, no hooks, no outside values.
 */
const HomeWidget = (props: HomeWidgetProps, environment: WidgetEnvironment) => {
  'widget';
  const ink = '#2B2A28';
  const muted = '#6B675F';
  const sage = props.score < 50 ? '#B4613F' : '#5F7A5B';
  const bg = '#F4F1EC';

  if (environment.widgetFamily === 'accessoryRectangular') {
    return (
      <VStack alignment="leading" spacing={2} modifiers={[containerBackground('clear', 'widget'), widgetURL('derli://')]}>
        <Text modifiers={[font({ size: 13, weight: 'semibold' })]}>{props.headline}</Text>
        <Text modifiers={[font({ size: 12 })]}>{props.leftLabel}</Text>
        <ProgressView value={props.score / 100} />
      </VStack>
    );
  }

  const scoreBlock = (
    <VStack alignment="leading" spacing={4}>
      <Text modifiers={[font({ size: 11, weight: 'bold' }), foregroundStyle(muted)]}>{props.eyebrow}</Text>
      <Text modifiers={[font({ size: 40, weight: 'semibold', design: 'serif' }), foregroundStyle(ink)]}>{props.score}</Text>
      <Text modifiers={[font({ size: 12, weight: 'medium' }), foregroundStyle(muted)]}>{props.scoreLabel}</Text>
      <Spacer />
      <ProgressView value={props.score / 100} modifiers={[tint(sage)]} />
      <Text modifiers={[font({ size: 12, weight: 'semibold' }), foregroundStyle(ink)]}>{props.leftLabel}</Text>
    </VStack>
  );

  if (environment.widgetFamily === 'systemMedium') {
    return (
      <HStack spacing={16} modifiers={[containerBackground(bg, 'widget'), widgetURL('derli://'), padding({ all: 4 })]}>
        {scoreBlock}
        <VStack alignment="leading" spacing={6}>
          <Text modifiers={[font({ size: 11, weight: 'bold' }), foregroundStyle(muted)]}>{props.focusEyebrow}</Text>
          <Text modifiers={[font({ size: 20, weight: 'semibold', design: 'serif' }), foregroundStyle(ink)]}>{props.focusRoom}</Text>
          <Text modifiers={[font({ size: 13 }), foregroundStyle(muted)]}>{props.focusTask}</Text>
          <Spacer />
          <Text modifiers={[font({ size: 12, weight: 'medium' }), foregroundStyle(muted)]}>{props.streakLabel}</Text>
        </VStack>
        <Spacer />
      </HStack>
    );
  }

  return <VStack modifiers={[containerBackground(bg, 'widget'), widgetURL('derli://')]}>{scoreBlock}</VStack>;
};

export default createWidget<HomeWidgetProps>('HomeWidget', HomeWidget, {
  eyebrow: 'DERLİ',
  score: 100,
  scoreLabel: '',
  leftLabel: '',
  headline: 'Derli',
  focusEyebrow: '',
  focusRoom: '',
  focusTask: '',
  streakLabel: '',
});
