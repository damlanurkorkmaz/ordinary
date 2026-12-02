export type RoomKind = 'kitchen' | 'living' | 'bathroom' | 'bedroom' | 'hallway' | 'other';

export interface Room {
  id: string;
  kind: RoomKind;
  /** User-facing name. Seeded rooms store an i18n key in `nameKey` instead. */
  name?: string;
  nameKey?: string;
}

export type Frequency =
  | { type: 'once' }
  | { type: 'daily' }
  | { type: 'weekly'; weekdays: number[] } // 0 = Monday … 6 = Sunday
  | { type: 'monthly' };

export interface Task {
  id: string;
  roomId: string;
  title?: string;
  titleKey?: string;
  frequency: Frequency;
  minutes: number;
  createdAt: number;
  lastDoneAt?: number;
  remind?: boolean;
  /** Tasks from the "Kusursuz Düzen" mode live in their own list. */
  mode?: 'standard' | 'perfect';
  premium?: boolean;
}

export interface Completion {
  taskId: string;
  at: number;
  minutes: number;
  points: number;
  /** Scene completions are recorded with the scene id instead of a task id. */
  source: 'task' | 'scene';
  /** The task's previous lastDoneAt, so an accidental check can be undone. */
  prevDoneAt?: number;
}

/** A before/after photo pair. Photos are stored as file names inside the app's document folder. */
export interface BeforeAfter {
  id: string;
  taskId?: string;
  title: string;
  before: string;
  after?: string;
  startedAt: number;
  finishedAt?: number;
}

export type PetKind = 'cat' | 'dog' | 'rabbit' | 'hamster';

export interface Pet {
  kind: PetKind;
  name: string;
}

export type PetMood = 'content' | 'okay' | 'grumpy';
