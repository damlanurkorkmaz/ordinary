import type { ColorValue } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { colors } from '@/theme';

export type IconName =
  | 'home'
  | 'list'
  | 'grid'
  | 'scene'
  | 'user'
  | 'back'
  | 'close'
  | 'plus'
  | 'clock'
  | 'check'
  | 'flame'
  | 'share'
  | 'chevron'
  | 'more'
  | 'chart'
  | 'camera'
  | 'image'
  | 'trash';

interface Props {
  name: IconName;
  size?: number;
  color?: ColorValue;
  strokeWidth?: number;
}

export function Icon({ name, size = 20, color = colors.ink, strokeWidth = 1.9 }: Props) {
  const p = { stroke: color, strokeWidth, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {name === 'home' && <Path {...p} d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />}
      {name === 'list' && <Path {...p} d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" />}
      {name === 'grid' && (
        <>
          <Rect {...p} x={4} y={4} width={7} height={7} rx={1.5} />
          <Rect {...p} x={13} y={4} width={7} height={7} rx={1.5} />
          <Rect {...p} x={4} y={13} width={7} height={7} rx={1.5} />
          <Rect {...p} x={13} y={13} width={7} height={7} rx={1.5} />
        </>
      )}
      {name === 'scene' && <Path {...p} d="M4 20V10l8-6 8 6v10M8 20v-6h8v6" />}
      {name === 'user' && (
        <>
          <Circle {...p} cx={12} cy={8} r={4} />
          <Path {...p} d="M4 21c1-4 4.5-6 8-6s7 2 8 6" />
        </>
      )}
      {name === 'back' && <Path {...p} d="M15 5l-7 7 7 7" />}
      {name === 'close' && <Path {...p} d="M6 6l12 12M18 6L6 18" />}
      {name === 'plus' && <Path {...p} d="M12 5v14M5 12h14" />}
      {name === 'clock' && (
        <>
          <Circle {...p} cx={12} cy={13} r={8} />
          <Path {...p} d="M12 9v4l2.5 2M10 2h4" />
        </>
      )}
      {name === 'check' && <Path {...p} d="M5 12l5 5 9-10" />}
      {name === 'flame' && <Path fill={color} d="M12 2c1.2 4.8 7.2 7.2 7.2 14.4a7.2 7.2 0 0 1-14.4 0c0-3.6 2.4-6 3.6-7.2 0 2.4 1.2 3.6 2.4 3.6 0-3.6-1.2-7.2 1.2-10.8z" />}
      {name === 'share' && <Path {...p} d="M12 3v12M7 8l5-5 5 5M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />}
      {name === 'chevron' && <Path {...p} d="M9 5l7 7-7 7" />}
      {name === 'more' && (
        <>
          <Circle cx={5} cy={12} r={1.8} fill={color} />
          <Circle cx={12} cy={12} r={1.8} fill={color} />
          <Circle cx={19} cy={12} r={1.8} fill={color} />
        </>
      )}
      {name === 'chart' && <Path {...p} d="M4 20V10M10 20V4M16 20v-7M22 20H2" />}
      {name === 'camera' && (
        <>
          <Path {...p} d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
          <Circle {...p} cx={12} cy={13} r={3.5} />
        </>
      )}
      {name === 'image' && (
        <>
          <Rect {...p} x={3} y={4} width={18} height={16} rx={2} />
          <Path {...p} d="M3 16l5-5 4 4 3-3 6 6" />
          <Circle {...p} cx={15.5} cy={9} r={1.5} />
        </>
      )}
      {name === 'trash' && <Path {...p} d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />}
    </Svg>
  );
}
