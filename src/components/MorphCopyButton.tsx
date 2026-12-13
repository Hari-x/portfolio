'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { IconCopy } from '@tabler/icons-react';
import { profileData } from '@/data/profile';
import { useSound } from '@/components/SoundContext';
import { showVoxelToast } from '@/lib/voxelToast';

interface MorphCopyButtonProps {
  email?: string;
  className?: string;
}

export default function MorphCopyButton({
  email = profileData.email,
  className,
}: MorphCopyButtonProps) {
  const { playKeycap } = useSound();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    playKeycap();

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        // ignore clipboard permission errors
      }
    }

    showVoxelToast('Email copied ✓', 2800);
    setCopied(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
      timerRef.current = null;
    }, 1800);
  };

  return (
    <motion.button
      type="button"
      layout
      onClick={handleCopy}
      aria-label={copied ? 'Email copied' : 'Copy email'}
      className={`btn-voxel-secondary btn-voxel-compact ${className ?? ''}`}
      style={{
        overflow: 'hidden',
        color: copied ? '#2D5A3C' : undefined,
        borderColor: copied ? '#2D5A3C' : undefined,
      }}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {copied ? (
          <motion.span
            key="copied"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.14, ease: [0.2, 0, 0, 1] }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '16px',
              height: '16px',
              borderRadius: '2px',
              backgroundColor: '#2D5A3C',
              color: '#FAF9F6',
              fontFamily: 'var(--font-family-mono)',
              fontSize: '10px',
              fontWeight: 700,
              lineHeight: 1,
            }}
            aria-hidden="true"
          >
            ✓
          </motion.span>
        ) : (
          <motion.span
            key="copy"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.14, ease: [0.2, 0, 0, 1] }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <IconCopy size={16} stroke={1.9} aria-hidden="true" />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
