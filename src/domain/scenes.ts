import { bedroom, kitchen, livingroom } from '@/illustrations/generated';

/** Scene art is drawn on a 390 × 470 canvas; hit boxes use the same coordinates. */
export const SCENE_WIDTH = 390;
export const SCENE_HEIGHT = 470;

export interface SceneItem {
  key: string;
  labelKey: string;
  /** x, y, width, height on the scene canvas */
  hit: [number, number, number, number];
  tidy: string;
  messy: string;
}

export interface Scene {
  id: 'morning-bedroom' | 'evening-kitchen' | 'guests-living';
  eyebrowKey: string;
  titleKey: string;
  doneTitleKey: string;
  doneBodyKey: string;
  minutes: number;
  points: number;
  premium: boolean;
  background: string;
  /** Drawn back to front. */
  items: SceneItem[];
  /** Order in which the checklist is shown and hit boxes are stacked (last = on top). */
  hitOrder: string[];
}

export const scenes: Scene[] = [
  {
    id: 'morning-bedroom',
    eyebrowKey: 'scenes.morning.eyebrow',
    titleKey: 'rooms.bedroom',
    doneTitleKey: 'scenes.morning.doneTitle',
    doneBodyKey: 'scenes.morning.doneBody',
    minutes: 10,
    points: 60,
    premium: false,
    background: bedroom.bg,
    items: [
      { key: 'duvet', labelKey: 'scenes.morning.duvet', hit: [130, 320, 220, 128], tidy: bedroom.duvetTidy, messy: bedroom.duvetMessy },
      { key: 'pillow', labelKey: 'scenes.morning.pillow', hit: [12, 402, 92, 56], tidy: bedroom.pillowTidy, messy: bedroom.pillowMessy },
      { key: 'books', labelKey: 'scenes.morning.books', hit: [88, 434, 80, 36], tidy: bedroom.booksTidy, messy: bedroom.booksMessy },
      { key: 'mug', labelKey: 'scenes.morning.mug', hit: [246, 400, 48, 44], tidy: bedroom.mugTidy, messy: bedroom.mugMessy },
      { key: 'clothes', labelKey: 'scenes.morning.clothes', hit: [8, 344, 138, 56], tidy: bedroom.clothesTidy, messy: bedroom.clothesMessy },
      { key: 'shoes', labelKey: 'scenes.morning.shoes', hit: [282, 424, 106, 46], tidy: bedroom.shoesTidy, messy: bedroom.shoesMessy },
      { key: 'curtain', labelKey: 'scenes.morning.curtain', hit: [30, 40, 140, 175], tidy: bedroom.curtainOpen, messy: bedroom.curtainClosed },
    ],
    hitOrder: ['curtain', 'duvet', 'pillow', 'clothes', 'books', 'mug', 'shoes'],
  },
  {
    id: 'evening-kitchen',
    eyebrowKey: 'scenes.evening.eyebrow',
    titleKey: 'rooms.kitchen',
    doneTitleKey: 'scenes.evening.doneTitle',
    doneBodyKey: 'scenes.evening.doneBody',
    minutes: 15,
    points: 50,
    premium: true,
    background: kitchen.bg,
    items: [
      { key: 'dishes', labelKey: 'scenes.evening.dishes', hit: [140, 160, 140, 48], tidy: kitchen.dishesTidy, messy: kitchen.dishesMessy },
      { key: 'counter', labelKey: 'scenes.evening.counter', hit: [56, 172, 84, 36], tidy: kitchen.counterTidy, messy: kitchen.counterMessy },
      { key: 'stove', labelKey: 'scenes.evening.stove', hit: [286, 162, 96, 42], tidy: kitchen.stoveTidy, messy: kitchen.stoveMessy },
      { key: 'table', labelKey: 'scenes.evening.table', hit: [40, 322, 180, 50], tidy: kitchen.tableTidy, messy: kitchen.tableMessy },
      { key: 'trash', labelKey: 'scenes.evening.trash', hit: [296, 324, 80, 124], tidy: kitchen.trashTidy, messy: kitchen.trashMessy },
      { key: 'towel', labelKey: 'scenes.evening.towel', hit: [222, 434, 80, 36], tidy: kitchen.towelTidy, messy: kitchen.towelMessy },
    ],
    hitOrder: ['dishes', 'counter', 'stove', 'table', 'trash', 'towel'],
  },
  {
    id: 'guests-living',
    eyebrowKey: 'scenes.guests.eyebrow',
    titleKey: 'rooms.living',
    doneTitleKey: 'scenes.guests.doneTitle',
    doneBodyKey: 'scenes.guests.doneBody',
    minutes: 20,
    points: 50,
    premium: true,
    background: livingroom.bg,
    items: [
      { key: 'cushions', labelKey: 'scenes.guests.cushions', hit: [36, 348, 100, 50], tidy: livingroom.cushionsTidy, messy: livingroom.cushionsMessy },
      { key: 'blanket', labelKey: 'scenes.guests.blanket', hit: [164, 244, 88, 52], tidy: livingroom.blanketTidy, messy: livingroom.blanketMessy },
      { key: 'table', labelKey: 'scenes.guests.table', hit: [138, 334, 140, 40], tidy: livingroom.tableTidy, messy: livingroom.tableMessy },
      { key: 'shoes', labelKey: 'scenes.guests.shoes', hit: [12, 400, 110, 48], tidy: livingroom.shoesTidy, messy: livingroom.shoesMessy },
      { key: 'rack', labelKey: 'scenes.guests.rack', hit: [296, 232, 92, 104], tidy: livingroom.rackTidy, messy: livingroom.rackMessy },
      { key: 'toys', labelKey: 'scenes.guests.toys', hit: [196, 402, 116, 52], tidy: livingroom.toysTidy, messy: livingroom.toysMessy },
    ],
    hitOrder: ['cushions', 'blanket', 'table', 'shoes', 'rack', 'toys'],
  },
];

export function getScene(id: string): Scene | undefined {
  return scenes.find((s) => s.id === id);
}
