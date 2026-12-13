'use client';

import React, { useState } from 'react';
import {
  IconBriefcase,
  IconSchool,
  IconMapPin,
  IconChevronDown,
  IconArrowUpRight,
} from '@tabler/icons-react';
import { experiences, ExperienceItem } from '@/data/experience';
import { playVoxelTap } from '@/lib/voxelSound';
import { BlueprintReveal, BlurTextReveal } from './BlueprintContainer';
import { RevealHeading, StaggerGroup, StaggerItem } from './MotionPrimitives';
import styles from './Experience.module.css';

interface ExperienceRowProps {
  item: ExperienceItem;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}

function ExperienceRow({ item, index, isExpanded, onToggle }: ExperienceRowProps) {
  const JobIcon = item.type.toLowerCase().includes('intern') ? IconSchool : IconBriefcase;
  const baseStagger = 4 + index;
  const isCurrentRole = index === 0 || item.period.toLowerCase().includes('present');
  const isNodeActive = isCurrentRole || isExpanded;

  return (
    <BlueprintReveal rx={8} inset={2} outlineOnly>
      <div className={styles.experienceItem}>
        {/* 8px x 8px Square Voxel Timeline Node */}
        <span
          className={`${styles.timelineVoxelNode} ${
            isNodeActive ? styles.timelineVoxelNodeActive : styles.timelineVoxelNodeHollow
          } ${isExpanded ? styles.timelineVoxelNodeOpenPop : ''}`}
          aria-hidden="true"
        />

        {/* Header Trigger */}
        <button
          type="button"
          className={styles.rowTrigger}
          onClick={() => {
            playVoxelTap();
            onToggle();
          }}
          aria-expanded={isExpanded}
          aria-controls={`exp-content-${item.id}`}
          id={`exp-header-${item.id}`}
        >
          {/* Content Column: Title row + Short Description + Meta row */}
          <div className={styles.mainContent}>
            <BlurTextReveal stagger={baseStagger}>
              <div className={styles.titleRow}>
                <div className={styles.titleLeft}>
                  <span className={styles.roleTitle}>{item.role}</span>
                  <span className={styles.voxelDot3} aria-hidden="true" />
                  <a
                    href={item.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.companyLink}
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                    title={item.linkLabel || `Visit ${item.company}`}
                  >
                    {item.company}
                  </a>
                </div>
                <span className={styles.periodBadge}>{item.period}</span>
              </div>
            </BlurTextReveal>

            <BlurTextReveal stagger={baseStagger + 1}>
              <p className={styles.shortDescription}>{item.shortDescription}</p>
            </BlurTextReveal>

            {/* Meta: Employment type & Location */}
            <BlurTextReveal stagger={baseStagger + 2}>
              <div className={styles.metaInfo}>
                <span className={styles.metaItem}>
                  <JobIcon size={16} stroke={2.1} className={styles.metaIcon} aria-hidden="true" />
                  <span>{item.type}</span>
                </span>
                <span className={styles.voxelDot3} aria-hidden="true" />
                <span className={styles.metaItem}>
                  <IconMapPin size={16} stroke={2.1} className={styles.metaIcon} aria-hidden="true" />
                  <span>{item.location}</span>
                </span>
              </div>
            </BlurTextReveal>
          </div>

          {/* Chevron Icon Column */}
          <div className={styles.chevronCol} aria-hidden="true">
            <IconChevronDown
              size={18}
              stroke={1.75}
              className={`${styles.chevronIcon} ${isExpanded ? styles.chevronOpen : ''}`}
            />
          </div>
        </button>

        {/* Pure CSS Grid-Row Glide Accordion (0fr -> 1fr over 220ms --ease-reveal) */}
        <div
          id={`exp-content-${item.id}`}
          role="region"
          aria-labelledby={`exp-header-${item.id}`}
          aria-hidden={!isExpanded}
          className={`${styles.accordionGridWrapper} ${
            isExpanded ? styles.accordionGridOpen : ''
          }`}
        >
          <div className={styles.accordionClipInner}>
            <div className={styles.expandedInner}>
              {/* Detailed Highlights */}
              <ul className={styles.highlightsList}>
                {item.highlights.map((highlight, idx) => (
                  <li key={idx} className={styles.highlightItem}>
                    <span style={{ display: 'inline-flex', gap: '10px' }}>
                      <span className={styles.bulletDash}>—</span>
                      <span>{highlight}</span>
                    </span>
                  </li>
                ))}
              </ul>

              {/* Skills / Toolkit tags */}
              {item.skills && item.skills.length > 0 && (
                <div className={styles.skillsContainer}>
                  {item.skills.map((skill) => (
                    <span key={skill} className={styles.skillPill}>
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              {/* Company Website Link */}
              {item.companyUrl && (
                <a
                  href={item.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={isExpanded ? 0 : -1}
                  className={styles.visitLink}
                >
                  <span>{item.linkLabel || `Visit ${item.company}`}</span>
                  <IconArrowUpRight
                    size={14}
                    stroke={2}
                    className={styles.arrowIcon}
                    aria-hidden="true"
                  />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </BlueprintReveal>
  );
}

export default function Experience() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section id="experience" className={styles.section} aria-label="Work Experience">
      <BlueprintReveal rx={10} inset={10} outlineOnly>
        <div className={styles.headerRow}>
          <RevealHeading>
            <h2 className={styles.heading}>Experience</h2>
          </RevealHeading>
          <span className={styles.sectionLabel}>CAREER TIMELINE</span>
        </div>

        {/* Experience Timeline Rows */}
        <StaggerGroup stagger={0.05} className={styles.experienceList}>
          {experiences.map((item, idx) => (
            <StaggerItem key={item.id} variant="role">
              <ExperienceRow
                item={item}
                index={idx}
                isExpanded={Boolean(expandedIds[item.id])}
                onToggle={() => toggleItem(item.id)}
              />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </BlueprintReveal>
    </section>
  );
}
