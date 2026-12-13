'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import pageStyles from '@/app/page.module.css';

const ARCH_EASE = [0.2, 0, 0, 1] as const;
const VIEWPORT_ONCE = { once: true, amount: 0.15 } as const;

function CrosshairSvg() {
  return (
    <svg
      width="9"
      height="9"
      viewBox="0 0 9 9"
      fill="none"
      aria-hidden="true"
      style={{ display: 'block' }}
    >
      <path
        d="M4.5 0V9M0 4.5H9"
        stroke="currentColor"
        strokeWidth="1"
        shapeRendering="crispEdges"
      />
    </svg>
  );
}

export default function SectionDivider({
  flushTop = false,
  flushBottom = false,
}: {
  flushTop?: boolean;
  flushBottom?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className={pageStyles.railDivider}
      style={{
        borderTop: 'none',
        ...(flushTop ? { marginTop: 0 } : {}),
        ...(flushBottom ? { marginBottom: 0 } : {}),
      }}
      aria-hidden="true"
    >
      <motion.div
        initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: 0.4, ease: ARCH_EASE }
        }
        style={{
          width: '100%',
          height: '1px',
          backgroundColor: 'rgba(229, 229, 229, 0.8)',
          transformOrigin: 'left center',
        }}
      />
      <motion.span
        className={`${pageStyles.railCrosshair} ${pageStyles.railCrosshairLeft}`}
        initial={prefersReducedMotion ? { scale: 1 } : { scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: 0.18, delay: 0.22, ease: ARCH_EASE }
        }
      >
        <CrosshairSvg />
      </motion.span>
      <motion.span
        className={`${pageStyles.railCrosshair} ${pageStyles.railCrosshairRight}`}
        initial={prefersReducedMotion ? { scale: 1 } : { scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: 0.18, delay: 0.22, ease: ARCH_EASE }
        }
      >
        <CrosshairSvg />
      </motion.span>
    </div>
  );
}
