'use client';

import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const VOXEL_SRC = '/voxel-workspace.png';

const CRAFT_PHASES = [
  'Sketching notes & wireframes...',
  'Designing UI components...',
  'Polishing voxel interactions...',
];

const COUNT_DURATION_MS = 1050;
let hasPlayedPreloader = false;

export default function LoadingScreen() {
  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'exiting' | 'done'>(() =>
    hasPlayedPreloader ? 'done' : 'loading'
  );

  useEffect(() => {
    if (hasPlayedPreloader || prefersReducedMotion) {
      hasPlayedPreloader = true;
      const raf = window.requestAnimationFrame(() => setPhase('done'));
      return () => window.cancelAnimationFrame(raf);
    }

    hasPlayedPreloader = true;

    document.body.style.overflow = 'hidden';

    let rafId = 0;
    let exitTimer: number | null = null;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / COUNT_DURATION_MS);
      const eased = 1 - Math.pow(1 - t, 3);
      const nextCount = Math.round(eased * 100);
      setCount(nextCount);

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        exitTimer = window.setTimeout(() => {
          document.body.style.overflow = '';
          setPhase('exiting');
        }, 120);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      document.body.style.overflow = '';
      window.cancelAnimationFrame(rafId);
      if (exitTimer !== null) window.clearTimeout(exitTimer);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion || phase === 'done') return null;

  const isExiting = phase === 'exiting';
  const craftIdx = count < 38 ? 0 : count < 78 ? 1 : 2;

  return (
    <motion.div
      aria-label="Loading portfolio"
      role="status"
      initial={{ opacity: 1 }}
      animate={{
        opacity: isExiting ? 0 : 1,
      }}
      transition={{
        duration: 0.75,
        ease: [0.22, 1, 0.36, 1],
      }}
      onAnimationComplete={() => {
        if (isExiting) {
          setPhase('done');
        }
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF',
        pointerEvents: isExiting ? 'none' : 'auto',
        userSelect: 'none',
        willChange: 'opacity',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 8, scale: 0.98, filter: 'blur(0px)' }}
        animate={
          isExiting
            ? { opacity: 0, y: -10, scale: 0.94, filter: 'blur(10px)' }
            : { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }
        }
        transition={{
          duration: isExiting ? 0.55 : 0.35,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          width: '100%',
          maxWidth: '340px',
          padding: '0 20px',
          willChange: 'opacity, transform, filter',
        }}
      >
        {/* Voxel Designer Workspace Scene */}
        <div
          style={{
            width: '260px',
            height: '260px',
            position: 'relative',
            marginBottom: '8px',
            mixBlendMode: 'multiply',
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={VOXEL_SRC}
            alt=""
            width={260}
            height={260}
            draggable={false}
            style={{
              display: 'block',
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              userSelect: 'none',
            }}
          />
        </div>

        {/* Counter Row */}
        <div
          style={{
            width: '180px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '6px',
            fontFamily: 'var(--font-family-mono)',
            fontSize: '11px',
            fontVariantNumeric: 'tabular-nums',
            color: '#171717',
          }}
        >
          <span style={{ color: '#737373', letterSpacing: '0.04em' }}>
            LOADING
          </span>
          <span style={{ fontWeight: 600 }}>{count}%</span>
        </div>

        {/* Minimal Progress Bar */}
        <div
          style={{
            width: '180px',
            height: '3px',
            borderRadius: '2px',
            backgroundColor: '#E6E5E0',
            overflow: 'hidden',
            marginBottom: '12px',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${count}%`,
              background: 'linear-gradient(90deg, #2D5A3C 0%, #6B9B37 100%)',
            }}
          />
        </div>

        {/* Craft Status Phase */}
        <span
          style={{
            fontFamily: 'var(--font-family-mono)',
            fontSize: '11px',
            letterSpacing: '0.04em',
            color: '#737373',
            textAlign: 'center',
          }}
        >
          {CRAFT_PHASES[craftIdx]}
        </span>
      </motion.div>
    </motion.div>
  );
}
