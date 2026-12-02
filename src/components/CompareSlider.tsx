import { useState } from 'react';
import { Image, PanResponder, StyleSheet, Text, View, type LayoutChangeEvent } from 'react-native';

import { t } from '@/i18n';
import { colors, fonts } from '@/theme';

/** Gesture state lives in this closure, outside React, so the pan handlers are created once. */
function createController(onChange: (pos: number) => void) {
  let width = 0;
  let pos = 0.5;
  let start = 0.5;
  const set = (v: number) => {
    pos = Math.min(0.98, Math.max(0.02, v));
    onChange(pos);
  };
  const pan = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: (e) => {
      if (width > 0) set(e.nativeEvent.locationX / width);
      start = pos;
    },
    onPanResponderMove: (_, g) => {
      if (width > 0) set(start + g.dx / width);
    },
    onPanResponderTerminationRequest: () => false,
  });
  return {
    pan,
    setWidth: (w: number) => {
      width = w;
    },
    nudge: (delta: number) => set(pos + delta),
  };
}

/**
 * Before/after comparison: the after photo fills the frame, the before photo is
 * revealed up to a draggable divider. Also adjustable with VoiceOver (increment/decrement).
 */
export function CompareSlider({ before, after }: { before: string; after: string }) {
  const [width, setWidth] = useState(0);
  const [pos, setPos] = useState(0.5);
  const [ctl] = useState(() => createController(setPos));

  const onLayout = (e: LayoutChangeEvent) => {
    ctl.setWidth(e.nativeEvent.layout.width);
    setWidth(e.nativeEvent.layout.width);
  };

  const height = width * (4 / 3);
  return (
    <View
      onLayout={onLayout}
      style={[styles.frame, { height: height || undefined, aspectRatio: width ? undefined : 3 / 4 }]}
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={t('beforeAfter.drag')}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(pos * 100) }}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={(e) => ctl.nudge(e.nativeEvent.actionName === 'increment' ? 0.1 : -0.1)}
      {...ctl.pan.panHandlers}>
      {width > 0 ? (
        <>
          <Image source={{ uri: after }} style={{ width, height, position: 'absolute' }} resizeMode="cover" />
          <View style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: width * pos, overflow: 'hidden' }}>
            <Image source={{ uri: before }} style={{ width, height }} resizeMode="cover" />
          </View>
          <View pointerEvents="none" style={[styles.divider, { left: width * pos - 1.5 }]} />
          <View pointerEvents="none" style={[styles.handle, { left: width * pos - 18, top: height / 2 - 18 }]}>
            <Text style={styles.handleText}>‹ ›</Text>
          </View>
          <Text style={[styles.tag, { left: 10, backgroundColor: colors.white, color: colors.ink }]}>{t('beforeAfter.before')}</Text>
          <Text style={[styles.tag, { right: 10, backgroundColor: colors.ink, color: colors.white }]}>{t('beforeAfter.after')}</Text>
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { width: '100%', borderRadius: 16, overflow: 'hidden', backgroundColor: colors.segment },
  divider: { position: 'absolute', top: 0, bottom: 0, width: 3, backgroundColor: colors.white },
  handle: { position: 'absolute', width: 36, height: 36, borderRadius: 18, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 4, shadowOffset: { width: 0, height: 1 } },
  handleText: { fontFamily: fonts.bold, fontSize: 14, color: colors.ink },
  tag: { position: 'absolute', top: 10, fontFamily: fonts.bold, fontSize: 11, letterSpacing: 0.9, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, overflow: 'hidden' },
});
