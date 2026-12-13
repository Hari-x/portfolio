import React from 'react';
import { Link } from 'next-view-transitions';
import { IconArrowRight } from '@tabler/icons-react';
import { Project, getProjectBySlug } from '@/data/projects';
import VoxelButton from '@/components/ui/VoxelButton';
import { BlueprintReveal, BlurTextReveal } from './BlueprintContainer';
import styles from './NextProject.module.css';

interface NextProjectProps {
  currentProject: Project;
}

export default function NextProject({ currentProject }: NextProjectProps) {
  const nextProject = getProjectBySlug(currentProject.nextSlug);

  if (!nextProject) return null;

  return (
    <section className={styles.section} aria-label="Next Case Study">
      <div className={styles.innerContainer}>
        {/* Preview Card */}
        <BlueprintReveal rx={14} inset={0} outlineOnly>
          <Link href={`/work/${nextProject.slug}`} className={styles.nextCard}>
            <BlurTextReveal stagger={6}>
              <span className={styles.eyebrow}>NEXT CASE STUDY</span>
            </BlurTextReveal>
            <BlurTextReveal stagger={7}>
              <div className={styles.headingRow}>
                <h2 className={styles.title}>{nextProject.title}</h2>
                <IconArrowRight size={20} stroke={2} className={styles.arrow} aria-hidden="true" />
              </div>
            </BlurTextReveal>
            <BlurTextReveal stagger={8}>
              <p className={styles.tagline}>{nextProject.tagline}</p>
            </BlurTextReveal>
          </Link>
        </BlueprintReveal>

        {/* Clean Bottom Keycap Navigation Bar */}
        <div className={styles.bottomNavBar}>
          <VoxelButton variant="secondary" href="/work">
            <span>← All projects</span>
          </VoxelButton>

          <VoxelButton variant="primary" href={`/work/${nextProject.slug}`}>
            <span>Next project →</span>
          </VoxelButton>
        </div>
      </div>
    </section>
  );
}
