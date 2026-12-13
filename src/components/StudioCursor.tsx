'use client';

import React from 'react';
import {
  Cursor,
  CursorContainer,
  CursorFollow,
  CursorProvider,
} from '@animate-ui/react/primitives/cursor';

function ArrowIcon() {
  return (
    <svg
      width="18"
      height="20"
      viewBox="0 0 18 20"
      fill="none"
      aria-hidden="true"
      style={{ display: 'block', filter: 'drop-shadow(0 1px 1px rgba(28, 28, 30, 0.2))' }}
    >
      <path
        d="M1.5 1.5L15.5 9.5L8.5 11.5L5.5 18.5L1.5 1.5Z"
        fill="#2D5A3C"
        stroke="#FAF9F6"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function StudioCursor() {
  return (
    <CursorProvider global>
      <CursorContainer>
        <Cursor>
          <ArrowIcon />
        </Cursor>
        <CursorFollow side="bottom" align="end" sideOffset={6} alignOffset={6}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '3px 7px',
              borderRadius: '4px',
              backgroundColor: '#2D5A3C',
              color: '#FAF9F6',
              border: '1px solid #1C1C1E',
              boxShadow: '0 2px 0 #1C1C1E',
              fontFamily: 'var(--font-family-mono)',
              fontSize: '10px',
              fontWeight: 500,
              lineHeight: 1.2,
              letterSpacing: '0.02em',
              whiteSpace: 'nowrap',
            }}
          >
            you
          </span>
        </CursorFollow>
      </CursorContainer>
    </CursorProvider>
  );
}
