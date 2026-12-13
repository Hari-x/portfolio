'use client';

import React from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

const STAGGER_VARIANTS: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.03,
      delayChildren: 0,
    },
  },
};

export interface EditorialStaggerProps {
  children: React.ReactNode;
  className?: string;
}

export function EditorialStagger({ children, className }: EditorialStaggerProps) {
  return (
    <motion.div
      variants={STAGGER_VARIANTS}
      initial="hidden"
      animate="visible"
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface EditorialItemProps {
  children: React.ReactNode;
  blur?: boolean;
  className?: string;
}

export function EditorialItem({
  children,
  className,
}: EditorialItemProps) {
  const prefersReducedMotion = useReducedMotion();

  const variants: Variants = prefersReducedMotion
    ? {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { duration: 0.15, ease: 'easeOut' },
        },
      }
    : {
        hidden: { opacity: 0, y: 8 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.24, ease: EDITORIAL_EASE },
        },
      };

  return (
    <motion.div
      variants={variants}
      className={className}
      style={{
        willChange: prefersReducedMotion ? 'opacity' : 'transform, opacity',
      }}
    >
      {children}
    </motion.div>
  );
}
