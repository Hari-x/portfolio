import React from 'react';
import pageStyles from '@/app/page.module.css';

export default function SectionDivider({
  flushTop = false,
  flushBottom = false,
}: {
  flushTop?: boolean;
  flushBottom?: boolean;
}) {
  return (
    <div
      className={pageStyles.railDivider}
      style={{
        borderTop: 'none',
        ...(flushTop ? { marginTop: 0 } : {}),
        ...(flushBottom ? { marginBottom: 0 } : {}),
      }}
      aria-hidden="true"
    />
  );
}
