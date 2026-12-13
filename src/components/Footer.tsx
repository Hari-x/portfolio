'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { BlueprintReveal } from './BlueprintContainer';
import styles from './Footer.module.css';

export default function Footer() {
  const pathname = usePathname();

  if (pathname === '/' || pathname?.startsWith('/work/')) {
    return null;
  }

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.footerContainer}>
        <span className={styles.voxelMarkerLeft} aria-hidden="true" />
        <span className={styles.voxelMarkerRight} aria-hidden="true" />
        <BlueprintReveal rx={6} inset={4} stagger={8} inline>
          <div className={styles.copyright}>
            © 2026 harikrishnan.com
          </div>
        </BlueprintReveal>

        <BlueprintReveal rx={6} inset={4} stagger={9} inline>
          <p className={styles.craftSignature}>
            <span>Designed in </span>
            <span className={styles.craftHighlight}>
              Figma
            </span>
            <span className={styles.interpunct} aria-hidden="true">
              {' '}·{' '}
            </span>
            <span>Built with </span>
            <span className={styles.craftHighlight}>
              Antigravity
            </span>
          </p>
        </BlueprintReveal>
      </div>
    </footer>
  );
}
