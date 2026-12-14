'use client';

import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
  useSyncExternalStore,
} from 'react';
import { Link } from 'next-view-transitions';
import { motion } from 'framer-motion';
import {
  IconBrandLinkedin,
  IconBrandInstagram,
  IconBrandBehance,
  IconMail,
  IconCopy,
} from '@tabler/icons-react';
import { profileData } from '@/data/profile';
import { triggerSmartMailto } from '@/lib/voxelToast';
import { useCopyFeedback } from '@/lib/useCopyFeedback';
import {
  subscribeLoadBearing,
  triggerLoadBearingClick,
  initLoadBearingStorage,
  type LoadBearingState,
} from '@/lib/loadBearingVoxel';
import { BlueprintReveal, BlurTextReveal } from './BlueprintContainer';
import Magnetic from './Magnetic';
import styles from './Sidebar.module.css';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Work' },
  { id: 'playground', label: 'Playground' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

function ScrollVoxelCube() {
  const cubeRef = useRef<HTMLDivElement>(null);
  const [lbState, setLbState] = useState<LoadBearingState>({
    clickCount: 0,
    tooltipText: null,
    isShaking: false,
    isShattered: false,
    isModalOpen: false,
    particles: [],
    originRect: null,
    hasGoldenBadge: false,
  });

  useEffect(() => {
    initLoadBearingStorage();
    return subscribeLoadBearing(setLbState);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    let rafId: number | null = null;

    const updateCubeRotation = () => {
      if (!cubeRef.current) return;
      const scrollY = window.scrollY;
      const rotX = -24 + scrollY * 0.14;
      const rotY = 38 + scrollY * 0.22;
      cubeRef.current.style.transform = `rotateX(${rotX.toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg)`;
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        updateCubeRotation();
        rafId = null;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateCubeRotation();

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleCubeClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    triggerLoadBearingClick(rect);
  };

  return (
    <div className={styles.voxelCompassRow}>
      <button
        type="button"
        onClick={handleCubeClick}
        className={`${styles.voxelCubeTrigger} ${
          lbState.isShaking ? styles.voxelCubeShaking : ''
        } ${lbState.isShattered ? styles.voxelCubeHidden : ''}`}
        aria-label="Interactive 3D Voxel Compass"
      >
        <span className={styles.voxelCubeScene}>
          <span ref={cubeRef} className={styles.voxelCube}>
            <span className={`${styles.cubeFace} ${styles.cubeFront}`} />
            <span className={`${styles.cubeFace} ${styles.cubeBack}`} />
            <span className={`${styles.cubeFace} ${styles.cubeRight}`} />
            <span className={`${styles.cubeFace} ${styles.cubeLeft}`} />
            <span className={`${styles.cubeFace} ${styles.cubeTop}`} />
            <span className={`${styles.cubeFace} ${styles.cubeBottom}`} />
          </span>
        </span>

        {lbState.hasGoldenBadge && (
          <span
            className={styles.goldenVoxelBadge}
            title="Pixel Perfectionist"
            aria-label="Pixel Perfectionist badge"
          />
        )}
      </button>

      {lbState.tooltipText && !lbState.isShattered && (
        <div
          key={lbState.clickCount}
          className={`${styles.loadBearingTooltip} bg-[#F5F0E6] text-[#1C1C1E] border border-[#1C1C1E] shadow-[0_2px_0_#1C1C1E] rounded-[4px] text-xs font-mono`}
          role="status"
        >
          {lbState.tooltipText}
        </div>
      )}
    </div>
  );
}

const emptySubscribe = () => () => {};

export default function Sidebar() {
  const [activeSection, setActiveSection] = useState('about');
  const [squareY, setSquareY] = useState(9);
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const { copied, triggerCopy } = useCopyFeedback(1500);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const isClickScrolling = useRef(false);
  const clickTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const activeIndex = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => item.id === activeSection)
  );

  const updateSquarePosition = useCallback(() => {
    const el = itemRefs.current[activeIndex];
    if (el) {
      const top = el.offsetTop + (el.offsetHeight - 6) / 2;
      setSquareY(top);
    }
  }, [activeIndex]);

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      updateSquarePosition();
    });

    const handleResize = () => {
      updateSquarePosition();
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [updateSquarePosition]);

  // IntersectionObserver + scroll boundary tracker for snapping active voxel square
  useEffect(() => {
    const sectionElements = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        if (isClickScrolling.current) return;
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0, 0.2, 0.5],
      }
    );

    sectionElements.forEach((el) => observer.observe(el));

    const handleEdgeScroll = () => {
      if (isClickScrolling.current) return;
      if (window.scrollY < 80) {
        setActiveSection(NAV_ITEMS[0].id);
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 70
      ) {
        setActiveSection(NAV_ITEMS[NAV_ITEMS.length - 1].id);
      }
    };

    window.addEventListener('scroll', handleEdgeScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleEdgeScroll);
      if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    };
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      setActiveSection(id);
      isClickScrolling.current = true;
      if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
      clickTimeoutRef.current = setTimeout(() => {
        isClickScrolling.current = false;
      }, 850);

      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.pushState(null, '', `#${id}`);
    }
  };

  return (
    <BlueprintReveal rx={10} inset={10} outlineOnly as="nav" className={styles.sidebar}>
      {/* Scroll-Linked 3D CSS Voxel Cube Compass */}
      <BlueprintReveal rx={6} inset={4} stagger={0} inline>
        <ScrollVoxelCube />
      </BlueprintReveal>

      {/* Navigation Links with Snapping 6x6 Forest Green Voxel Square */}
      <BlueprintReveal rx={8} inset={6} outlineOnly>
        <div className={styles.navLinks}>
          {isMounted && (
            <motion.span
              className={styles.pixelSquare}
              aria-hidden="true"
              initial={false}
              animate={{
                y: squareY,
              }}
              transition={{
                type: 'spring',
                stiffness: 340,
                damping: 28,
                mass: 0.55,
              }}
            />
          )}

          {NAV_ITEMS.map((item, index) => {
            const isActive = activeSection === item.id;
            return (
              <React.Fragment key={item.id}>
                <Link
                  href={`#${item.id}`}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
                >
                  <BlurTextReveal stagger={index} inline as="span">
                    <span className={styles.navLabel}>{item.label}</span>
                  </BlurTextReveal>
                </Link>

                {item.id === 'projects' && (
                  <div
                    aria-disabled="true"
                    className={styles.navPlaceholder}
                  >
                    <span>Case Studies</span>
                    <span className={styles.soonBadge}>Soon</span>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </BlueprintReveal>

      {/* Social Icons row */}
      <BlueprintReveal rx={8} inset={6} stagger={5}>
        <div className={styles.socialRow}>
          <Magnetic strength={2.5}>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialIcon}
              aria-label="LinkedIn Profile"
              title="LinkedIn"
            >
              <IconBrandLinkedin size={18} stroke={1.75} />
            </a>
          </Magnetic>

          <Magnetic strength={2.5}>
            <a
              href={profileData.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialIcon}
              aria-label="Instagram Profile"
              title="Instagram"
            >
              <IconBrandInstagram size={18} stroke={1.75} />
            </a>
          </Magnetic>

          <Magnetic strength={2.5}>
            <a
              href={profileData.behance}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialIcon}
              aria-label="Behance Profile"
              title="Behance"
            >
              <IconBrandBehance size={18} stroke={1.75} />
            </a>
          </Magnetic>

          <Magnetic strength={2.5}>
            <a
              href={`mailto:${profileData.email}`}
              onClick={(e) => {
                triggerSmartMailto(e, profileData.email);
              }}
              className={styles.socialIcon}
              aria-label="Send Email (copies address and opens mail)"
              title="Email"
            >
              <IconMail size={18} stroke={1.75} />
            </a>
          </Magnetic>

          <Magnetic strength={2.5}>
            <button
              type="button"
              onClick={(e) => {
                void triggerCopy(e, profileData.email);
              }}
              className={styles.socialIcon}
              aria-label={copied ? 'Email copied' : 'Copy Email Address'}
              title={copied ? 'Copied!' : 'Copy email'}
            >
              {copied ? (
                <span className={styles.copiedCheckBadge} aria-hidden="true">
                  ✓
                </span>
              ) : (
                <IconCopy size={17} stroke={1.75} />
              )}
            </button>
          </Magnetic>
        </div>
      </BlueprintReveal>

      {/* Availability Status Badge */}
      <BlueprintReveal rx={999} inset={4} stagger={6} inline>
        <div className={styles.statusBadge}>
          <span className={styles.statusDot} aria-hidden="true" />
          <span>{profileData.availability}</span>
        </div>
      </BlueprintReveal>
    </BlueprintReveal>
  );
}
