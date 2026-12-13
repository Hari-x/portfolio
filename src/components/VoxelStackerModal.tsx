'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { IconVolume, IconVolumeOff } from '@tabler/icons-react';
import { profileData } from '@/data/profile';
import VoxelButton from '@/components/ui/VoxelButton';
import {
  BEST_SCORE_KEY,
  closeVoxelStackerModal,
  initLoadBearingStorage,
  LoadBearingState,
  playGameOverSound,
  playPerfectDropSound,
  playStandardDropSound,
  subscribeLoadBearing,
  unlockGoldenVoxelBadge,
} from '@/lib/loadBearingVoxel';
import { useSound } from '@/components/SoundContext';
import styles from './VoxelStackerModal.module.css';

interface PaletteItem {
  top: string;
  left: string;
  right: string;
}

// Portfolio's exact voxel color progression with matte isometric face shading
const VOXEL_PALETTE: PaletteItem[] = [
  { top: '#356947', left: '#2D5A3C', right: '#21432C' }, // Forest Green (#2D5A3C)
  { top: '#78AB42', left: '#6B9B37', right: '#547B2A' }, // Moss Green (#6B9B37)
  { top: '#FAF6EE', left: '#F5F0E6', right: '#E2DACB' }, // Warm Cream (#F5F0E6)
  { top: '#F0CFAF', left: '#E8C39E', right: '#D1AC86' }, // Warm Desk Wood (#E8C39E)
  { top: '#2C2C2F', left: '#1C1C1E', right: '#111113' }, // Charcoal (#1C1C1E)
];

interface Slab {
  x: number;
  z: number;
  w: number;
  d: number;
  level: number;
  palette: PaletteItem;
  pulseTime?: number;
}

interface FallingDebris {
  x: number;
  z: number;
  w: number;
  d: number;
  yOffset: number;
  vy: number;
  vx: number;
  vz: number;
  alpha: number;
  level: number;
  palette: PaletteItem;
}

interface FloatingCallout {
  id: number;
  text: string;
  createdAt: number;
}

const INITIAL_SIZE = 110;
const SLAB_HEIGHT = 18;
const PERFECT_TOLERANCE_RATIO = 0.05; // 5% of slab width

function getRoastMessage(score: number): string {
  if (score <= 4) {
    return '4px off-grid. Stick to auto-layout.';
  }
  if (score <= 11) {
    return 'Solid alignment. You definitely inspect elements.';
  }
  return 'Certified Pixel Perfectionist. We should probably work together.';
}

export default function VoxelStackerModal() {
  const [lbState, setLbState] = useState<LoadBearingState | null>(null);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [isNewBest, setIsNewBest] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const { soundEnabled, toggleSound } = useSound();
  const isMuted = !soundEnabled;
  const [emailCopied, setEmailCopied] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shatterCanvasRef = useRef<HTMLCanvasElement>(null);
  const isMutedRef = useRef(isMuted);
  const gameOverTimestampRef = useRef(0);
  const bestScoreRef = useRef(0);

  // Sync mute ref with global SoundContext
  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  // Subscribe to global load-bearing voxel state
  useEffect(() => {
    initLoadBearingStorage();
    const timer = window.setTimeout(() => {
      try {
        const savedBest = parseInt(
          window.localStorage.getItem(BEST_SCORE_KEY) || '0',
          10
        );
        if (!Number.isNaN(savedBest)) {
          setBestScore(savedBest);
          bestScoreRef.current = savedBest;
        }
      } catch {
        // ignore
      }
    }, 0);
    const unsub = subscribeLoadBearing(setLbState);
    return () => {
      window.clearTimeout(timer);
      unsub();
    };
  }, []);

  // Animate the 350ms 20-particle shatter burst when Click 5 happens
  useEffect(() => {
    if (!lbState?.isShattered || lbState.particles.length === 0) return;
    const canvas = shatterCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;

    const clones = lbState.particles.map((p) => ({ ...p, alpha: 1 }));
    let rafId = 0;

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let anyAlive = false;

      for (const p of clones) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28; // gravity
        p.rotation += p.vRot;
        p.alpha = Math.max(0, p.alpha - 0.042);

        if (p.alpha > 0.01) {
          anyAlive = true;
          ctx.save();
          ctx.scale(dpr, dpr);
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
          ctx.strokeStyle = '#1C1C1E';
          ctx.lineWidth = 0.75;
          ctx.strokeRect(-p.size / 2, -p.size / 2, p.size, p.size);
          ctx.restore();
        }
      }

      if (anyAlive) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [lbState?.isShattered, lbState?.particles]);

  // Game Engine State stored in ref for 60fps requestAnimationFrame loop
  const gameRef = useRef<{
    stack: Slab[];
    active: {
      x: number;
      z: number;
      w: number;
      d: number;
      level: number;
      axis: 'x' | 'z';
      pos: number;
      dir: 1 | -1;
      speed: number;
      palette: PaletteItem;
    } | null;
    debris: FallingDebris[];
    callouts: FloatingCallout[];
    cameraY: number;
    targetCameraY: number;
    streak: number;
    score: number;
    gameOver: boolean;
  }>({
    stack: [],
    active: null,
    debris: [],
    callouts: [],
    cameraY: 0,
    targetCameraY: 0,
    streak: 0,
    score: 0,
    gameOver: false,
  });

  const spawnNextSlab = useCallback((stack: Slab[], nextLevel: number) => {
    const topSlab = stack[stack.length - 1];
    const axis: 'x' | 'z' = nextLevel % 2 === 1 ? 'x' : 'z';
    const palette = VOXEL_PALETTE[nextLevel % VOXEL_PALETTE.length];
    const speed = Math.min(220, 115 + nextLevel * 5.5); // Fair, playable speed curve
    const startOffset = -135;

    gameRef.current.active = {
      x: axis === 'x' ? startOffset : topSlab.x,
      z: axis === 'z' ? startOffset : topSlab.z,
      w: topSlab.w,
      d: topSlab.d,
      level: nextLevel,
      axis,
      pos: startOffset,
      dir: 1,
      speed,
      palette,
    };
  }, []);

  const initGame = useCallback(() => {
    const baseSlab: Slab = {
      x: 0,
      z: 0,
      w: INITIAL_SIZE,
      d: INITIAL_SIZE,
      level: 0,
      palette: VOXEL_PALETTE[0],
    };

    gameRef.current = {
      stack: [baseSlab],
      active: null,
      debris: [],
      callouts: [],
      cameraY: 0,
      targetCameraY: 0,
      streak: 0,
      score: 0,
      gameOver: false,
    };

    spawnNextSlab([baseSlab], 1);
    setScore(0);
    setIsNewBest(false);
    setIsGameOver(false);
    setHasStarted(false);
    setEmailCopied(false);
  }, [spawnNextSlab]);

  // Drop active slab handler
  const handleDropSlab = useCallback(() => {
    const g = gameRef.current;
    if (g.gameOver || !g.active) return;

    setHasStarted(true);
    const active = g.active;
    const prev = g.stack[g.stack.length - 1];
    const now = performance.now();

    const isX = active.axis === 'x';
    const delta = isX ? active.x - prev.x : active.z - prev.z;
    const size = isX ? active.w : active.d;
    const absDelta = Math.abs(delta);

    // Complete miss -> Game Over
    if (absDelta >= size) {
      g.debris.push({
        x: active.x,
        z: active.z,
        w: active.w,
        d: active.d,
        yOffset: 0,
        vy: 35,
        vx: isX ? Math.sign(delta) * 28 : 0,
        vz: !isX ? Math.sign(delta) * 28 : 0,
        alpha: 1,
        level: active.level,
        palette: active.palette,
      });
      g.active = null;
      g.gameOver = true;
      gameOverTimestampRef.current = now;
      setIsGameOver(true);
      playGameOverSound(isMutedRef.current);
      return;
    }

    // Check Perfect Drop Tolerance (<= 5% of slab width)
    const isPerfect = absDelta <= size * PERFECT_TOLERANCE_RATIO;

    let newX = active.x;
    let newZ = active.z;
    let newW = active.w;
    let newD = active.d;

    if (isPerfect) {
      newX = prev.x;
      newZ = prev.z;
      g.streak += 1;
      playPerfectDropSound(g.streak, isMutedRef.current);
      g.callouts.push({
        id: now,
        text: `PERFECT +1`,
        createdAt: now,
      });
    } else {
      g.streak = 0;
      playStandardDropSound(isMutedRef.current);

      const overlap = size - absDelta;
      if (isX) {
        newW = overlap;
        newX = prev.x + delta / 2;
        const cutW = absDelta;
        const cutX =
          delta > 0
            ? newX + newW / 2 + cutW / 2
            : newX - newW / 2 - cutW / 2;
        g.debris.push({
          x: cutX,
          z: active.z,
          w: cutW,
          d: active.d,
          yOffset: 0,
          vy: 25,
          vx: Math.sign(delta) * 34,
          vz: 0,
          alpha: 1,
          level: active.level,
          palette: active.palette,
        });
      } else {
        newD = overlap;
        newZ = prev.z + delta / 2;
        const cutD = absDelta;
        const cutZ =
          delta > 0
            ? newZ + newD / 2 + cutD / 2
            : newZ - newD / 2 - cutD / 2;
        g.debris.push({
          x: active.x,
          z: cutZ,
          w: active.w,
          d: cutD,
          yOffset: 0,
          vy: 25,
          vx: 0,
          vz: Math.sign(delta) * 34,
          alpha: 1,
          level: active.level,
          palette: active.palette,
        });
      }
    }

    const landedSlab: Slab = {
      x: newX,
      z: newZ,
      w: newW,
      d: newD,
      level: active.level,
      palette: active.palette,
      pulseTime: isPerfect ? now : undefined,
    };

    g.stack.push(landedSlab);
    const nextScore = g.score + 1;
    g.score = nextScore;
    setScore(nextScore);

    if (nextScore > bestScoreRef.current) {
      bestScoreRef.current = nextScore;
      setBestScore(nextScore);
      setIsNewBest(true);
      try {
        window.localStorage.setItem(BEST_SCORE_KEY, String(nextScore));
      } catch {
        // ignore
      }
    }

    if (nextScore >= 12) {
      unlockGoldenVoxelBadge();
    }

    // Pan camera upward smoothly after 4 layers
    if (g.stack.length > 4) {
      g.targetCameraY = (g.stack.length - 4) * SLAB_HEIGHT;
    }

    spawnNextSlab(g.stack, active.level + 1);
  }, [spawnNextSlab]);

  // Initialize and run the 60fps isometric canvas loop when modal opens
  useEffect(() => {
    if (!lbState?.isModalOpen) return;

    const initTimer = window.setTimeout(() => {
      initGame();
    }, 0);

    const canvas = canvasRef.current;
    if (!canvas) {
      return () => window.clearTimeout(initTimer);
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTime = performance.now();

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const w = rect.width || 400;
      const h = rect.height || 340;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Helper to project 3D isometric (x, z, yHeight) -> 2D screen coordinates
    const projectIso = (
      x: number,
      z: number,
      yHeight: number,
      originX: number,
      originY: number
    ) => {
      const isoX = (x - z) * 0.866;
      const isoY = (x + z) * 0.5 - yHeight;
      return {
        sx: originX + isoX,
        sy: originY + isoY,
      };
    };

    const drawIsoSlab = (
      cx: number,
      cz: number,
      w: number,
      d: number,
      level: number,
      yDropOffset: number,
      palette: PaletteItem,
      alpha: number,
      originX: number,
      originY: number,
      pulseProgress: number
    ) => {
      const hw = w / 2;
      const hd = d / 2;
      const yBottom = level * SLAB_HEIGHT - yDropOffset;
      const yTop = yBottom + SLAB_HEIGHT;

      // Top face 4 corners:
      // Back (-hw, -hd), Right (+hw, -hd), Front (+hw, +hd), Left (-hw, +hd)
      const tBack = projectIso(cx - hw, cz - hd, yTop, originX, originY);
      const tRight = projectIso(cx + hw, cz - hd, yTop, originX, originY);
      const tFront = projectIso(cx + hw, cz + hd, yTop, originX, originY);
      const tLeft = projectIso(cx - hw, cz + hd, yTop, originX, originY);

      const bRight = projectIso(cx + hw, cz - hd, yBottom, originX, originY);
      const bFront = projectIso(cx + hw, cz + hd, yBottom, originX, originY);
      const bLeft = projectIso(cx - hw, cz + hd, yBottom, originX, originY);

      ctx.save();
      ctx.globalAlpha = alpha;

      // Left Face (tLeft -> tFront -> bFront -> bLeft)
      ctx.beginPath();
      ctx.moveTo(tLeft.sx, tLeft.sy);
      ctx.lineTo(tFront.sx, tFront.sy);
      ctx.lineTo(bFront.sx, bFront.sy);
      ctx.lineTo(bLeft.sx, bLeft.sy);
      ctx.closePath();
      ctx.fillStyle = palette.left;
      ctx.fill();

      // Right Face (tFront -> tRight -> bRight -> bFront)
      ctx.beginPath();
      ctx.moveTo(tFront.sx, tFront.sy);
      ctx.lineTo(tRight.sx, tRight.sy);
      ctx.lineTo(bRight.sx, bRight.sy);
      ctx.lineTo(bFront.sx, bFront.sy);
      ctx.closePath();
      ctx.fillStyle = palette.right;
      ctx.fill();

      // Top Face (tBack -> tRight -> tFront -> tLeft)
      ctx.beginPath();
      ctx.moveTo(tBack.sx, tBack.sy);
      ctx.lineTo(tRight.sx, tRight.sy);
      ctx.lineTo(tFront.sx, tFront.sy);
      ctx.lineTo(tLeft.sx, tLeft.sy);
      ctx.closePath();
      ctx.fillStyle = palette.top;
      ctx.fill();

      // Crisp Moss Green (#6B9B37) highlight pulse on Perfect drop
      if (pulseProgress > 0 && pulseProgress < 1) {
        const pulseAlpha = (1 - pulseProgress) * 0.85;
        ctx.strokeStyle = `rgba(107, 155, 55, ${pulseAlpha})`;
        ctx.lineWidth = 2.5 + pulseProgress * 3;
        ctx.stroke();
      }

      ctx.restore();
    };

    const renderLoop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const g = gameRef.current;
      const dpr = window.devicePixelRatio || 1;
      const cssW = canvas.width / dpr;
      const cssH = canvas.height / dpr;

      // Smooth camera upward pan
      g.cameraY += (g.targetCameraY - g.cameraY) * Math.min(1, dt * 8);

      // Update active gliding slab
      if (g.active && !g.gameOver) {
        g.active.pos += g.active.dir * g.active.speed * dt;
        const limit = 140;
        if (g.active.pos > limit) {
          g.active.pos = limit;
          g.active.dir = -1;
        } else if (g.active.pos < -limit) {
          g.active.pos = -limit;
          g.active.dir = 1;
        }

        if (g.active.axis === 'x') {
          g.active.x = g.active.pos;
        } else {
          g.active.z = g.active.pos;
        }
      }

      // Update falling sliced debris
      for (let i = g.debris.length - 1; i >= 0; i--) {
        const d = g.debris[i];
        d.yOffset += d.vy * dt;
        d.vy += 360 * dt; // gravity
        d.x += d.vx * dt;
        d.z += d.vz * dt;
        d.alpha -= dt * 1.45;
        if (d.alpha <= 0.02) {
          g.debris.splice(i, 1);
        }
      }

      // Expire old floating PERFECT +1 callouts
      for (let i = g.callouts.length - 1; i >= 0; i--) {
        if (now - g.callouts[i].createdAt > 850) {
          g.callouts.splice(i, 1);
        }
      }

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);

      // Subtle isometric studio floor grid on canvas
      ctx.fillStyle = 'rgba(140, 133, 123, 0.18)';
      for (let gx = 24; gx < cssW; gx += 20) {
        for (let gy = 24; gy < cssH; gy += 20) {
          ctx.fillRect(gx, gy, 1.5, 1.5);
        }
      }

      const originX = cssW / 2;
      const originY = cssH * 0.72 + g.cameraY;

      // Draw stacked slabs from bottom to top
      for (const slab of g.stack) {
        const pulseProgress =
          slab.pulseTime !== undefined
            ? Math.min(1, (now - slab.pulseTime) / 480)
            : 0;
        drawIsoSlab(
          slab.x,
          slab.z,
          slab.w,
          slab.d,
          slab.level,
          0,
          slab.palette,
          1,
          originX,
          originY,
          pulseProgress
        );
      }

      // Draw falling sliced debris
      for (const deb of g.debris) {
        drawIsoSlab(
          deb.x,
          deb.z,
          deb.w,
          deb.d,
          deb.level,
          deb.yOffset,
          deb.palette,
          Math.max(0, deb.alpha),
          originX,
          originY,
          0
        );
      }

      // Draw active gliding slab
      if (g.active && !g.gameOver) {
        drawIsoSlab(
          g.active.x,
          g.active.z,
          g.active.w,
          g.active.d,
          g.active.level,
          0,
          g.active.palette,
          1,
          originX,
          originY,
          0
        );
      }

      // Draw floating PERFECT +1 callouts
      for (const c of g.callouts) {
        const age = (now - c.createdAt) / 850;
        const alpha = Math.max(0, 1 - age);
        const yFloat = cssH * 0.24 - age * 26;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = '600 11px monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#2D5A3C';
        ctx.fillText(c.text, originX, yFloat);
        ctx.restore();
      }

      ctx.restore();
      rafId = requestAnimationFrame(renderLoop);
    };

    rafId = requestAnimationFrame(renderLoop);

    return () => {
      window.clearTimeout(initTimer);
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [lbState?.isModalOpen, initGame]);

  // Keyboard listener for Space (drop or play again), Enter (play again), and Escape (close)
  useEffect(() => {
    if (!lbState?.isModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeVoxelStackerModal();
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault(); // Prevent Space from scrolling the background page
        if (gameRef.current.gameOver) {
          if (performance.now() - gameOverTimestampRef.current > 400) {
            initGame();
          }
        } else {
          handleDropSlab();
        }
        return;
      }

      if (e.key === 'Enter' && gameRef.current.gameOver) {
        e.preventDefault();
        if (performance.now() - gameOverTimestampRef.current > 400) {
          initGame();
        }
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lbState?.isModalOpen, handleDropSlab, initGame]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2400);
    } catch {
      // ignore
    }
  };

  return (
    <>
      {/* Fixed 20-Particle Voxel Shatter Burst Overlay on Click 5 */}
      {lbState?.isShattered && lbState.particles.length > 0 && (
        <canvas
          ref={shatterCanvasRef}
          className={styles.shatterCanvas}
          aria-hidden="true"
        />
      )}

      {/* Voxel Stacker Modal */}
      {lbState?.isModalOpen && (
        <div
          className={styles.modalBackdrop}
          onClick={() => closeVoxelStackerModal()}
          role="dialog"
          aria-modal="true"
          aria-label="Voxel Stacker Game"
        >
          <div
            className={styles.modalContainer}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Header Bar */}
            <header className={styles.modalHeader}>
              <div className={styles.headerLeft}>
                <span className={styles.forestSquare} aria-hidden="true" />
                <span className={styles.headerTitle}>VOXEL STACKER</span>
              </div>

              <div className={styles.headerRight}>
                <span className={styles.scoreStat}>
                  SCORE <strong>{score}</strong>
                </span>
                <span className={styles.scoreStat}>
                  BEST <strong>{bestScore}</strong>
                </span>

                <button
                  type="button"
                  className={styles.iconBtn}
                  onClick={() => toggleSound()}
                  aria-label={isMuted ? 'Unmute game audio' : 'Mute game audio'}
                  title={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted ? (
                    <IconVolumeOff size={14} stroke={1.9} />
                  ) : (
                    <IconVolume size={14} stroke={1.9} />
                  )}
                </button>

                <button
                  type="button"
                  className={styles.closeBtn}
                  onClick={() => closeVoxelStackerModal()}
                  aria-label="Close Voxel Stacker"
                >
                  [ ✕ ]
                </button>
              </div>
            </header>

            {/* 60fps Isometric Voxel Stacker Canvas Stage */}
            <div className={styles.canvasWrapper}>
              <canvas
                ref={canvasRef}
                className={styles.gameCanvas}
                onPointerDown={(e) => {
                  e.preventDefault();
                  if (!isGameOver) {
                    handleDropSlab();
                  }
                }}
              />

              {!hasStarted && !isGameOver && (
                <div className={styles.livePrompt} aria-hidden="true">
                  Click or press Space to drop
                </div>
              )}

              {/* Cheeky Designer End Screen Overlay */}
              {isGameOver && (
                <div className={styles.endOverlay}>
                  <div className={styles.endCard}>
                    <div className={styles.endScoresRow}>
                      <div className={styles.endScoreBox}>
                        <span className={styles.endScoreLabel}>FINAL SCORE</span>
                        <span className={styles.endScoreValue}>{score}</span>
                      </div>

                      <div className={styles.endScoreBox}>
                        <div className={styles.bestLabelRow}>
                          <span className={styles.endScoreLabel}>BEST</span>
                          {isNewBest && (
                            <span className={styles.newBestBadge}>NEW BEST</span>
                          )}
                        </div>
                        <span className={styles.endScoreValue}>{bestScore}</span>
                      </div>
                    </div>

                    <p className={styles.roastText}>{getRoastMessage(score)}</p>

                    <div className={styles.endActions}>
                      <VoxelButton
                        variant="primary"
                        compact
                        onClick={() => initGame()}
                      >
                        Play again
                      </VoxelButton>

                      <VoxelButton
                        variant="secondary"
                        compact
                        onClick={handleCopyEmail}
                      >
                        {emailCopied ? 'Email copied ✓' : 'Copy email'}
                      </VoxelButton>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
