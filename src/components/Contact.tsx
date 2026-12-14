'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  IconBrandBehance,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconMail,
  IconSend,
} from '@tabler/icons-react';
import { profileData } from '@/data/profile';
import { playVoxelTap } from '@/lib/voxelSound';
import { showVoxelToast } from '@/lib/voxelToast';
import { useSound } from '@/components/SoundContext';
import { BlueprintDivider } from './MotionPrimitives';
import Magnetic from './Magnetic';
import MorphCopyButton from './MorphCopyButton';
import styles from './Contact.module.css';

const FG_SPRING = { stiffness: 140, damping: 28, mass: 0.25 } as const;
const BG_SPRING = { stiffness: 120, damping: 26, mass: 0.3 } as const;
const DRIFT_SPRING = { stiffness: 100, damping: 24, mass: 0.4 } as const;

export default function Contact() {
  const { playWoodClick, playKeycap } = useSound();
  const prefersReducedMotion = useReducedMotion();
  const footerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });

  const rawFgY = useTransform(scrollYProgress, [0, 1], [18, 0]);
  const fgY = useSpring(rawFgY, FG_SPRING);

  const rawBgY = useTransform(scrollYProgress, [0, 1], [-45, 0]);
  const bgY = useSpring(rawBgY, BG_SPRING);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.06, 1]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const driftX = useSpring(mouseX, DRIFT_SPRING);
  const driftY = useSpring(mouseY, DRIFT_SPRING);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !footerRef.current) return;
    if (
      typeof window === 'undefined' ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }

    const rect = footerRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(-nx * 24);
    mouseY.set(-ny * 10);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleBackToSky = () => {
    playKeycap();
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={styles.footerRoot}
      aria-label="Contact Information"
    >
      {/* Foreground Centered Column */}
      <div className={styles.footerColumn}>
        <BlueprintDivider flushTop />

        <motion.div
          className={styles.foregroundStack}
          style={{ y: prefersReducedMotion ? 0 : fgY }}
        >
          <span className={styles.eyebrow}>CONTACT · TRIVANDRUM</span>

          <h2 className={styles.contactHeadline}>
            Have a project in mind or looking for a product-minded designer? 👋
          </h2>

          {/* Primary & Morph Copy Actions */}
          <div className={styles.contactActions}>
            <Magnetic strength={3}>
              <a
                href={`mailto:${profileData.email}`}
                className="btn-voxel-primary"
                onPointerDown={() => playKeycap()}
                onClick={() => {
                  playVoxelTap();
                  if (typeof navigator !== 'undefined' && navigator.clipboard) {
                    void navigator.clipboard.writeText(profileData.email).catch(() => {});
                  }
                  showVoxelToast('Email copied · Opening mail...', 2800);
                }}
              >
                <IconMail size={16} stroke={1.9} aria-hidden="true" />
                <span>Get in touch</span>
                <kbd className={styles.kbdDark} aria-hidden="true">
                  C
                </kbd>
              </a>
            </Magnetic>

            <Magnetic strength={3}>
              <MorphCopyButton className={styles.copyIconBtn} />
            </Magnetic>
          </div>

          {/* Clean Social Links */}
          <div className={styles.socialLinksRow}>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialTextLink}
              onClick={() => playWoodClick()}
            >
              <IconBrandLinkedin size={14} stroke={1.8} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            <span className={styles.socialSep} aria-hidden="true">
              ·
            </span>

            <a
              href={profileData.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialTextLink}
              onClick={() => playWoodClick()}
            >
              <IconBrandInstagram size={14} stroke={1.8} aria-hidden="true" />
              <span>Instagram</span>
            </a>

            <span className={styles.socialSep} aria-hidden="true">
              ·
            </span>

            <a
              href={profileData.behance}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialTextLink}
              onClick={() => playWoodClick()}
            >
              <IconBrandBehance size={14} stroke={1.8} aria-hidden="true" />
              <span>Behance</span>
            </a>
          </div>

          {/* Minimal Divider & Copyright */}
          <div className={styles.bottomBar}>
            <span className={styles.copyright}>
              © 2026 Harikrishnan S · Built with Next.js
            </span>
          </div>
        </motion.div>
      </div>

      {/* Full-Bleed Voxel Horizon Footer Backdrop */}
      <div className={styles.horizonBackdrop} aria-hidden="true">
        <div className={styles.horizonFade} />
        <motion.div
          className={styles.horizonParallaxLayer}
          style={{
            y: prefersReducedMotion ? 0 : bgY,
            scale: prefersReducedMotion ? 1 : bgScale,
          }}
        >
          <motion.div
            className={styles.horizonDriftLayer}
            style={{
              x: prefersReducedMotion ? 0 : driftX,
              y: prefersReducedMotion ? 0 : driftY,
            }}
          >
            <Image
              src="/media/voxel-footer-horizon.webp"
              alt=""
              fill
              quality={100}
              sizes="100vw"
              className={styles.horizonImage}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Back to Sky Button */}
      <motion.button
        type="button"
        onClick={handleBackToSky}
        className={styles.backToSkyBtn}
        whileHover={prefersReducedMotion ? undefined : { y: -2 }}
        transition={{ type: 'spring', stiffness: 360, damping: 24 }}
        aria-label="Scroll back to top"
      >
        <IconSend
          size={13}
          stroke={2}
          className={styles.backToSkyIcon}
          aria-hidden="true"
        />
        <span>Back to sky</span>
      </motion.button>
    </footer>
  );
}
