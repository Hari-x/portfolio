'use client';

import React from 'react';
import { Link } from 'next-view-transitions';
import { cn } from '@/lib/utils';
import { playKeycap } from '@/lib/soundEngine';

export interface VoxelButtonProps {
  variant?: 'primary' | 'secondary';
  compact?: boolean;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  className?: string;
  style?: React.CSSProperties;
  ariaLabel?: string;
  title?: string;
  children: React.ReactNode;
}

export function VoxelButton({
  variant = 'primary',
  compact = false,
  href,
  target,
  rel,
  type = 'button',
  onClick,
  className,
  style,
  ariaLabel,
  title,
  children,
}: VoxelButtonProps) {
  const classes = cn(
    variant === 'primary' ? 'btn-voxel-primary' : 'btn-voxel-secondary',
    compact && 'btn-voxel-compact',
    className
  );

  const handlePointerDown = () => {
    playKeycap();
  };

  const handleClick = (
    e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>
  ) => {
    onClick?.(e);
  };

  if (href) {
    const isInternal = href.startsWith('/') || href.startsWith('#');
    if (isInternal && !target) {
      return (
        <Link
          href={href}
          className={classes}
          style={style}
          onPointerDown={handlePointerDown}
          onClick={handleClick}
          aria-label={ariaLabel}
          title={title}
        >
          {children}
        </Link>
      );
    }

    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={classes}
        style={style}
        onPointerDown={handlePointerDown}
        onClick={handleClick}
        aria-label={ariaLabel}
        title={title}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      style={style}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      aria-label={ariaLabel}
      title={title}
    >
      {children}
    </button>
  );
}

export default VoxelButton;
