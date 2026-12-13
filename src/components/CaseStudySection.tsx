import React from 'react';
import { BlueprintReveal, BlurTextReveal } from './BlueprintContainer';
import styles from './CaseStudySection.module.css';

interface CaseStudySectionProps {
  eyebrow: string;
  heading: string;
  children: React.ReactNode;
  id?: string;
}

export default function CaseStudySection({
  eyebrow,
  heading,
  children,
  id
}: CaseStudySectionProps) {
  return (
    <section id={id} className={styles.section}>
      <div className={styles.innerContainer}>
        <span className={styles.voxelMarkerLeft} aria-hidden="true" />
        <span className={styles.voxelMarkerRight} aria-hidden="true" />
        <BlueprintReveal rx={10} inset={10} outlineOnly>
          <div className={styles.sectionGrid}>
            <BlueprintReveal rx={6} inset={4} outlineOnly>
              <div className={styles.headingCol}>
                <BlurTextReveal stagger={2}>
                  <span className={styles.sectionEyebrow}>
                    <span className={styles.eyebrowSquare} aria-hidden="true" />
                    <span>{eyebrow}</span>
                  </span>
                </BlurTextReveal>
                <BlurTextReveal stagger={3}>
                  <h2 className={styles.sectionHeading}>{heading}</h2>
                </BlurTextReveal>
              </div>
            </BlueprintReveal>
            <div className={styles.bodyCol}>{children}</div>
          </div>
        </BlueprintReveal>
      </div>
    </section>
  );
}
