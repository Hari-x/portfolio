'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import styles from './VoxelSkyBackdrop.module.css';

const SCROLL_SPRING = { stiffness: 120, damping: 26, mass: 0.3 } as const;
const DRIFT_SPRING = { stiffness: 110, damping: 24, mass: 0.35 } as const;

export default function VoxelSkyBackdrop() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const rawBgY = useTransform(scrollY, [0, 400], [0, 60]);
  const bgY = useSpring(rawBgY, SCROLL_SPRING);
  const bgScale = useTransform(scrollY, [0, 400], [1, 1.05]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const driftX = useSpring(mouseX, DRIFT_SPRING);
  const driftY = useSpring(mouseY, DRIFT_SPRING);

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (window.scrollY > 450) return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = Math.min(1, e.clientY / 420) - 0.5;
      mouseX.set(-nx * 28);
      mouseY.set(-ny * 12);
    };

    const handleMouseLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.documentElement.removeEventListener(
        'mouseleave',
        handleMouseLeave
      );
    };
  }, [prefersReducedMotion, mouseX, mouseY]);

  return (
    <div className={styles.backdrop} aria-hidden="true">
      <motion.div
        className={styles.parallaxLayer}
        style={{
          y: prefersReducedMotion ? 0 : bgY,
          scale: prefersReducedMotion ? 1 : bgScale,
        }}
      >
        <motion.div
          className={styles.driftLayer}
          style={{
            x: prefersReducedMotion ? 0 : driftX,
            y: prefersReducedMotion ? 0 : driftY,
          }}
        >
          <Image
            src="/media/voxel-sky-hero.webp"
            alt=""
            fill
            priority
            loading="eager"
            decoding="sync"
            quality={100}
            unoptimized
            sizes="100vw"
            className={styles.skyImage}
          />
        </motion.div>
      </motion.div>
      <div className={styles.safetyFade} />
    </div>
  );
}
