'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from 'react';
import {
  initGlobalAudioUnlock,
  isSoundEnabled,
  playChime as enginePlayChime,
  playKeycap as enginePlayKeycap,
  playThud as enginePlayThud,
  playWoodClick as enginePlayWoodClick,
  setSoundEnabled,
  subscribeSoundEnabled,
  unlockAudio,
} from '@/lib/soundEngine';

export interface SoundContextValue {
  soundEnabled: boolean;
  setSound: (enabled: boolean) => void;
  toggleSound: () => void;
  playWoodClick: () => void;
  playKeycap: () => void;
  playChime: (step?: number) => void;
  playThud: () => void;
}

const SoundContext = createContext<SoundContextValue>({
  soundEnabled: false,
  setSound: () => {},
  toggleSound: () => {},
  playWoodClick: () => {},
  playKeycap: () => {},
  playChime: () => {},
  playThud: () => {},
});

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const soundEnabled = useSyncExternalStore(
    subscribeSoundEnabled,
    isSoundEnabled,
    () => false
  );

  useEffect(() => {
    return initGlobalAudioUnlock();
  }, []);

  const setSound = useCallback((enabled: boolean) => {
    setSoundEnabled(enabled);
    if (enabled) {
      unlockAudio();
      enginePlayChime(0, true);
    }
  }, []);

  const toggleSound = useCallback(() => {
    const next = !isSoundEnabled();
    setSoundEnabled(next);
    if (next) {
      unlockAudio();
      enginePlayChime(0, true);
    }
  }, []);

  const value = useMemo<SoundContextValue>(
    () => ({
      soundEnabled,
      setSound,
      toggleSound,
      playWoodClick: () => enginePlayWoodClick(),
      playKeycap: () => enginePlayKeycap(),
      playChime: (step = 0) => enginePlayChime(step),
      playThud: () => enginePlayThud(),
    }),
    [soundEnabled, setSound, toggleSound]
  );

  return (
    <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
  );
}

export function useSound(): SoundContextValue {
  return useContext(SoundContext);
}

