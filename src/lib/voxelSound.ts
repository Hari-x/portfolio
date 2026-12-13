'use client';

import {
  isSoundEnabled,
  playChime,
  playKeycap,
  playThud,
  playWoodClick,
  setSoundEnabled,
  subscribeSoundEnabled,
  unlockAudio,
} from '@/lib/soundEngine';

export function isVoxelSoundEnabled(): boolean {
  return isSoundEnabled();
}

export function setVoxelSoundEnabled(enabled: boolean): void {
  setSoundEnabled(enabled);
  if (enabled) {
    unlockAudio();
  }
}

export function subscribeVoxelSound(fn: (enabled: boolean) => void): () => void {
  return subscribeSoundEnabled(fn);
}

export function playVoxelTap(force = false): void {
  playWoodClick(force);
}

export { playWoodClick, playKeycap, playChime, playThud, unlockAudio };
