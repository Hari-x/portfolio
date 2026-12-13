'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useSound } from '@/components/SoundContext';

interface ImageLightboxProps {
  src: string;
  alt: string;
  layoutId: string;
  children: React.ReactNode;
}

export default function ImageLightbox({
  src,
  alt,
  layoutId,
  children,
}: ImageLightboxProps) {
  const { playWoodClick } = useSound();
  const prefersReducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        playWoodClick();
        setOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, playWoodClick]);

  const handleOpen = () => {
    playWoodClick();
    setOpen(true);
  };

  const handleClose = () => {
    playWoodClick();
    setOpen(false);
  };

  return (
    <>
      <motion.div
        layoutId={prefersReducedMotion ? undefined : layoutId}
        onClick={handleOpen}
        role="button"
        tabIndex={0}
        aria-label={`Expand ${alt}`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleOpen();
          }
        }}
        style={{ cursor: 'zoom-in' }}
      >
        {children}
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.18,
              ease: [0.2, 0, 0, 1],
            }}
            onClick={handleClose}
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 80,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
              backgroundColor: 'rgba(0, 0, 0, 0.6)',
              backdropFilter: 'blur(2px)',
            }}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleClose();
              }}
              aria-label="Close lightbox (Escape)"
              style={{
                position: 'fixed',
                top: '20px',
                right: '20px',
                padding: '6px 10px',
                borderRadius: '4px',
                backgroundColor: 'var(--bg-surface, #F3F0E8)',
                color: 'var(--ink-primary, #1C1C1E)',
                border: '1px solid var(--ink-primary, #1C1C1E)',
                boxShadow: '0 2px 0 var(--ink-primary, #1C1C1E)',
                fontFamily: 'var(--font-family-mono)',
                fontSize: '11px',
                fontWeight: 600,
                cursor: 'pointer',
                zIndex: 85,
              }}
            >
              [ ESC ]
            </button>

            <motion.div
              layoutId={prefersReducedMotion ? undefined : layoutId}
              transition={prefersReducedMotion ? { duration: 0 } : undefined}
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: '90vw',
                maxHeight: '85vh',
                borderRadius: '8px',
                overflow: 'hidden',
                border: '1px solid var(--border-strong, #D2CBBF)',
                backgroundColor: 'var(--bg-canvas, #FFFFFF)',
                boxShadow: '0 24px 60px rgba(0, 0, 0, 0.35)',
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={alt}
                style={{
                  display: 'block',
                  maxWidth: '90vw',
                  maxHeight: '85vh',
                  objectFit: 'contain',
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
