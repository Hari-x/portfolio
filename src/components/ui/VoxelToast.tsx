'use client';

import React, { useEffect, useState } from 'react';
import { subscribeVoxelToast, type VoxelToastState } from '@/lib/voxelToast';
import styles from './VoxelToast.module.css';

export default function VoxelToast() {
  const [toast, setToast] = useState<VoxelToastState>({
    visible: false,
    message: '',
    key: 0,
  });

  useEffect(() => {
    return subscribeVoxelToast(setToast);
  }, []);

  if (!toast.visible || !toast.message) return null;

  return (
    <div
      key={toast.key}
      className={`${styles.toastContainer} fixed bottom-6 right-6 z-50 bg-[#F5F0E6] text-[#1C1C1E] border border-[#1C1C1E] rounded-[4px] shadow-[0_3px_0_#1C1C1E] font-mono text-xs`}
      role="status"
      aria-live="polite"
    >
      <span className={styles.voxelGreenSquare} aria-hidden="true" />
      <span className={styles.toastText}>{toast.message}</span>
    </div>
  );
}
