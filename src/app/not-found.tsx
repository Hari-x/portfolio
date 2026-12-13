'use client';

import React from 'react';
import PageShell from '@/components/PageShell';
import SectionDivider from '@/components/SectionDivider';
import VoxelButton from '@/components/ui/VoxelButton';
import Magnetic from '@/components/Magnetic';
import { useSound } from '@/components/SoundContext';
import styles from './not-found.module.css';

export default function NotFound() {
  const { playKeycap } = useSound();

  return (
    <PageShell backHref="/" backLabel="← Back to home">
      <SectionDivider flushTop flushBottom />

      <div className={styles.centerContent}>
        {/* 48x48 Crisp Voxel Paper Airplane SVG */}
        <div className={styles.planeFloat} aria-hidden="true">
          <svg
            width="48"
            height="48"
            viewBox="0 0 32 32"
            shapeRendering="crispEdges"
          >
            <polygon points="4,15 28,6 15,18" fill="#FAF9F6" />
            <polygon points="15,18 28,6 22,25" fill="#E5E0D5" />
            <polygon points="15,18 22,25 14,23" fill="#2D5A3C" />
            <polyline
              points="4,15 28,6 22,25 15,18 4,15"
              fill="none"
              stroke="#1C1C1E"
              strokeWidth="1"
            />
          </svg>
        </div>

        <span className={styles.errorCode}>404 · OFF THE GRID</span>
        <h1 className={styles.oneLiner}>
          This page drifted off the drafting table.
        </h1>

        <div className={styles.actionRow}>
          <Magnetic strength={3}>
            <VoxelButton
              variant="primary"
              href="/"
              onClick={() => playKeycap()}
            >
              ← Return to Studio
            </VoxelButton>
          </Magnetic>
        </div>
      </div>

      <SectionDivider flushTop flushBottom />
    </PageShell>
  );
}
