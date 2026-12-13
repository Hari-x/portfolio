'use client';

import React, { useState } from 'react';
import { Link } from 'next-view-transitions';
import { IconArrowUpRight } from '@tabler/icons-react';
import { projects, Project } from '@/data/projects';
import { playVoxelTap } from '@/lib/voxelSound';
import PageShell from '@/components/PageShell';
import SectionDivider from '@/components/SectionDivider';
import ProjectMockup from '@/components/ProjectMockup';
import { ComingSoonProjectCard } from '@/components/ProjectGrid';
import { BlueprintReveal, BlurTextReveal } from '@/components/BlueprintContainer';
import styles from './work.module.css';

const PROJECT_META_TAGS: Record<string, string> = {
  'stark-communications': 'WEB REDESIGN',
  'qleap-revamp': 'WEB PLATFORM',
  'secure-track': 'WEB EXPERIENCE',
  'zybo-erp': 'ERP SYSTEM',
};

interface WorkGridCardProps {
  project: Project;
  index: number;
}

function WorkGridCard({ project, index }: WorkGridCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const formattedIndex = String(index + 1).padStart(2, '0');
  const categoryShort =
    PROJECT_META_TAGS[project.slug] ||
    (project.category.split('·')[1] || project.category).trim().toUpperCase();

  return (
    <Link
      href={`/work/${project.slug}`}
      prefetch={true}
      className={styles.cardItem}
      onClick={() => {
        playVoxelTap();
        try {
          sessionStorage.setItem('workNavOrigin', 'works');
        } catch {
          // Ignore storage errors
        }
      }}
    >
      <BlueprintReveal rx={14} inset={0} stagger={2 + index}>
        <div
          className={styles.cardVisualFrame}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className={styles.thumbnailZoomWrap}>
            <ProjectMockup slug={project.slug} isHovered={isHovered} />
          </div>

          <span className={styles.viewCasePill} aria-hidden="true">
            <span>View case study</span>
            <IconArrowUpRight
              size={12}
              stroke={2}
              className={styles.viewCaseIcon}
            />
          </span>
        </div>
      </BlueprintReveal>

      <BlueprintReveal rx={6} inset={4} outlineOnly>
        <div className={styles.cardMeta}>
          <BlurTextReveal stagger={2.8 + index}>
            <span className={styles.projectMetaLine}>
              <span>{formattedIndex}</span>
              <span className={styles.voxelDot3} aria-hidden="true" />
              <span>{categoryShort}</span>
              <span className={styles.voxelDot3} aria-hidden="true" />
              <span>{project.year}</span>
            </span>
          </BlurTextReveal>
          <BlurTextReveal stagger={3 + index}>
            <h2 className={styles.cardTitle}>{project.title}</h2>
          </BlurTextReveal>
          <BlurTextReveal stagger={4 + index}>
            <p className={styles.cardSubtitle}>{project.tagline}</p>
          </BlurTextReveal>
          {project.cardTags && project.cardTags.length > 0 && (
            <div className={styles.cardTagsRow}>
              {project.cardTags.map((tag) => (
                <span key={tag} className={styles.cardTagChip}>
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </BlueprintReveal>
    </Link>
  );
}

export default function AllWorksPage() {
  return (
    <PageShell
      backHref="/"
      backLabel="← Back to home"
      breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Projects' }]}
    >
      <BlueprintReveal rx={10} inset={10} outlineOnly>
        <BlueprintReveal rx={8} inset={4} stagger={2}>
          <h1 className={styles.headline}>Selected Works</h1>
        </BlueprintReveal>

        <BlueprintReveal rx={6} inset={4} stagger={3}>
          <p className={styles.description}>
            Here are some of the projects I&apos;ve worked on, each with its own
            ideas, challenges, and design solutions.
          </p>
        </BlueprintReveal>

        <SectionDivider />

        <div className={styles.twoColumnGrid}>
          {projects.slice(0, 3).map((project, idx) => (
            <WorkGridCard key={project.slug} project={project} index={idx} />
          ))}
          <ComingSoonProjectCard />
        </div>
      </BlueprintReveal>
    </PageShell>
  );
}
