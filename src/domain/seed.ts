import type { Frequency, Room, Task } from './types';

export const seedRooms: Room[] = [
  { id: 'kitchen', kind: 'kitchen', nameKey: 'rooms.kitchen' },
  { id: 'living', kind: 'living', nameKey: 'rooms.living' },
  { id: 'bathroom', kind: 'bathroom', nameKey: 'rooms.bathroom' },
  { id: 'bedroom', kind: 'bedroom', nameKey: 'rooms.bedroom' },
];

const daily: Frequency = { type: 'daily' };
const weekly = (...weekdays: number[]): Frequency => ({ type: 'weekly', weekdays });
const once: Frequency = { type: 'once' };

type SeedRow = [key: string, roomId: string, frequency: Frequency, minutes: number, extra?: Partial<Task>];

const rows: SeedRow[] = [
  ['unloadDishwasher', 'kitchen', daily, 5],
  ['wipeCounter', 'kitchen', daily, 3],
  ['takeOutTrash', 'kitchen', daily, 2],
  ['organizeFridge', 'kitchen', weekly(3), 15],
  ['cleanStove', 'kitchen', weekly(5), 20],
  ['fluffCushions', 'living', daily, 2],
  ['vacuumLiving', 'living', weekly(5), 20],
  ['dustShelves', 'living', weekly(2), 10],
  ['wipeSink', 'bathroom', weekly(0, 3), 10],
  ['sweepBathroom', 'bathroom', weekly(1, 4), 4],
  ['cleanToilet', 'bathroom', weekly(5), 10],
  ['changeTowels', 'bathroom', weekly(6), 3],
  ['makeBed', 'bedroom', daily, 2],
  ['foldLaundry', 'bedroom', weekly(2), 12],
  ['changeSheets', 'bedroom', weekly(6), 15],
  // "Kusursuz Düzen" (perfect order) tasks
  ['spicesAlphabetical', 'kitchen', once, 15, { mode: 'perfect' }],
  ['booksByColor', 'living', once, 25, { mode: 'perfect' }],
  ['labelCables', 'living', once, 10, { mode: 'perfect' }],
  ['rainbowWardrobe', 'bedroom', once, 20, { mode: 'perfect' }],
  ['fridgeZones', 'kitchen', once, 15, { mode: 'perfect', premium: true }],
];

export function seedTasks(now: number): Task[] {
  return rows.map(([key, roomId, frequency, minutes, extra]) => ({
    id: `seed-${key}`,
    roomId,
    titleKey: `tasks.${key}`,
    frequency,
    minutes,
    createdAt: now,
    mode: 'standard',
    ...extra,
  }));
}
