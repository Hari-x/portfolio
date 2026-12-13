'use client';

import { playChime, playThud, playWoodClick } from '@/lib/soundEngine';

export interface ShatterParticle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vRot: number;
}

export interface LoadBearingState {
  clickCount: number;
  tooltipText: string | null;
  isShaking: boolean;
  isShattered: boolean;
  isModalOpen: boolean;
  hasGoldenBadge: boolean;
  particles: ShatterParticle[];
  originRect: { x: number; y: number } | null;
}

const TOOLTIP_MESSAGES = [
  'Hey, careful.',
  "Seriously, that's load-bearing.",
  "You're going to break the CSS.",
  'Final warning...',
];

const PARTICLE_COLORS = ['#2D5A3C', '#6B9B37', '#F5F0E6', '#1C1C1E'];

export const BEST_SCORE_KEY = 'voxel_stacker_best_v1';
export const GOLDEN_BADGE_KEY = 'voxel_pixel_perfectionist_v1';

let state: LoadBearingState = {
  clickCount: 0,
  tooltipText: null,
  isShaking: false,
  isShattered: false,
  isModalOpen: false,
  hasGoldenBadge: false,
  particles: [],
  originRect: null,
};

const listeners = new Set<(s: LoadBearingState) => void>();
let resetTimer: ReturnType<typeof setTimeout> | null = null;
let shakeTimer: ReturnType<typeof setTimeout> | null = null;
let modalOpenTimer: ReturnType<typeof setTimeout> | null = null;

function emit() {
  const snapshot = { ...state };
  listeners.forEach((fn) => fn(snapshot));
}

export function getLoadBearingState(): LoadBearingState {
  return state;
}

export function initLoadBearingStorage(): void {
  if (typeof window === 'undefined') return;
  try {
    const unlocked = window.localStorage.getItem(GOLDEN_BADGE_KEY) === '1';
    if (unlocked !== state.hasGoldenBadge) {
      state = { ...state, hasGoldenBadge: unlocked };
      emit();
    }
  } catch {
    // ignore storage errors
  }
}

export function unlockGoldenVoxelBadge(): void {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(GOLDEN_BADGE_KEY, '1');
    } catch {
      // ignore
    }
  }
  if (!state.hasGoldenBadge) {
    state = { ...state, hasGoldenBadge: true };
    emit();
  }
}

export function subscribeLoadBearing(
  fn: (s: LoadBearingState) => void
): () => void {
  listeners.add(fn);
  fn({ ...state });
  return () => {
    listeners.delete(fn);
  };
}

/**
 * Subtle wooden tap on clicks 1-4
 */
export function playWarningTap(): void {
  playWoodClick();
}

/**
 * Crisp shatter pop on Click 5
 */
export function playShatterSound(): void {
  playWoodClick();
}

/**
 * Standard Drop: Crisp wooden block tap
 */
export function playStandardDropSound(muted: boolean): void {
  if (muted) return;
  playWoodClick(true);
}

/**
 * Perfect Drop: Rising pentatonic wooden chime (C5, D5, E5, G5, A5, C6)
 */
export function playPerfectDropSound(streak: number, muted: boolean): void {
  if (muted) return;
  playChime(Math.max(0, streak - 1), true);
}

/**
 * Game Over: Soft low descending double-tap
 */
export function playGameOverSound(muted: boolean): void {
  if (muted) return;
  playThud(true);
}

export function triggerLoadBearingClick(rect: DOMRect): void {
  if (state.isModalOpen || state.isShattered) return;

  if (resetTimer) clearTimeout(resetTimer);
  if (shakeTimer) clearTimeout(shakeTimer);

  const nextCount = state.clickCount + 1;
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  if (nextCount < 5) {
    playWarningTap();
    state = {
      ...state,
      clickCount: nextCount,
      tooltipText: TOOLTIP_MESSAGES[nextCount - 1] ?? TOOLTIP_MESSAGES[0],
      isShaking: true,
      originRect: { x: centerX, y: centerY },
    };
    emit();

    shakeTimer = setTimeout(() => {
      state = { ...state, isShaking: false };
      emit();
    }, 200);

    // Reset consecutive click counter if user stops clicking for 5 seconds
    resetTimer = setTimeout(() => {
      state = {
        ...state,
        clickCount: 0,
        tooltipText: null,
        isShaking: false,
      };
      emit();
    }, 5000);
  } else {
    // Click 5: Shatter!
    playShatterSound();

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const particleCount = prefersReducedMotion ? 6 : 20;
    const particles: ShatterParticle[] = Array.from(
      { length: particleCount },
      (_, idx) => {
        const angle =
          (Math.PI * 2 * idx) / particleCount + (Math.random() - 0.5) * 0.4;
        const speed = 2.2 + Math.random() * 4.5;
        return {
          id: idx,
          x: centerX,
          y: centerY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.6,
          size: 4 + Math.floor(Math.random() * 4), // 4px-7px
          color: PARTICLE_COLORS[idx % PARTICLE_COLORS.length],
          rotation: Math.random() * 180,
          vRot: (Math.random() - 0.5) * 14,
        };
      }
    );

    state = {
      ...state,
      clickCount: 0,
      tooltipText: null,
      isShaking: false,
      isShattered: true,
      particles,
      originRect: { x: centerX, y: centerY },
    };
    emit();

    if (modalOpenTimer) clearTimeout(modalOpenTimer);
    modalOpenTimer = setTimeout(() => {
      state = {
        ...state,
        isModalOpen: true,
        particles: [],
      };
      emit();
    }, 350);
  }
}

export function closeVoxelStackerModal(): void {
  if (modalOpenTimer) clearTimeout(modalOpenTimer);
  state = {
    ...state,
    clickCount: 0,
    tooltipText: null,
    isShaking: false,
    isShattered: false,
    isModalOpen: false,
    particles: [],
  };
  emit();
}
