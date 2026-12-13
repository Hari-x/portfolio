export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl: string;
  linkLabel?: string;
  period: string;
  type: string;
  location: string;
  shortDescription: string;
  description?: string;
  highlights: string[];
  skills: string[];
  iconType: 'zybo' | 'amrita' | 'zoople' | 'browserstack' | 'requestly' | 'innovaccer' | 'wingify' | 'default';
}

export const experiences: ExperienceItem[] = [
  {
    id: 'zybo',
    role: 'UI UX Designer',
    company: 'Zybo',
    companyUrl: 'https://zybo.in',
    period: 'Nov 2024 – Present',
    type: 'Full-time',
    location: 'Trivandrum',
    shortDescription: 'Architecting websites, mobile applications, and responsive dashboards for Admin Panels and ERP software.',
    description: 'Architecting websites, mobile applications, and responsive dashboards for Admin Panels and ERP software.',
    highlights: [
      'Built modular design systems and responsive dashboard layouts for enterprise ERP and admin panels.',
      'Simplified multi-step operational workflows and navigation hierarchies across web and mobile apps.',
      'Partnered closely with front-end engineers to ship pixel-accurate components and interactive states.'
    ],
    skills: ['UI/UX Design', 'Admin Panels & ERP', 'Mobile App Design', 'User Flow Optimization', 'Wireframing & Prototyping'],
    iconType: 'zybo'
  },
  {
    id: 'amrita',
    role: 'UI UX Designer',
    company: 'Amrita Vishwa Vidyapeetham',
    companyUrl: 'https://www.amrita.edu',
    linkLabel: 'Amrita Office Of Communications',
    period: 'May 2024 – Nov 2024',
    type: 'Full-time',
    location: 'Kollam',
    shortDescription: 'Architected university and school portals, led website redesigns, and applied user-centered design methodologies.',
    description: 'Architected university and school portals, led website redesigns, and applied user-centered design methodologies.',
    highlights: [
      'Restructured information architecture across university and school portals for faster content discovery.',
      'Led visual redesigns using reusable component tokens and user-centered navigation patterns.'
    ],
    skills: ['User-Centered Design', 'Information Architecture', 'Website Redesign', 'Design Systems', 'Usability Testing'],
    iconType: 'amrita'
  },
  {
    id: 'zoople',
    role: 'UI UX Designer Intern',
    company: 'Zoople Technologies',
    companyUrl: 'https://zoople.in',
    period: 'Dec 2023 – Jan 2024',
    type: 'Internship',
    location: 'Kochi',
    shortDescription: 'Designed mobile and website UI wireframes and prototypes, conducted UX case studies, and integrated micro-interactions.',
    description: 'Designed mobile and website UI wireframes and prototypes, conducted UX case studies, and integrated micro-interactions.',
    highlights: [
      'Delivered wireframes, interactive prototypes, and micro-interactions for client web and mobile products.',
      'Collaborated with engineering and product teams to translate UX case studies into production UI.'
    ],
    skills: ['Mobile & Web UI', 'Wireframing', 'Prototyping', 'UX Case Studies', 'Micro-interactions'],
    iconType: 'zoople'
  }
];
