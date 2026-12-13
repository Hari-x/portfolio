export interface SideProject {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  year: string;
  image?: string;
  externalUrl?: string;
}

export const sideProjects: SideProject[] = [
  {
    slug: 'playground-01',
    title: 'Hero Section Concept',
    tagline: 'Dark-mode landing page hero exploration.',
    category: 'UI Concept · Web Design',
    year: '2026',
    image: '/images/playground/01.png',
  },
  {
    slug: 'playground-02',
    title: 'Streak Unlocked Modal UI',
    tagline: 'Gamified daily reading streak milestone modal.',
    category: 'UI Concept · Interaction',
    year: '2026',
    image: '/images/playground/02.png',
  },
  {
    slug: 'playground-03',
    title: 'Admire — Poster Design',
    tagline: 'Surreal collage editorial poster exploration.',
    category: 'Graphic Design · Poster',
    year: '2026',
    image: '/images/playground/03.png',
  },
  {
    slug: 'playground-04',
    title: 'Dream — Poster Design',
    tagline: 'Atmospheric archival typography and illustration poster.',
    category: 'Graphic Design · Poster',
    year: '2026',
    image: '/images/playground/04.png',
  },
];
