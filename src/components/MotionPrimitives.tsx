'use client';

import React from 'react';
import { motion, MotionConfig } from 'framer-motion';
export { default as BlueprintDivider } from './SectionDivider';

export const ARCH_EASE = [0.2, 0, 0, 1] as const;
export const VIEWPORT_ONCE = { once: true, amount: 0.15 } as const;

export function MotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface HeroBeatProps {
  children: React.ReactNode;
  delay?: number;
  scaleFrom?: number;
  className?: string;
}

export function HeroBeat({
  children,
  delay = 0,
  scaleFrom = 1,
  className,
}: HeroBeatProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 8, scale: scaleFrom }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.28, delay, ease: ARCH_EASE }}
    >
      {children}
    </motion.div>
  );
}

interface RevealHeadingProps {
  children: React.ReactNode;
  className?: string;
}

export function RevealHeading({ children, className }: RevealHeadingProps) {
  return (
    <div style={{ overflow: 'hidden' }} className={className}>
      <motion.div
        initial={{ y: 12, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.32, ease: ARCH_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface StaggerGroupProps {
  children: React.ReactNode;
  stagger?: number;
  className?: string;
}

export function StaggerGroup({
  children,
  stagger = 0.06,
  className,
}: StaggerGroupProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export type StaggerItemVariant = 'card' | 'tile' | 'role';

interface StaggerItemProps {
  children: React.ReactNode;
  variant?: StaggerItemVariant;
  className?: string;
}

const ITEM_VARIANTS = {
  card: {
    hidden: { opacity: 0, y: 12, scale: 0.985 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.35, ease: ARCH_EASE },
    },
  },
  tile: {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.28, ease: ARCH_EASE },
    },
  },
  role: {
    hidden: { opacity: 0, x: -6 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.3, ease: ARCH_EASE },
    },
  },
};

export function StaggerItem({
  children,
  variant = 'card',
  className,
}: StaggerItemProps) {
  return (
    <motion.div className={className} variants={ITEM_VARIANTS[variant]}>
      {children}
    </motion.div>
  );
}

interface GroundedSettleProps {
  children: React.ReactNode;
  className?: string;
}

export function GroundedSettle({ children, className }: GroundedSettleProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.32, ease: ARCH_EASE }}
    >
      {children}
    </motion.div>
  );
}
