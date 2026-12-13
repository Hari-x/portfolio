'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { useSound } from '@/components/SoundContext';
import { profileData } from '@/data/profile';
import { playKeycap } from '@/lib/soundEngine';
import { getLoadBearingState } from '@/lib/loadBearingVoxel';

interface Ripple {
  col: number;
  row: number;
  startTime: number;
}

const SQUARE_SIZE = 4;
const GRID_GAP = 4;
const CELL_PITCH = SQUARE_SIZE + GRID_GAP; // 8px

export default function VoxelGridHeader() {
  const pathname = usePathname();
  const hideDotGrid = pathname !== '/';
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const onGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      const target = e.target;
      if (target instanceof HTMLElement) {
        const tag = target.tagName.toLowerCase();
        if (
          tag === 'input' ||
          tag === 'textarea' ||
          tag === 'select' ||
          target.isContentEditable
        ) {
          return;
        }
      }
      if (
        getLoadBearingState().isModalOpen ||
        document.querySelector('[role="dialog"][aria-modal="true"]')
      ) {
        return;
      }
      if (e.key.toLowerCase() === 'c') {
        e.preventDefault();
        playKeycap();
        window.location.href = `mailto:${profileData.email}`;
      }
    };

    window.addEventListener('keydown', onGlobalKeyDown);
    return () => window.removeEventListener('keydown', onGlobalKeyDown);
  }, []);
  const containerRef = useRef<HTMLDivElement>(null);
  const { soundEnabled: soundOn, toggleSound } = useSound();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let cols = 0;
    let rows = 0;
    let dpr = 1;
    let baseOpacities = new Float32Array(0);
    let trailHeat = new Float32Array(0);
    let trailCore = new Float32Array(0);
    const ripples: Ripple[] = [];

    let mouseCol = -999;
    let mouseRow = -999;
    let animationFrameId = 0;

    const setup = () => {
      dpr = window.devicePixelRatio || 1;
      const w = container.clientWidth;
      const h = container.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      cols = Math.ceil(w / CELL_PITCH);
      rows = Math.ceil(h / CELL_PITCH);
      const count = cols * rows;

      baseOpacities = new Float32Array(count);
      trailHeat = new Float32Array(count);
      trailCore = new Float32Array(count);

      for (let i = 0; i < count; i++) {
        baseOpacities[i] = 0.04 + Math.random() * 0.16; // 0.04 - 0.20
      }
    };

    setup();

    const drawStatic = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const idx = c * rows + r;
          const alpha = baseOpacities[idx] * 0.42;
          ctx.fillStyle = `rgba(23, 23, 23, ${alpha})`;
          ctx.fillRect(
            c * CELL_PITCH * dpr,
            r * CELL_PITCH * dpr,
            SQUARE_SIZE * dpr,
            SQUARE_SIZE * dpr
          );
        }
      }
    };

    if (prefersReducedMotion) {
      drawStatic();
      const ro = new ResizeObserver(() => {
        setup();
        drawStatic();
      });
      ro.observe(container);
      return () => ro.disconnect();
    }

    let lastTime = performance.now();

    const render = (now: number) => {
      if (window.scrollY > 180) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      const dt = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;

      // Remove finished ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        if (now - ripples[i].startTime > 720) {
          ripples.splice(i, 1);
        }
      }

      // Apply cursor trail within 3-cell radius
      if (mouseCol >= 0 && mouseRow >= 0) {
        const minC = Math.max(0, mouseCol - 3);
        const maxC = Math.min(cols - 1, mouseCol + 3);
        const minR = Math.max(0, mouseRow - 3);
        const maxR = Math.min(rows - 1, mouseRow + 3);

        for (let c = minC; c <= maxC; c++) {
          for (let r = minR; r <= maxR; r++) {
            const dist = Math.hypot(c - mouseCol, r - mouseRow);
            if (dist <= 3.2) {
              const idx = c * rows + r;
              const strength = Math.max(0, 1 - dist / 3.4);
              if (strength > trailHeat[idx]) {
                trailHeat[idx] = strength;
              }
              if (dist <= 1.15) {
                trailCore[idx] = Math.max(trailCore[idx], 1 - dist / 1.4);
              }
            }
          }
        }
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const idx = c * rows + r;

          // Subtle ambient twinkling
          if (Math.random() < 0.08 * dt) {
            baseOpacities[idx] = 0.04 + Math.random() * 0.16;
          }

          // Smooth decay of cursor trail
          if (trailHeat[idx] > 0.005) {
            trailHeat[idx] = Math.max(0, trailHeat[idx] - dt * 1.45);
          } else {
            trailHeat[idx] = 0;
          }

          if (trailCore[idx] > 0.005) {
            trailCore[idx] = Math.max(0, trailCore[idx] - dt * 2.1);
          } else {
            trailCore[idx] = 0;
          }

          // Check blocky 3-ring click ripples (Chebyshev distance for blocky voxel rings)
          let rippleStrength = 0;
          let rippleIsForest = false;
          for (let k = 0; k < ripples.length; k++) {
            const rp = ripples[k];
            const elapsed = (now - rp.startTime) / 1000;
            const ringRadius = Math.floor(elapsed * 16);
            const blockDist = Math.max(
              Math.abs(c - rp.col),
              Math.abs(r - rp.row)
            );
            // 3 staggered rings
            if (
              blockDist === ringRadius ||
              blockDist === ringRadius - 2 ||
              blockDist === ringRadius - 4
            ) {
              const fade = Math.max(0, 1 - elapsed / 0.72);
              if (fade > rippleStrength) {
                rippleStrength = fade;
                rippleIsForest = blockDist === ringRadius;
              }
            }
          }

          const heat = Math.max(trailHeat[idx], rippleStrength);
          const core = Math.max(
            trailCore[idx],
            rippleIsForest ? rippleStrength * 0.85 : 0
          );

          if (heat > 0.01) {
            const alpha = Math.min(
              0.42,
              baseOpacities[idx] * 0.45 + heat * 0.3 + core * 0.08
            );
            ctx.fillStyle = `rgba(23, 23, 23, ${alpha})`;
          } else {
            const baseAlpha = baseOpacities[idx] * 0.42;
            ctx.fillStyle = `rgba(23, 23, 23, ${baseAlpha})`;
          }

          ctx.fillRect(
            c * CELL_PITCH * dpr,
            r * CELL_PITCH * dpr,
            SQUARE_SIZE * dpr,
            SQUARE_SIZE * dpr
          );
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom &&
        e.clientX >= rect.left &&
        e.clientX <= rect.right
      ) {
        mouseCol = Math.floor((e.clientX - rect.left) / CELL_PITCH);
        mouseRow = Math.floor((e.clientY - rect.top) / CELL_PITCH);
      } else {
        mouseCol = -999;
        mouseRow = -999;
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom &&
        e.clientX >= rect.left &&
        e.clientX <= rect.right
      ) {
        const col = Math.floor((e.clientX - rect.left) / CELL_PITCH);
        const row = Math.floor((e.clientY - rect.top) / CELL_PITCH);
        ripples.push({
          col,
          row,
          startTime: performance.now(),
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      setup();
    });
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      resizeObserver.disconnect();
    };
  }, []);

  const handleToggleSound = () => {
    toggleSound();
  };

  return (
    <>
      {/* Cursor-Reactive Top Voxel Grid Banner */}
      {!hideDotGrid && (
        <div
          ref={containerRef}
          className="absolute inset-x-0 top-0 h-36 overflow-hidden [mask-image:linear-gradient(to_bottom,black_30%,transparent_100%)]"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '9rem',
            overflow: 'hidden',
            pointerEvents: 'none',
            zIndex: 0,
            maskImage: 'linear-gradient(to bottom, black 30%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, black 30%, transparent 100%)',
          }}
          aria-hidden="true"
        >
          <canvas
            ref={canvasRef}
            style={{
              display: 'block',
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
            }}
          />
        </div>
      )}

      {/* Tiny Monospace Sound Toggle */}
      <button
        type="button"
        onClick={handleToggleSound}
        aria-pressed={soundOn}
        title="Toggle tactile voxel keycap micro-sound"
        style={{
          position: 'fixed',
          top: '14px',
          right: '14px',
          zIndex: 45,
          fontFamily: 'var(--font-family-mono)',
          fontSize: '11px',
          lineHeight: 1,
          padding: '5px 8px',
          borderRadius: '4px',
          backgroundColor: 'rgba(255, 255, 255, 0.8)',
          color: soundOn
            ? 'var(--ink-primary, #171717)'
            : 'var(--ink-muted, #737373)',
          border: `1px solid ${soundOn ? 'var(--ink-primary, #171717)' : 'var(--border-hairline, #E6E5E0)'}`,
          boxShadow: soundOn
            ? '0 2px 0 var(--ink-primary, #171717)'
            : '0 1px 0 var(--border-hairline, #E6E5E0)',
          cursor: 'pointer',
          transition: 'all 140ms var(--ease-voxel, cubic-bezier(0.2, 0, 0, 1))',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
        }}
      >
        [ Sound: {soundOn ? 'On' : 'Off'} ]
      </button>
    </>
  );
}
