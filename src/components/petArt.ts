import type { PetKind } from '@/domain/types';
import { common } from '@/illustrations/generated';

export const petArt: Record<PetKind, string> = {
  cat: common.cat,
  dog: common.dog,
  rabbit: common.rabbit,
  hamster: common.hamster,
};
