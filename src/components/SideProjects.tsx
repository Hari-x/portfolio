'use client';

import React, { useState, useEffect, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'next-view-transitions';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { IconArrowUpRight, IconX } from '@tabler/icons-react';
import { sideProjects, SideProject } from '@/data/sideProjects';
import { playVoxelTap } from '@/lib/voxelSound';
import { BlueprintReveal } from './BlueprintContainer';
import { RevealHeading, StaggerGroup, StaggerItem } from './MotionPrimitives';
import styles from './SideProjects.module.css';

interface BentoTileProps {
  project: SideProject;
  index: number;
  spanClass: string;
  onSelect: () => void;
}

function BentoTile({ project, index, spanClass, onSelect }: BentoTileProps) {
  return (
    <div
      className={`${styles.bentoTile} ${spanClass}`}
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
      aria-label={project.title}
    >
      <BlueprintReveal rx={12} inset={0} stagger={4 + index}>
        <div className={styles.tileVisualFrame}>
          {project.image && (
            <div className={styles.posterImageWrapper}>
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 640px) 100vw, 380px"
                className={styles.posterImage}
              />
            </div>
          )}

          {/* Floating View concept Pill in Bottom-Right Corner on Hover */}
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
    </div>
  );
}

const emptySubscribe = () => () => {};

export default function SideProjects() {
  const [selectedProject, setSelectedProject] = useState<SideProject | null>(null);
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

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

  // 4 Visual Concept Tiles in the 12-col Asymmetric Bento Grid:
  // Row 1: Tile 0 (Wide 7 cols: UI CONCEPT) + Tile 1 (Compact 5 cols: INTERACTION)
  // Row 2: Tile 2 (Compact 5 cols: VISUAL) + Tile 3 (Wide 7 cols: VISUAL)
  const tile0 = sideProjects[0];
  const tile1 = sideProjects[1];
  const tile2 = sideProjects[2];
  const tile3 = sideProjects[3] || sideProjects[2];

  return (
    <section id="playground" className={styles.section} aria-label="Playground">
      <BlueprintReveal rx={10} inset={10} outlineOnly>
        <BlueprintReveal rx={6} inset={4} outlineOnly>
          <div className={styles.headerRow}>
            <RevealHeading>
              <h2 className={styles.heading}>Playground</h2>
            </RevealHeading>
            <Link href="/playground" className={styles.headerActionLink}>
              <span>View all experiments</span>
              <IconArrowUpRight
                size={13}
                stroke={2}
                className={styles.headerActionIcon}
                aria-hidden="true"
              />
            </Link>
          </div>
        </BlueprintReveal>

        {/* Asymmetric 12-Column Tactile Bento Grid */}
        <StaggerGroup stagger={0.045} className={styles.bentoGrid}>
          {tile0 && (
            <StaggerItem variant="tile" className={styles.bentoSpanWide}>
              <BentoTile
                project={tile0}
                index={0}
                spanClass=""
                onSelect={() => setSelectedProject(tile0)}
              />
            </StaggerItem>
          )}

          {tile1 && (
            <StaggerItem variant="tile" className={styles.bentoSpanCompact}>
              <BentoTile
                project={tile1}
                index={1}
                spanClass=""
                onSelect={() => setSelectedProject(tile1)}
              />
            </StaggerItem>
          )}

          {tile2 && (
            <StaggerItem variant="tile" className={styles.bentoSpanCompact}>
              <BentoTile
                project={tile2}
                index={2}
                spanClass=""
                onSelect={() => setSelectedProject(tile2)}
              />
            </StaggerItem>
          )}

          {tile3 && (
            <StaggerItem variant="tile" className={styles.bentoSpanWide}>
              <BentoTile
                project={tile3}
                index={3}
                spanClass=""
                onSelect={() => setSelectedProject(tile3)}
              />
            </StaggerItem>
          )}
        </StaggerGroup>
      </BlueprintReveal>

      {isMounted &&
        createPortal(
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
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
