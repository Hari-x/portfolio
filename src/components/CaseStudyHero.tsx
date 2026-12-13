'use client';

import React, { useSyncExternalStore } from 'react';
import { Link } from 'next-view-transitions';
import Image from 'next/image';
import { IconArrowRight, IconArrowUpRight } from '@tabler/icons-react';
import { Project, ProjectGalleryItem, getProjectBySlug } from '@/data/projects';
import PageShell from './PageShell';
import SectionDivider from './SectionDivider';
import ImageLightbox from './ImageLightbox';
import styles from './CaseStudyHero.module.css';

interface CaseStudyHeroProps {
  project: Project;
}

interface GalleryFrameProps {
  src: string;
  alt: string;
  caption?: string;
  layoutId: string;
  priority?: boolean;
  sizes: string;
}

function GalleryFrame({
  src,
  alt,
  caption,
  layoutId,
  priority = false,
  sizes,
}: GalleryFrameProps) {
  return (
    <div className={styles.galleryItem}>
      <ImageLightbox src={src} alt={alt} layoutId={layoutId}>
        <div className={styles.showcaseFrame}>
          <div className={styles.showcaseInner}>
            <Image
              src={src}
              alt={alt}
              width={1400}
              height={880}
              priority={priority}
              className={styles.showcaseImg}
              sizes={sizes}
            />
          </div>
        </div>
      </ImageLightbox>
      {caption && <p className={styles.galleryCaption}>{caption}</p>}
    </div>
  );
}

const emptySubscribe = () => () => {};

function getNavOriginSnapshot(): 'home' | 'works' {
  try {
    return sessionStorage.getItem('workNavOrigin') === 'home'
      ? 'home'
      : 'works';
  } catch {
    return 'works';
  }
}

function getNavOriginServerSnapshot(): 'home' | 'works' {
  return 'works';
}

export default function CaseStudyHero({ project }: CaseStudyHeroProps) {
  const navOrigin = useSyncExternalStore(
    emptySubscribe,
    getNavOriginSnapshot,
    getNavOriginServerSnapshot
  );
  const nextProject = getProjectBySlug(project.nextSlug);

  const projectName = project.breadcrumbTitle || project.title;
  const backHref = navOrigin === 'home' ? '/' : '/work';
  const backLabel = navOrigin === 'home' ? '← Back to home' : '← Back to works';
  const breadcrumb =
    navOrigin === 'home'
      ? [{ label: 'Home', href: '/' }, { label: projectName }]
      : [
          { label: 'Home', href: '/' },
          { label: 'Works', href: '/work' },
          { label: projectName },
        ];

  const liveUrl = project.liveUrl;
  const introText = project.intro || project.heroSummary || project.overview;
  const galleryItems: ProjectGalleryItem[] =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [
          {
            layout: 'full',
            src:
              project.showcaseImage ||
              '/images/selected-projects/stark-redesign-v9.png',
            alt: `${project.title} Interface Preview`,
            caption: 'HOMEPAGE · DESKTOP',
          },
        ];

  return (
    <PageShell
      backHref={backHref}
      backLabel={backLabel}
      breadcrumb={breadcrumb}
    >
      {/* Editorial Sentence Title & Tight Intro Copy */}
      <header className={styles.headerBlock}>
        <h1 className={styles.headline}>
          {project.headline || project.title}
        </h1>
        <p className={styles.introParagraph}>{introText}</p>
      </header>

      {/* Icon-Free Spec Strip between SectionDividers */}
      <SectionDivider flushTop flushBottom />
      <dl className={styles.specGrid}>
        <dt className={styles.specLabel}>ROLE</dt>
        <dd className={styles.specValue}>{project.role}</dd>

        <dt className={styles.specLabel}>CLIENT</dt>
        <dd className={styles.specValue}>
          {project.clientName || project.company || project.title}
        </dd>

        <dt className={styles.specLabel}>YEAR</dt>
        <dd className={`${styles.specValue} ${styles.specValueNumeric}`}>
          {project.year}
        </dd>

        {project.cardTags && project.cardTags.length > 0 && (
          <>
            <dt className={styles.specLabel}>TAGS</dt>
            <dd className={styles.specTags}>
              {project.cardTags.map((tag) => (
                <span key={tag} className={styles.specTagChip}>
                  {tag}
                </span>
              ))}
            </dd>
          </>
        )}

        {liveUrl && (
          <>
            <dt className={styles.specLabel}>LIVE</dt>
            <dd className={styles.specValue}>
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.liveLink}
              >
                <span>{project.liveLabel || 'Visit live site'}</span>
                <IconArrowUpRight
                  size={13}
                  stroke={2}
                  className={styles.liveArrow}
                  aria-hidden="true"
                />
              </a>
            </dd>
          </>
        )}
      </dl>
      <SectionDivider flushTop flushBottom />

      {/* Visual Showcase Gallery */}
      <section
        className={styles.gallerySection}
        aria-label="Project visual gallery"
      >
        {galleryItems.map((entry, idx) => {
          if (entry.layout === 'split') {
            return (
              <div key={`split-${idx}`} className={styles.gallerySplitGrid}>
                {entry.items.map((item, subIdx) => (
                  <GalleryFrame
                    key={`${item.src}-${subIdx}`}
                    src={item.src}
                    alt={item.alt}
                    caption={item.caption}
                    layoutId={`showcase-${project.slug}-${idx}-${subIdx}`}
                    priority={idx === 0}
                    sizes="(max-width: 639px) 100vw, 292px"
                  />
                ))}
              </div>
            );
          }

          return (
            <GalleryFrame
              key={`${entry.src}-${idx}`}
              src={entry.src}
              alt={entry.alt}
              caption={entry.caption}
              layoutId={`showcase-${project.slug}-${idx}`}
              priority={idx === 0}
              sizes="(max-width: 639px) 100vw, 600px"
            />
          );
        })}

        {nextProject && (
          <>
            <SectionDivider flushTop flushBottom />
            <div className={styles.nextProjectRow}>
              <Link
                href={`/work/${nextProject.slug}`}
                prefetch={true}
                className={styles.nextProjectLink}
                onClick={() => {
                  try {
                    sessionStorage.setItem('workNavOrigin', 'works');
                  } catch {
                    // Ignore storage errors
                  }
                }}
              >
                <span>
                  Next project:{' '}
                  {nextProject.breadcrumbTitle || project.nextTitle}
                </span>
                <IconArrowRight
                  size={14}
                  stroke={2}
                  className={styles.nextProjectArrow}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </>
        )}
      </section>
    </PageShell>
  );
}
