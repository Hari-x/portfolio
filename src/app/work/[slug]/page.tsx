import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { projects, getProjectBySlug } from '@/data/projects';
import CaseStudyHero from '@/components/CaseStudyHero';

import { profileData } from '@/data/profile';

interface CaseStudyPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return [
    ...projects.map((p) => ({ slug: p.slug })),
    { slug: 'stark' },
    { slug: 'qleap' },
  ];
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: `Project Not Found — ${profileData.name}`,
    };
  }

  return {
    title: `${project.breadcrumbTitle || project.title} — ${profileData.name}`,
    description: project.intro || project.heroSummary,
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article style={{ backgroundColor: '#FFFFFF' }}>
      <CaseStudyHero project={project} />
    </article>
  );
}
