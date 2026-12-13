'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from './ProjectMockup.module.css';

interface ProjectMockupProps {
  slug: string;
  isHovered?: boolean;
}

const PROJECT_MEDIA: Record<
  string,
  {
    thumbnail: string;
    hoverGif: string;
    alt: string;
  }
> = {
  'stark-communications': {
    thumbnail: '/images/selected-projects/stark-redesign-v9.png',
    hoverGif: '/images/selected-projects/stark-redesign-hover-v3.gif',
    alt: 'Stark Website Redesign',
  },
  'qleap-revamp': {
    thumbnail: '/images/selected-projects/qleap-redesign-v6.png',
    hoverGif: '/images/selected-projects/qleap-redesign-hover-v1.gif',
    alt: 'Qleap Revamp',
  },
  'secure-track': {
    thumbnail: '/images/selected-projects/secure-track-web-v4.png',
    hoverGif: '/images/selected-projects/secure-track-web-hover-v1.gif',
    alt: 'Secure Track Web Design',
  },
  'zybo-erp': {
    thumbnail: '/images/playground/01.png',
    hoverGif: '/images/selected-projects/qleap-redesign-hover-v1.gif',
    alt: 'Zybo Enterprise ERP Dashboard',
  },
};

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function ProjectMockup({ slug, isHovered = false }: ProjectMockupProps) {
  const [localHover, setLocalHover] = useState(false);
  const activeHover = isHovered || localHover;
  const media = PROJECT_MEDIA[slug] ?? PROJECT_MEDIA['stark-communications'];

  return (
    <div
      className={styles.projectThumbnailWrapper}
      onMouseEnter={() => setLocalHover(true)}
      onMouseLeave={() => setLocalHover(false)}
    >
      {/* Bottom Layer (always opacity: 1 so browser keeps GIF decoded & warm in GPU memory) */}
      <motion.img
        src={media.hoverGif}
        alt={`${media.alt} Hover Preview`}
        loading="eager"
        decoding="async"
        className={styles.projectThumbnailHoverGif}
        initial={false}
        animate={{
          scale: activeHover ? 1.2 : 1.14,
        }}
        transition={{
          duration: 0.65,
          ease: SMOOTH_EASE,
        }}
      />

      {/* Top Layer: Static PNG thumbnail smoothly dissolves out on hover via Framer Motion */}
      <motion.div
        className={styles.projectThumbnailStaticLayer}
        initial={false}
        animate={{
          opacity: activeHover ? 0 : 1,
          scale: activeHover ? 1.03 : 1,
        }}
        transition={{
          duration: 0.55,
          ease: SMOOTH_EASE,
        }}
      >
        <Image
          src={media.thumbnail}
          alt={media.alt}
          fill
          sizes="(max-width: 768px) 100vw, 400px"
          priority
          className={styles.projectThumbnailImg}
        />
      </motion.div>
    </div>
  );
}
