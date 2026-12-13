'use client';

import React, { useState } from 'react';
import { Link } from 'next-view-transitions';
import { IconArrowUpRight } from '@tabler/icons-react';
import { projects, Project } from '@/data/projects';
import { playVoxelTap } from '@/lib/voxelSound';
import ProjectMockup from './ProjectMockup';
import { BlueprintReveal, BlurTextReveal } from './BlueprintContainer';
import { RevealHeading, StaggerGroup, StaggerItem } from './MotionPrimitives';
import styles from './ProjectGrid.module.css';

const PROJECT_META_TAGS: Record<string, string> = {
  'stark-communications': 'WEB REDESIGN',
  'qleap-revamp': 'WEB PLATFORM',
  'secure-track': 'WEB EXPERIENCE',
  'zybo-erp': 'ERP SYSTEM',
};

interface FlagshipProjectCardProps {
  project: Project;
  index: number;
}

function FlagshipProjectCard({ project, index }: FlagshipProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const formattedIndex = String(index + 1).padStart(2, '0');
  const categoryShort =
    PROJECT_META_TAGS[project.slug] ||
    (project.category.split('·')[1] || project.category).trim().toUpperCase();

  return (
    <Link
      href={`/work/${project.slug}`}
      prefetch={true}
      className={styles.flagshipCard}
      onClick={() => {
        playVoxelTap();
        try {
          sessionStorage.setItem('workNavOrigin', 'home');
        } catch {
          // Ignore storage errors
        }
      }}
    >
      {/* Framed Studio Card Surface with Hover Lift & View case study Pill */}
      <BlueprintReveal rx={14} inset={0} stagger={3 + index}>
        <div
          className={styles.cardVisualFrame}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className={styles.thumbnailZoomWrap}>
            <ProjectMockup slug={project.slug} isHovered={isHovered} />
          </div>

          {/* Floating View case study Pill in Bottom-Right Corner on Hover */}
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

      {/* Monospace Metadata Line + Title & Subtitle */}
      <BlueprintReveal rx={6} inset={4} outlineOnly>
        <div className={styles.cardMeta}>
          <BlurTextReveal stagger={4 + index}>
            <span className={styles.projectMetaLine}>
              <span>{formattedIndex}</span>
              <span className={styles.voxelDot3} aria-hidden="true" />
              <span>{categoryShort}</span>
              <span className={styles.voxelDot3} aria-hidden="true" />
              <span>{project.year}</span>
            </span>
          </BlurTextReveal>
          <BlurTextReveal stagger={4.5 + index}>
            <div className={styles.titleRow}>
              <h3 className={styles.cardTitle}>{project.title}</h3>
            </div>
          </BlurTextReveal>
          <BlurTextReveal stagger={5 + index}>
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

export function ComingSoonProjectCard() {
  return (
    <a
      href="#contact"
      className={styles.comingSoonCard}
      onClick={() => playVoxelTap()}
    >
      <BlueprintReveal rx={14} inset={0} stagger={6}>
        <div className={styles.comingSoonFrame}>
          <div className={styles.comingSoonStatus}>
            <span className={styles.comingSoonDot} aria-hidden="true" />
            <span className={styles.comingSoonEyebrow}>IN THE WORKS</span>
          </div>
          <h3 className={styles.comingSoonTitle}>More projects coming soon</h3>
          <p className={styles.comingSoonSubtitle}>
            New case studies are currently being documented.
          </p>
        </div>
      </BlueprintReveal>

      <BlueprintReveal rx={6} inset={4} outlineOnly>
        <div className={styles.cardMeta}>
          <span className={styles.projectMetaLine}>
            <span>04</span>
            <span className={styles.voxelDot3} aria-hidden="true" />
            <span>ARCHIVE</span>
            <span className={styles.voxelDot3} aria-hidden="true" />
            <span>2026</span>
          </span>
          <span className={styles.comingSoonLink}>
            <span>Request private work</span>
            <IconArrowUpRight size={13} stroke={1.8} aria-hidden="true" />
          </span>
        </div>
      </BlueprintReveal>
    </a>
  );
}

export default function ProjectGrid() {
  return (
    <section id="projects" className={styles.section} aria-label="Projects">
      <BlueprintReveal rx={10} inset={10} outlineOnly>
        {/* Header Row: Title & View all works */}
        <BlueprintReveal rx={6} inset={4} outlineOnly>
          <div className={styles.headerRow}>
            <RevealHeading>
              <h2 className={styles.heading}>Projects</h2>
            </RevealHeading>
            <Link href="/work" prefetch={true} className={styles.headerActionLink}>
              <span>View all works</span>
              <IconArrowUpRight
                size={13}
                stroke={2}
                className={styles.headerActionIcon}
                aria-hidden="true"
              />
            </Link>
          </div>
        </BlueprintReveal>

        {/* 2x2 Grid: 3 Featured Projects + 1 Coming Soon Placeholder */}
        <StaggerGroup stagger={0.06} className={styles.flagshipList}>
          {projects.slice(0, 3).map((project, idx) => (
            <StaggerItem key={project.slug} variant="card">
              <FlagshipProjectCard project={project} index={idx} />
            </StaggerItem>
          ))}
          <StaggerItem variant="card">
            <ComingSoonProjectCard />
          </StaggerItem>
        </StaggerGroup>
      </BlueprintReveal>
    </section>
  );
}
