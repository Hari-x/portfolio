'use client';

import React from 'react';
import { cn } from '@/lib/utils';
export { BlurTextReveal, type BlurTextRevealProps } from './BlurTextReveal';

export type RevealVariant = 'header' | 'headline' | 'media' | 'section';

export interface BlueprintRevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  stagger?: number;
  delay?: number;
  rx?: number;
  inset?: number;
  showOutline?: boolean;
  outlineOnly?: boolean;
  inline?: boolean;
  className?: string;
  as?: 'div' | 'header' | 'section' | 'article' | 'span' | 'nav' | 'footer';
}

export interface BlueprintDividerProps {
  delay?: number;
  className?: string;
}

export interface BlueprintContainerProps {
  children: React.ReactNode;
  delay?: number;
  rx?: number;
  inset?: number;
  showOuterOutline?: boolean;
  revealChildren?: boolean;
  className?: string;
  contentClassName?: string;
}

export function BlueprintDivider() {
  return null;
}

export function BlueprintReveal({
  children,
  outlineOnly = false,
  inline = false,
  className,
  as = 'div',
}: BlueprintRevealProps) {
  const WrapperTag = as;

  if (outlineOnly) {
    if (as === 'div' && !className) {
      return <>{children}</>;
    }
    return <WrapperTag className={className}>{children}</WrapperTag>;
  }

  if (as === 'div' && !className && !inline) {
    return <>{children}</>;
  }

  return (
    <WrapperTag
      className={cn(
        inline ? 'blur-reveal-clip-inline' : 'blur-reveal-clip',
        className
      )}
    >
      {children}
    </WrapperTag>
  );
}

export function BlueprintContainer({
  children,
  className,
  contentClassName,
}: BlueprintContainerProps) {
  return (
    <div className={className}>
      <div className={contentClassName}>{children}</div>
    </div>
  );
}

export default BlueprintContainer;
