import React from 'react';
import Sidebar from '@/components/Sidebar';
import Hero from '@/components/Hero';
import ProjectGrid from '@/components/ProjectGrid';
import SideProjects from '@/components/SideProjects';
import Experience from '@/components/Experience';
import BlueprintDivider from '@/components/BlueprintDivider';
import VoxelSkyBackdrop from '@/components/VoxelSkyBackdrop';
import styles from './page.module.css';

export default function HomePage() {
  return (
    <div className={styles.pageLayout}>
      <VoxelSkyBackdrop />
      <aside className={styles.sidebarColumn}>
        <Sidebar />
      </aside>
      <div className={styles.mainColumn}>
        <Hero />
        <BlueprintDivider />
        <ProjectGrid />
        <BlueprintDivider />
        <SideProjects />
        <BlueprintDivider />
        <Experience />
      </div>
      <div className={styles.rightSpacer} aria-hidden="true" />
    </div>
  );
}
