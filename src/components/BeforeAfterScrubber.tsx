'use client';

import React, { useCallback, useRef, useState } from 'react';
import { useSound } from '@/components/SoundContext';

interface BeforeAfterScrubberProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt?: string;
  afterAlt?: string;
  initialPercent?: number;
}

export default function BeforeAfterScrubber({
  beforeSrc,
  afterSrc,
  beforeAlt = 'Before redesign',
  afterAlt = 'After redesign',
  initialPercent = 50,
}: BeforeAfterScrubberProps) {
  const { playWoodClick } = useSound();
  const [percent, setPercent] = useState(initialPercent);
  const [isDragging, setIsDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.max(2, Math.min(98, Math.round(raw))));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    playWoodClick();
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      playWoodClick();
      setPercent((prev) => Math.max(0, prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      playWoodClick();
      setPercent((prev) => Math.min(100, prev + 5));
    }
  };

  return (
    <div
      ref={frameRef}
      role="slider"
      tabIndex={0}
      aria-label="Before and after comparison scrubber"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '16 / 10',
        borderRadius: '6px',
        border: '1px solid var(--border-hairline, #E5E0D5)',
        overflow: 'hidden',
        userSelect: 'none',
        touchAction: 'none',
        cursor: 'ew-resize',
        backgroundColor: 'var(--bg-surface, #F3F0E8)',
      }}
    >
      {/* After Image (Full Background) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={afterSrc}
        alt={afterAlt}
        draggable={false}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      {/* Before Image (Clipped to left percent) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={beforeSrc}
        alt={beforeAlt}
        draggable={false}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          clipPath: `inset(0 ${100 - percent}% 0 0)`,
        }}
      />

      {/* Corner Labels */}
      <span
        style={{
          position: 'absolute',
          top: '10px',
          left: '10px',
          zIndex: 10,
          padding: '2px 6px',
          borderRadius: '4px',
          backgroundColor: 'var(--bg-canvas, #FFFFFF)',
          color: 'var(--ink-primary, #1C1C1E)',
          border: '1px solid var(--border-strong, #D2CBBF)',
          fontFamily: 'var(--font-family-mono)',
          fontSize: '10px',
          fontWeight: 500,
          letterSpacing: '0.05em',
          pointerEvents: 'none',
        }}
      >
        BEFORE
      </span>
      <span
        style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          zIndex: 10,
          padding: '2px 6px',
          borderRadius: '4px',
          backgroundColor: 'var(--bg-canvas, #FFFFFF)',
          color: 'var(--ink-primary, #1C1C1E)',
          border: '1px solid var(--border-strong, #D2CBBF)',
          fontFamily: 'var(--font-family-mono)',
          fontSize: '10px',
          fontWeight: 500,
          letterSpacing: '0.05em',
          pointerEvents: 'none',
        }}
      >
        AFTER
      </span>

      {/* 1px Vertical #2D5A3C Divider + 18x18 Tactile Voxel Handle */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: `${percent}%`,
          width: '1px',
          backgroundColor: '#2D5A3C',
          transform: 'translateX(-0.5px)',
          zIndex: 15,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '18px',
            height: '18px',
            borderRadius: '3px',
            backgroundColor: 'var(--ink-primary, #1C1C1E)',
            color: 'var(--bg-canvas, #FFFFFF)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-family-mono)',
            fontSize: '9px',
            fontWeight: 700,
          }}
        >
          ↔
        </div>
      </div>
    </div>
  );
}
