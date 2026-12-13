'use client';

import React, { useState, useEffect } from 'react';
import { Link } from 'next-view-transitions';
import { usePathname } from 'next/navigation';
import { IconArrowRight } from '@tabler/icons-react';
import { profileData } from '@/data/profile';
import { triggerSmartMailto } from '@/lib/voxelToast';
import VoxelButton from '@/components/ui/VoxelButton';
import { BlurTextReveal } from './BlueprintContainer';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsOpen(false);
  }

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  const getHref = (hash: string) => {
    return isHome ? hash : `/${hash}`;
  };

  return (
    <header className={styles.header}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.brand} onClick={closeMenu}>
          <BlurTextReveal stagger={0} inline as="span">
            <span className={styles.brandName}>Harikrishnan S</span>
          </BlurTextReveal>
          <BlurTextReveal stagger={1} inline as="span">
            <span className={styles.brandRole}>UI/UX Designer</span>
          </BlurTextReveal>
        </Link>

        {/* Desktop Navigation */}
        <nav className={styles.desktopNav} aria-label="Main Navigation">
          <Link href={getHref('#projects')} className={styles.navLink}>
            <BlurTextReveal stagger={1} inline as="span">Work</BlurTextReveal>
          </Link>
          <Link href={getHref('#about')} className={styles.navLink}>
            <BlurTextReveal stagger={2} inline as="span">About</BlurTextReveal>
          </Link>
          <Link href={getHref('#experience')} className={styles.navLink}>
            <BlurTextReveal stagger={3} inline as="span">Experience</BlurTextReveal>
          </Link>
          <a
            href={`mailto:${profileData.email}`}
            className={styles.navLink}
            onClick={(e) => triggerSmartMailto(e, profileData.email)}
          >
            <BlurTextReveal stagger={4} inline as="span">Contact</BlurTextReveal>
          </a>
          <BlurTextReveal stagger={5} inline as="span">
            <VoxelButton
              variant="primary"
              compact
              href={`mailto:${profileData.email}`}
              onClick={(e) => triggerSmartMailto(e, profileData.email)}
              className={styles.navCta}
            >
              Let&apos;s talk
            </VoxelButton>
          </BlurTextReveal>
        </nav>

        {/* Mobile Toggle Button */}
        <button
          className={styles.mobileToggle}
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          <span className={`${styles.bar} ${isOpen ? styles.barOpenTop : ''}`} />
          <span className={`${styles.bar} ${isOpen ? styles.barOpenMiddle : ''}`} />
          <span className={`${styles.bar} ${isOpen ? styles.barOpenBottom : ''}`} />
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`${styles.mobileDrawer} ${isOpen ? styles.mobileDrawerOpen : ''}`}
        aria-hidden={!isOpen}
      >
        <nav className={styles.mobileNavLinks} aria-label="Mobile Navigation">
          <Link href={getHref('#projects')} className={styles.mobileNavLink} onClick={closeMenu}>
            <span>Work</span>
            <IconArrowRight size={16} stroke={2} aria-hidden="true" />
          </Link>
          <Link href={getHref('#about')} className={styles.mobileNavLink} onClick={closeMenu}>
            <span>About</span>
            <IconArrowRight size={16} stroke={2} aria-hidden="true" />
          </Link>
          <Link href={getHref('#experience')} className={styles.mobileNavLink} onClick={closeMenu}>
            <span>Experience</span>
            <IconArrowRight size={16} stroke={2} aria-hidden="true" />
          </Link>
          <a
            href={`mailto:${profileData.email}`}
            className={styles.mobileNavLink}
            onClick={(e) => {
              closeMenu();
              triggerSmartMailto(e, profileData.email);
            }}
          >
            <span>Contact</span>
            <IconArrowRight size={16} stroke={2} aria-hidden="true" />
          </a>
        </nav>

        <div className={styles.mobileFooter}>
          <p className="text-small">
            Based in Trivandrum · Open for select freelance contracts & full-time roles.
          </p>
          <VoxelButton
            variant="primary"
            href={`mailto:${profileData.email}`}
            style={{ width: '100%', justifyContent: 'center' }}
            onClick={(e) => {
              closeMenu();
              triggerSmartMailto(e, profileData.email);
            }}
          >
            Let&apos;s talk
          </VoxelButton>
        </div>
      </div>
    </header>
  );
}
