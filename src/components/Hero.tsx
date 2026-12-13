'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { profileData } from '@/data/profile';
import VoxelButton from '@/components/ui/VoxelButton';
import { playKeycap } from '@/lib/soundEngine';
import { playVoxelTap } from '@/lib/voxelSound';
import { showVoxelToast } from '@/lib/voxelToast';
import {
  getLoadBearingState,
  subscribeLoadBearing,
  triggerLoadBearingClick,
  initLoadBearingStorage,
  type LoadBearingState,
} from '@/lib/loadBearingVoxel';

const RESUME_URL =
  'https://drive.google.com/file/d/1--gZDuCTj1j1OBFTcsIz487WcJf34Hbf/view?usp=sharing';
import { BlueprintReveal, BlurTextReveal } from './BlueprintContainer';
import { HeroBeat } from './MotionPrimitives';
import VoxelStatusCube from './VoxelStatusCube';
import ParallaxVoxel from './ParallaxVoxel';
import Magnetic from './Magnetic';
import styles from './Hero.module.css';

function LiveTelemetryPill() {
  const [istTimeStr, setIstTimeStr] = useState<string | null>(null);
  const [lbState, setLbState] = useState<LoadBearingState>({
    clickCount: 0,
    tooltipText: null,
    isShaking: false,
    isShattered: false,
    isModalOpen: false,
    particles: [],
    originRect: null,
    hasGoldenBadge: false,
  });

  useEffect(() => {
    initLoadBearingStorage();
    return subscribeLoadBearing(setLbState);
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const time = now
        .toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
        .toUpperCase();

      setIstTimeStr(`${time} IST`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleSquareClick = (e: React.MouseEvent<HTMLElement>) => {
    e.stopPropagation();
    const squareEl =
      e.currentTarget.querySelector(`.${styles.voxelStatusSquare}`) ||
      e.currentTarget;
    triggerLoadBearingClick(squareEl.getBoundingClientRect());
  };

  return (
    <BlueprintReveal rx={6} inset={4} stagger={1} inline>
      <div className={styles.telemetryPillWrapper}>
        <div
          className={`${styles.telemetryPill} ${
            lbState.isShaking ? styles.telemetryShaking : ''
          }`}
          onClick={handleSquareClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              triggerLoadBearingClick(e.currentTarget.getBoundingClientRect());
            }
          }}
          aria-label="Availability and current IST time"
        >
          <span
            className={`${styles.voxelStatusSquare} ${styles.voxelStatusSlot} ${
              lbState.isShattered ? styles.voxelSquareHidden : ''
            }`}
            aria-hidden="true"
          >
            <VoxelStatusCube size={32} />
          </span>
          <span className={styles.telemetryStatus}>AVAILABLE</span>
          <span className={styles.telemetryDot} aria-hidden="true">
            ·
          </span>
          <span className={styles.telemetryTime} suppressHydrationWarning>
            {istTimeStr ?? '--:--:-- IST'}
          </span>
        </div>

        {lbState.tooltipText && !lbState.isShattered && (
          <div
            key={lbState.clickCount}
            className={`${styles.telemetryTooltip} bg-[#F5F0E6] text-[#1C1C1E] border border-[#1C1C1E] shadow-[0_2px_0_#1C1C1E] rounded-[4px] text-xs font-mono`}
            role="status"
          >
            {lbState.tooltipText}
          </div>
        )}
      </div>
    </BlueprintReveal>
  );
}

const FG_SPRING = { stiffness: 140, damping: 28, mass: 0.25 } as const;

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const rawHeaderY = useTransform(scrollY, [0, 360], [0, -20]);
  const rawBodyY = useTransform(scrollY, [0, 360], [0, -12]);
  const headerY = useSpring(rawHeaderY, FG_SPRING);
  const bodyY = useSpring(rawBodyY, FG_SPRING);

  const [pressedKey, setPressedKey] = useState<'c' | 'r' | null>(null);
  const pressTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const triggerKeyPress = (key: 'c' | 'r') => {
      setPressedKey(key);
      if (pressTimerRef.current !== null) {
        window.clearTimeout(pressTimerRef.current);
      }
      pressTimerRef.current = window.setTimeout(() => {
        setPressedKey(null);
        pressTimerRef.current = null;
      }, 180);
    };

    const onKeyDown = (e: KeyboardEvent) => {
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

      const key = e.key.toLowerCase();
      if (key === 'c') {
        triggerKeyPress('c');
      } else if (key === 'r') {
        e.preventDefault();
        triggerKeyPress('r');
        playKeycap();
        window.open(RESUME_URL, '_blank', 'noopener,noreferrer');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (pressTimerRef.current !== null) {
        window.clearTimeout(pressTimerRef.current);
      }
    };
  }, []);

  return (
    <section id="about" className={styles.introSection} aria-label="Introduction">
      <BlueprintReveal rx={10} inset={10} outlineOnly>
        {/* Header: Identity Bar (Band 1) */}
        <motion.div
          style={{
            position: 'relative',
            zIndex: 10,
            willChange: 'transform',
            y: prefersReducedMotion ? 0 : headerY,
          }}
        >
          <HeroBeat delay={0}>
          <header className={styles.headerBlock}>
            <div className={styles.profileInfo}>
              <HeroBeat delay={0.06} scaleFrom={0.97}>
                <ParallaxVoxel>
                  <div className={styles.avatarWrapper}>
                    <Image
                      src={profileData.avatar}
                      alt={profileData.name}
                      width={52}
                      height={52}
                      priority
                      className={styles.avatarImage}
                    />
                  </div>
                </ParallaxVoxel>
              </HeroBeat>

              <BlueprintReveal rx={6} inset={4} outlineOnly inline>
                <div className={styles.headerMeta}>
                  <BlurTextReveal stagger={0}>
                    <h1 className={styles.name}>{profileData.name}</h1>
                  </BlurTextReveal>
                  <BlurTextReveal stagger={1}>
                    <p className={styles.subtitle}>
                      {profileData.role} · {profileData.location}
                    </p>
                  </BlurTextReveal>
                </div>
              </BlueprintReveal>
            </div>

            {/* Live Studio Telemetry Pill */}
            <LiveTelemetryPill />
          </header>
        </HeroBeat>
        </motion.div>

        {/* Body Paragraphs */}
        <motion.div
          className={styles.bodyContent}
          style={{
            position: 'relative',
            zIndex: 10,
            willChange: 'transform',
            y: prefersReducedMotion ? 0 : bodyY,
          }}
        >
          <HeroBeat delay={0.06}>
            <p className={`text-body ${styles.aboutParagraph}`}>
              I&apos;m a{' '}
              <span className={styles.bioHighlight}>UI/UX designer</span> with{' '}
              <span className={styles.bioHighlight}>2.5+ years</span> of
              experience designing{' '}
              <span className={styles.bioHighlight}>websites</span>,{' '}
              <span className={styles.bioHighlight}>mobile apps</span>, and{' '}
              <span className={styles.bioHighlight}>dashboards</span>. Grounded
              in computer science, I focus on structured layouts and{' '}
              <span className={styles.bioHighlight}>
                tactile micro-interactions
              </span>{' '}
              that make complex workflows feel simple.
            </p>
          </HeroBeat>

          {/* Collaboration CTA Section with Tactile Keycap Buttons (Band 3) */}
          <HeroBeat delay={0.12} className={styles.collaborateSection}>
            <BlueprintReveal rx={6} inset={4} stagger={3}>
              <p className={styles.collaborateHeading}>
                Want to collaborate? Feel free to get in touch!
              </p>
            </BlueprintReveal>

            <div className={styles.collaborateActions}>
              <BlueprintReveal rx={6} inset={1} stagger={4} inline>
                <Magnetic strength={3}>
                  <a
                    href={`mailto:${profileData.email}`}
                    className={`btn-voxel-primary ${pressedKey === 'c' ? styles.keyPressed : ''}`}
                    onPointerDown={() => playKeycap()}
                    onClick={() => {
                      playVoxelTap();
                      if (typeof navigator !== 'undefined' && navigator.clipboard) {
                        void navigator.clipboard.writeText(profileData.email).catch(() => {});
                      }
                      showVoxelToast('Email copied · Opening mail...', 2800);
                    }}
                  >
                    <span>Let&apos;s connect</span>
                    <kbd className={styles.kbdDark} aria-hidden="true">
                      C
                    </kbd>
                  </a>
                </Magnetic>
              </BlueprintReveal>

              <BlueprintReveal rx={6} inset={1} stagger={5} inline>
                <Magnetic strength={3}>
                  <VoxelButton
                    variant="secondary"
                    href={RESUME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={pressedKey === 'r' ? styles.keyPressed : undefined}
                  >
                    <span>View resume</span>
                    <kbd className={styles.kbdLight} aria-hidden="true">
                      R
                    </kbd>
                  </VoxelButton>
                </Magnetic>
              </BlueprintReveal>
            </div>
          </HeroBeat>
        </motion.div>
      </BlueprintReveal>
    </section>
  );
}
