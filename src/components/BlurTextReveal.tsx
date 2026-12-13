'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface BlurTextRevealProps {
  children: React.ReactNode;
  stagger?: number;
  delayMs?: number;
  durationMs?: number;
  inline?: boolean;
  className?: string;
  innerClassName?: string;
  as?: 'div' | 'span' | 'p' | 'h1' | 'h2' | 'h3';
}

export function BlurTextReveal({
  children,
  inline = false,
  className,
  innerClassName,
  as = 'div',
}: BlurTextRevealProps) {
  const Tag = as;

  if (as === 'div' && !className && !innerClassName && !inline) {
    return <>{children}</>;
  }

  return (
    <Tag
      className={cn(
        inline ? 'blur-reveal-clip-inline' : 'blur-reveal-clip',
        className,
        innerClassName
      )}
    >
      {children}
    </Tag>
  );
}

export default BlurTextReveal;
