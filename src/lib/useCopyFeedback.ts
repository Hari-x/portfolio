'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { profileData } from '@/data/profile';
import { triggerCopyEmailOnly } from '@/lib/voxelToast';

/**
 * Reusable tactile copy-on-click feedback hook:
 * - Copies email, fires the subtle Web Audio wooden tap, and pops the warm-cream voxel toast.
 * - Exposes `copied` state for 1500ms so buttons can swap their icon to a
 *   6px x 6px Forest Green square checkmark.
 */
export function useCopyFeedback(durationMs = 1500) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const triggerCopy = useCallback(
    async (
      e?: { preventDefault?: () => void; stopPropagation?: () => void },
      email: string = profileData.email
    ) => {
      await triggerCopyEmailOnly(e, email);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setCopied(false);
        timerRef.current = null;
      }, durationMs);
    },
    [durationMs]
  );

  return { copied, triggerCopy };
}
