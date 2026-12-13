'use client';

import React from 'react';

interface VoxelStatusCubeProps {
  size?: number;
  className?: string;
}

export default function VoxelStatusCube({
  size = 32,
  className,
}: VoxelStatusCubeProps) {
  return (
    <span
      className={className}
      aria-hidden="true"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: `${size}px`,
        height: `${size}px`,
        flexShrink: 0,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/media/voxel-status-cube.png"
        alt=""
        width={size}
        height={size}
        draggable={false}
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          userSelect: 'none',
          mixBlendMode: 'multiply',
        }}
      />
    </span>
  );
}
