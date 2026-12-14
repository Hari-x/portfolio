export type ProjectGalleryItem =
  | {
      layout: 'full';
      src: string;
      alt: string;
      caption?: string;
    }
  | {
      layout: 'split';
      items: {
        src: string;
        alt: string;
        caption?: string;
      }[];
    };

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  headline?: string;
  clientName?: string;
  liveUrl?: string;
  liveLabel?: string;
  company?: string;
  companyUrl?: string;
  breadcrumbTitle?: string;
  intro?: string;
  gallery?: ProjectGalleryItem[];
  category: string;
  year: string;
  role: string;
  timeline: string;
  platform: string;
  tools: string[];
  cardTags?: string[];
  heroSummary: string;
  overview: string;
  problem: string;
  team: string;
  status: string;
  showcaseImage: string;
  wireframeHighlights: {
    label: string;
    caption: string;
    details: string;
  }[];
  finalDesignHighlights: {
    label: string;
    caption: string;
    details: string;
    stat?: string;
  }[];
  nextSlug: string;
  nextTitle: string;
  accentColor: string;
  cardVariant: 'horizontal' | 'split' | 'featured' | 'minimal';
}

export const projects: Project[] = [
  {
    slug: 'stark-communications',
    title: 'Stark Communication Website Revamp',
    breadcrumbTitle: 'Stark',
    headline: 'Redesigning an editorial digital home for a creative agency.',
    clientName: 'Stark',
    liveUrl: 'https://www.stark.in/',
    liveLabel: 'stark.in',
    company: 'Stark (stark.in)',
    companyUrl: 'https://www.stark.in/',
    tagline: 'Editorial redesign and streamlined navigation for a creative agency.',
    intro:
      'Stark needed a website that felt as sharp as the work they produce. I stripped back the clutter, reorganized the navigation, and built a clean editorial layout that puts their projects front and center so visitors can browse effortlessly.',
    gallery: [
      {
        layout: 'full',
        src: '/images/selected-projects/stark-redesign-v9.png',
        alt: 'Stark website redesign desktop homepage',
        caption: 'HOMEPAGE · DESKTOP',
      },
    ],
    cardTags: ['UI/UX', 'UI Design', 'Responsive Design'],
    category: 'Product Design · Creative Agency',
    year: '2026',
    role: 'UI/UX Designer',
    timeline: '12 Weeks',
    platform: 'Desktop (macOS / Windows / Linux) & Web App',
    tools: ['Figma', 'TypeScript', 'Design Systems', 'Prototyping'],
    heroSummary:
      'I led the end-to-end design for the digital brand refresh of Stark, translating their editorial legacy into an immersive, dark-mode web experience.',
    overview:
      'The redesign transformed a content-heavy agency website into a streamlined, cinematic experience—featuring fluid project showcases, refined typography, responsive grid systems, and intuitive navigation.',
    problem:
      'The legacy agency website struggled with fragmented portfolio presentation and heavy layout clutter, diminishing the impact of their creative campaigns.',
    team: 'Product, Sales, leadership and engineering',
    status: 'Launched',
    showcaseImage: '/images/selected-projects/stark-redesign-v9.png',
    wireframeHighlights: [],
    finalDesignHighlights: [],
    nextSlug: 'qleap-revamp',
    nextTitle: 'Qleap',
    accentColor: '#10B981',
    cardVariant: 'horizontal',
  },
  {
    slug: 'qleap-revamp',
    title: 'Qleap Revamp',
    breadcrumbTitle: 'Qleap',
    headline: 'Rebuilding a modern web platform for clearer service discovery.',
    clientName: 'Qleap',
    liveUrl: 'https://www.qleapbs.com/',
    liveLabel: 'qleapbs.com',
    tagline: 'Modular web redesign built for clearer lead conversion.',
    intro:
      'Qleap’s older site made it tough for visitors to quickly understand what they offer. I redesigned the platform around a clean, modular layout—organizing their services clearly and simplifying the inquiry flow so clients can find what they need and reach out without friction.',
    gallery: [
      {
        layout: 'full',
        src: '/images/selected-projects/qleap-redesign-v6.png',
        alt: 'Qleap modern web platform desktop preview',
        caption: 'SERVICE DISCOVERY · DESKTOP',
      },
    ],
    cardTags: ['UI/UX', 'Design System', 'Responsive Design'],
    category: 'Product Design · Web Platform',
    year: '2025',
    role: 'UI/UX Designer',
    timeline: '10 Weeks',
    platform: 'Responsive Web Platform',
    tools: ['Figma', 'UI/UX Design', 'Design Systems', 'Prototyping'],
    heroSummary:
      'A comprehensive revamp of Qleap’s web presence, bridging technical consulting capabilities with a modern, high-conversion visual design system.',
    overview:
      'Qleap helps enterprise businesses scale through consulting, AI, IoT, and digital transformation. The revamp transformed their web experience into a sleek, authoritative digital showcase that highlights their engineering capabilities and client case studies.',
    problem:
      'The legacy website struggled to communicate the depth of Qleap’s technical services, resulting in high bounce rates and lower client inquiry conversions.',
    team: 'Product, Sales, leadership and engineering',
    status: 'Launched',
    showcaseImage: '/images/selected-projects/qleap-redesign-v6.png',
    wireframeHighlights: [],
    finalDesignHighlights: [],
    nextSlug: 'secure-track',
    nextTitle: 'Secure Track',
    accentColor: '#3B82F6',
    cardVariant: 'split',
  },
  {
    slug: 'secure-track',
    title: 'Secure Track Web Design',
    breadcrumbTitle: 'Secure Track',
    headline: 'Designing a modern web experience for enterprise security solutions.',
    clientName: 'Secure Track',
    liveUrl: 'https://www.securetrack.ae/',
    liveLabel: 'securetrack.ae',
    tagline: 'Modern web platform for security and surveillance solutions.',
    intro:
      'Secure Track wanted a website that matched the reliability of their surveillance and security systems. I designed a crisp, dark-themed interface that makes their product offerings easy to scan and guides visitors smoothly toward booking a consultation.',
    gallery: [
      {
        layout: 'full',
        src: '/images/selected-projects/secure-track-web-v4.png',
        alt: 'Secure Track web experience desktop preview',
        caption: 'HOMEPAGE · DESKTOP',
      },
    ],
    cardTags: ['UI/UX', 'UI Design', 'Responsive Design'],
    category: 'Product Design · Web Experience',
    year: '2025',
    role: 'UI/UX Designer',
    timeline: '8 Weeks',
    platform: 'Responsive Web Platform',
    tools: ['Figma', 'UI/UX Design', 'Design Systems', 'Interactive Prototyping'],
    heroSummary:
      'A comprehensive web redesign for Secure Track, presenting enterprise security, surveillance, and intelligent monitoring systems with modern visual clarity.',
    overview:
      'Secure Track provides end-to-end IT, ELV, and surveillance solutions. The redesigned web experience highlights high-end hardware systems, structured service tiers, and high-conversion client consultation funnels.',
    problem:
      'The legacy site struggled with complex technical catalogs, unclear solution hierarchies, and fragmented service pathways that hindered client inquiry conversion.',
    team: 'Product, Sales, leadership and engineering',
    status: 'Launched',
    showcaseImage: '/images/selected-projects/secure-track-web-v4.png',
    wireframeHighlights: [],
    finalDesignHighlights: [],
    nextSlug: 'stark-communications',
    nextTitle: 'Stark',
    accentColor: '#10B981',
    cardVariant: 'horizontal',
  },
  {
    slug: 'zybo-erp',
    title: 'Zybo Enterprise ERP Dashboard',
    breadcrumbTitle: 'Zybo ERP',
    headline: 'Designing a unified enterprise ERP dashboard for daily operations.',
    clientName: 'Zybo',
    tagline: 'Modular ERP dashboard for daily operations and analytics.',
    intro:
      'Zybo provides an enterprise resource planning platform for managing inventory, finance, and daily operations. I designed a unified admin dashboard and token-driven component library that simplifies complex data tables and multi-step approval workflows.',
    gallery: [
      {
        layout: 'full',
        src: '/images/playground/01.png',
        alt: 'Zybo enterprise ERP dashboard preview',
        caption: 'ADMIN CONSOLE · DESKTOP',
      },
    ],
    cardTags: ['Dashboard', 'Workflows', 'Design System'],
    category: 'Product Design · Enterprise SaaS',
    year: '2025',
    role: 'UI/UX Designer',
    timeline: '10 Weeks',
    platform: 'Web Application & Admin Console',
    tools: ['Figma', 'Design Systems', 'Dashboard UI', 'Prototyping'],
    heroSummary:
      'Designed a unified enterprise ERP and analytics dashboard system that simplifies complex operational workflows into intuitive, role-based modules.',
    overview:
      'Zybo’s enterprise platform unifies inventory, finance, and real-time operational telemetry into a cohesive dark-and-light modular workspace.',
    problem:
      'Enterprise operators faced steep learning curves and fragmented data tables across legacy administrative tools.',
    team: 'Product, leadership and engineering',
    status: 'Launched',
    showcaseImage: '/images/playground/01.png',
    wireframeHighlights: [],
    finalDesignHighlights: [],
    nextSlug: 'stark-communications',
    nextTitle: 'Stark',
    accentColor: '#2D5A3C',
    cardVariant: 'horizontal',
  },
];

const SLUG_ALIASES: Record<string, string> = {
  stark: 'stark-communications',
  qleap: 'qleap-revamp',
};

export function getProjectBySlug(slug: string): Project | undefined {
  const resolved = SLUG_ALIASES[slug] ?? slug;
  return projects.find((p) => p.slug === resolved);
}
