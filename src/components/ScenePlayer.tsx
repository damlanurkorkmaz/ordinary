import { useEffect, useState } from 'react';
import { Animated, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { SvgXml } from 'react-native-svg';

import { SCENE_HEIGHT, SCENE_WIDTH, type Scene } from '@/domain/scenes';
import { t } from '@/i18n';
import { tap } from './ui';

function Layer({ xml, visible, width, height }: { xml: string; visible: boolean; width: number; height: number }) {
  const [opacity] = useState(() => new Animated.Value(visible ? 1 : 0));
  useEffect(() => {
    Animated.timing(opacity, { toValue: visible ? 1 : 0, duration: 450, useNativeDriver: true }).start();
  }, [visible, opacity]);
  if (!xml.includes('<path') && !xml.includes('<rect') && !xml.includes('<ellipse') && !xml.includes('<circle')) return null;
  return (
    <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { opacity }]}>
      <SvgXml xml={xml} width={width} height={height} />
    </Animated.View>
  );
}

/**
 * Renders a scene full-bleed. Each item has a messy and a tidy layer; tapping the
 * messy item cross-fades it into place. Hit boxes are scaled from the 390 × 470 art canvas.
 */
export function ScenePlayer({ scene, done, onTidy }: { scene: Scene; done: Record<string, boolean>; onTidy: (key: string) => void }) {
  const { width } = useWindowDimensions();
  const scale = width / SCENE_WIDTH;
  const height = SCENE_HEIGHT * scale;
  const byKey = Object.fromEntries(scene.items.map((i) => [i.key, i]));

  return (
    <View style={{ width, height }}>
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <SvgXml xml={scene.background} width={width} height={height} />
      </View>
      {scene.items.map((item) => (
        <View key={item.key} pointerEvents="none" style={StyleSheet.absoluteFill}>
          <Layer xml={item.tidy} visible={!!done[item.key]} width={width} height={height} />
          <Layer xml={item.messy} visible={!done[item.key]} width={width} height={height} />
        </View>
      ))}
      {scene.hitOrder.map((key) => {
        const item = byKey[key];
        if (!item || done[key]) return null;
        const [x, y, w, h] = item.hit;
        return (
          <Pressable
            key={key}
            accessibilityRole="button"
            accessibilityLabel={t(item.labelKey)}
            onPress={() => {
              tap();
              onTidy(key);
            }}
            style={{ position: 'absolute', left: x * scale, top: y * scale, width: Math.max(44, w * scale), height: Math.max(44, h * scale), alignItems: 'center', justifyContent: 'center' }}>
            <View style={styles.hint} />
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  hint: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FFFFFF',
    borderWidth: 5,
    borderColor: 'rgba(255,255,255,0.35)',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
  },
});
