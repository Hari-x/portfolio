'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { IconArrowUpRight, IconX } from '@tabler/icons-react';
import { sideProjects, SideProject } from '@/data/sideProjects';
import { playVoxelTap } from '@/lib/voxelSound';
import PageShell from '@/components/PageShell';
import SectionDivider from '@/components/SectionDivider';
import { BlueprintReveal, BlurTextReveal } from '@/components/BlueprintContainer';
import styles from './playground.module.css';

interface PlaygroundListItemProps {
  project: SideProject;
  index: number;
  spanClass: string;
  onSelect: () => void;
}

function PlaygroundListItem({
  project,
  index,
  spanClass,
  onSelect,
}: PlaygroundListItemProps) {
  const formattedIndex = String(index + 1).padStart(2, '0');
  const categoryLabel = (project.category || 'EXPERIMENT').toUpperCase();

  return (
    <div
      className={`${styles.cardItem} ${spanClass}`}
      onClick={() => {
        playVoxelTap();
        onSelect();
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          playVoxelTap();
          onSelect();
        }
      }}
      aria-label={`View ${project.title}`}
    >
      <BlueprintReveal rx={14} inset={0} stagger={2 + index}>
        <div className={styles.cardVisualFrame}>
          {project.image && (
            <div className={styles.imageWrapper}>
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 640px) 100vw, 600px"
                priority={index < 2}
                className={styles.cardImage}
              />
            </div>
          )}

          <span className={styles.viewCasePill} aria-hidden="true">
            <span>View concept</span>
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
          <BlurTextReveal stagger={2.5 + index}>
            <span className={styles.cardMetaLine}>
              <span>{formattedIndex}</span>
              <span className={styles.voxelDot3} aria-hidden="true" />
              <span>{categoryLabel}</span>
            </span>
          </BlurTextReveal>
          <BlurTextReveal stagger={3 + index}>
            <h2 className={styles.cardTitle}>{project.title}</h2>
          </BlurTextReveal>
        </div>
      </BlueprintReveal>
    </div>
  );
}

export default function PlaygroundPage() {
  const [selectedProject, setSelectedProject] = useState<SideProject | null>(null);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <PageShell
      backHref="/"
      backLabel="← Back to home"
      breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Playground' }]}
    >
      <BlueprintReveal rx={10} inset={10} outlineOnly>
        <BlueprintReveal rx={8} inset={4} stagger={2}>
          <h1 className={styles.headline}>Playground</h1>
        </BlueprintReveal>

        <BlueprintReveal rx={6} inset={4} stagger={3}>
          <p className={styles.description}>
            A mix of random things I create for fun, from UI concepts and
            posters to little design experiments and ideas.
          </p>
        </BlueprintReveal>

        <SectionDivider />

        {/* 12-Column Asymmetric Bento Box Grid of All Playground Cards */}
        <div className={styles.bentoGrid}>
          {sideProjects.map((project, idx) => {
            const isWide = idx % 4 === 0 || idx % 4 === 3;
            return (
              <PlaygroundListItem
                key={project.slug}
                project={project}
                index={idx}
                spanClass={
                  isWide ? styles.bentoSpanWide : styles.bentoSpanCompact
                }
                onSelect={() => setSelectedProject(project)}
              />
            );
          })}
        </div>
      </BlueprintReveal>

      {/* Enlarged Image Lightbox Popup */}
      <AnimatePresence>
        {selectedProject && selectedProject.image && (
          <motion.div
            className={styles.lightboxOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            <button
              type="button"
              className={styles.lightboxCloseBtn}
              onClick={() => setSelectedProject(null)}
              aria-label="Close image popup"
            >
              <IconX size={20} stroke={2} />
            </button>

            <motion.div
              className={styles.lightboxContent}
              initial={{ opacity: 0, scale: 0.9, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 8 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className={styles.lightboxImg}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageShell>
  );
}
