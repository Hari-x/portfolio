'use client';

export const SOUND_STORAGE_KEY = 'voxel_sound_enabled_v1';

const PENTATONIC_FREQS = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5]; // C5, D5, E5, G5, A5, C6

let soundEnabled = false;
let initializedFromStorage = false;
let audioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let noiseBuffer: AudioBuffer | null = null;
let globalUnlockAttached = false;
const listeners = new Set<(enabled: boolean) => void>();

function loadStoredSoundPreference(): boolean {
  if (initializedFromStorage || typeof window === 'undefined') {
    return soundEnabled;
  }
  initializedFromStorage = true;
  try {
    const raw = window.localStorage.getItem(SOUND_STORAGE_KEY);
    if (raw === '1' || raw === 'true') {
      soundEnabled = true;
    } else if (raw === '0' || raw === 'false') {
      soundEnabled = false;
    }
  } catch {
    // ignore storage errors
  }
  return soundEnabled;
}

export function isSoundEnabled(): boolean {
  return loadStoredSoundPreference();
}

export function setSoundEnabled(enabled: boolean): void {
  initializedFromStorage = true;
  soundEnabled = enabled;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(SOUND_STORAGE_KEY, enabled ? '1' : '0');
    } catch {
      // ignore storage errors
    }
  }
  listeners.forEach((fn) => fn(soundEnabled));
}

export function subscribeSoundEnabled(fn: (enabled: boolean) => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

function getEngineNodes(): { ctx: AudioContext; master: GainNode } | null {
  if (typeof window === 'undefined') return null;

  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioContextClass) return null;

    if (!audioCtx) {
      audioCtx = new AudioContextClass();
      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(1.0, audioCtx.currentTime);
      masterGain.connect(audioCtx.destination);
    }

    if (!masterGain) {
      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(1.0, audioCtx.currentTime);
      masterGain.connect(audioCtx.destination);
    }

    if (audioCtx.state === 'suspended') {
      void audioCtx.resume().catch(() => {});
    }

    return { ctx: audioCtx, master: masterGain };
  } catch {
    return null;
  }
}

/**
 * Lazily creates/resumes the singleton AudioContext on user gesture.
 */
export function unlockAudio(): void {
  getEngineNodes();
}

/**
 * Attaches a one-time global pointerdown + keydown listener to unlock AudioContext
 * on the user's first interaction.
 */
export function initGlobalAudioUnlock(): () => void {
  if (typeof window === 'undefined' || globalUnlockAttached) {
    return () => {};
  }
  globalUnlockAttached = true;

  const handleFirstGesture = () => {
    unlockAudio();
    window.removeEventListener('pointerdown', handleFirstGesture, true);
    window.removeEventListener('keydown', handleFirstGesture, true);
    globalUnlockAttached = false;
  };

  window.addEventListener('pointerdown', handleFirstGesture, {
    capture: true,
    passive: true,
  });
  window.addEventListener('keydown', handleFirstGesture, {
    capture: true,
    passive: true,
  });

  return () => {
    window.removeEventListener('pointerdown', handleFirstGesture, true);
    window.removeEventListener('keydown', handleFirstGesture, true);
    globalUnlockAttached = false;
  };
}

function getWhiteNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
    return noiseBuffer;
  }
  const length = Math.max(1, Math.floor(ctx.sampleRate * 0.02));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / length);
  }
  noiseBuffer = buffer;
  return buffer;
}

/**
 * 1. Crisp wooden block tap (triangle 340Hz -> 120Hz, 55ms, gain 0.18).
 */
export function playWoodClick(force = false): void {
  if (!isSoundEnabled() && !force) return;
  const nodes = getEngineNodes();
  if (!nodes) return;

  try {
    const { ctx, master } = nodes;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(120, now + 0.055);

    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);

    osc.connect(gain);
    gain.connect(master);

    osc.start(now);
    osc.stop(now + 0.058);
  } catch {
    // Ignore audio context errors
  }
}

/**
 * 2. Snappy mechanical keycap press (triangle 220Hz -> 90Hz + 15ms bandpass noise, gain 0.2).
 */
export function playKeycap(force = false): void {
  if (!isSoundEnabled() && !force) return;
  const nodes = getEngineNodes();
  if (!nodes) return;

  try {
    const { ctx, master } = nodes;
    const now = ctx.currentTime;

    // Body thock
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(90, now + 0.045);

    oscGain.gain.setValueAtTime(0.2, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

    osc.connect(oscGain);
    oscGain.connect(master);
    osc.start(now);
    osc.stop(now + 0.048);

    // 15ms bandpass-filtered white noise transient
    const noise = ctx.createBufferSource();
    noise.buffer = getWhiteNoiseBuffer(ctx);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1600, now);
    filter.Q.setValueAtTime(1.6, now);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.11, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.015);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(master);

    noise.start(now);
    noise.stop(now + 0.016);
  } catch {
    // Ignore audio context errors
  }
}

/**
 * 3. Pleasant pentatonic wooden chime (C5, D5, E5, G5, A5, C6; sine + soft octave harmonic, 180ms, gain 0.15).
 */
export function playChime(step = 0, force = false): void {
  if (!isSoundEnabled() && !force) return;
  const nodes = getEngineNodes();
  if (!nodes) return;

  try {
    const { ctx, master } = nodes;
    const now = ctx.currentTime;
    const safeIdx = Math.max(0, Math.min(step, PENTATONIC_FREQS.length - 1));
    const freq = PENTATONIC_FREQS[safeIdx];

    // Fundamental sine tone
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);
    gain1.gain.setValueAtTime(0.15, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc1.connect(gain1);
    gain1.connect(master);
    osc1.start(now);
    osc1.stop(now + 0.185);

    // Soft octave harmonic
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);
    gain2.gain.setValueAtTime(0.045, now);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    osc2.connect(gain2);
    gain2.connect(master);
    osc2.start(now);
    osc2.stop(now + 0.135);
  } catch {
    // Ignore audio context errors
  }
}

/**
 * 4. Soft low double-tap (180Hz -> 85Hz, 120ms, gain 0.16) for errors / Game Over.
 */
export function playThud(force = false): void {
  if (!isSoundEnabled() && !force) return;
  const nodes = getEngineNodes();
  if (!nodes) return;

  try {
    const { ctx, master } = nodes;
    const now = ctx.currentTime;

    [0, 0.065].forEach((offset, idx) => {
      const t = now + offset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(idx === 0 ? 180 : 145, t);
      osc.frequency.exponentialRampToValueAtTime(85, t + 0.055);

      gain.gain.setValueAtTime(0.16, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.055);

      osc.connect(gain);
      gain.connect(master);

      osc.start(t);
      osc.stop(t + 0.06);
    });
  } catch {
    // Ignore audio context errors
  }
}

