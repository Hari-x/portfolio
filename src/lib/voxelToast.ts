'use client';

import { profileData } from '@/data/profile';
import { playVoxelTap } from '@/lib/voxelSound';

export interface VoxelToastState {
  visible: boolean;
  message: string;
  key: number;
}

type Listener = (state: VoxelToastState) => void;

let state: VoxelToastState = {
  visible: false,
  message: '',
  key: 0,
};

let hideTimer: ReturnType<typeof setTimeout> | null = null;
const listeners = new Set<Listener>();

function emit() {
  const snapshot = { ...state };
  listeners.forEach((fn) => fn(snapshot));
}

export function subscribeVoxelToast(listener: Listener): () => void {
  listeners.add(listener);
  listener({ ...state });
  return () => {
    listeners.delete(listener);
  };
}

export function showVoxelToast(message: string, durationMs = 2800): void {
  if (hideTimer) clearTimeout(hideTimer);
  state = {
    visible: true,
    message,
    key: Date.now(),
  };
  emit();

  hideTimer = setTimeout(() => {
    state = {
      ...state,
      visible: false,
    };
    emit();
    hideTimer = null;
  }, durationMs);
}

/**
 * Dual-Action Smart Mailto Handler:
 * 1. Copies email address to clipboard immediately
 * 2. Pops the tactile voxel toast ("Email copied · Opening mail...") for 2.8s
 * 3. Triggers window.location.href = "mailto:..."
 */
export function triggerSmartMailto(
  e?: { preventDefault?: () => void },
  email: string = profileData.email
): void {
  if (e?.preventDefault) {
    e.preventDefault();
  }
  playVoxelTap();

  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    void navigator.clipboard.writeText(email).catch(() => {
      // Clipboard fallback ignored if blocked
    });
  }

  showVoxelToast('Email copied · Opening mail...', 2800);

  if (typeof window !== 'undefined') {
    window.location.href = `mailto:${email}`;
  }
}

/**
 * Silent Quick-Copy Handler:
 * Copies email address to clipboard without opening mail app,
 * showing "Email copied ✓" in the tactile voxel toast for 2.8s.
 */
export async function triggerCopyEmailOnly(
  e?: { preventDefault?: () => void; stopPropagation?: () => void },
  email: string = profileData.email
): Promise<void> {
  if (e?.preventDefault) e.preventDefault();
  if (e?.stopPropagation) e.stopPropagation();
  playVoxelTap();

  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  }

  showVoxelToast('Email copied ✓', 2800);
}
