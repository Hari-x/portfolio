import React from 'react';
import { Link } from 'next-view-transitions';
import Image from 'next/image';
import { profileData } from '@/data/profile';
import styles from './PageShell.module.css';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageShellProps {
  children: React.ReactNode;
  backHref?: string;
  backLabel?: string;
  breadcrumb?: BreadcrumbItem[];
  showTopBar?: boolean;
}

export default function PageShell({
  children,
  backHref = '/',
  backLabel = '← Back to home',
  breadcrumb,
  showTopBar = true,
}: PageShellProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.column}>
        {showTopBar && (
          <div className={styles.topBar}>
            <Link href="/" prefetch={true} className={styles.profileLink}>
              <div className={styles.profileAvatar}>
                <Image
                  src={profileData.avatar}
                  alt={profileData.name}
                  width={34}
                  height={34}
                  className={styles.avatarImg}
                />
              </div>
              <span className={styles.profileName}>{profileData.name}</span>
            </Link>

            <Link href={backHref} prefetch={true} className={styles.backLink}>
              {backLabel}
            </Link>
          </div>
        )}

        {breadcrumb && breadcrumb.length > 0 && (
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <span className={styles.voxelSquare} aria-hidden="true" />
            {breadcrumb.map((item, idx) => (
              <span key={item.label} className={styles.breadcrumbSegment}>
                {idx > 0 && (
                  <span className={styles.breadcrumbSeparator} aria-hidden="true">
                    /
                  </span>
                )}
                {item.href ? (
                  <Link
                    href={item.href}
                    prefetch={true}
                    className={styles.breadcrumbLink}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className={styles.breadcrumbCurrent}>{item.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {children}
      </div>
    </div>
  );
}
