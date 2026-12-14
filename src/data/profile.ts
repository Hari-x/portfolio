export interface ProfileData {
  name: string;
  role: string;
  location: string;
  availability: string;
  email: string;
  linkedin: string;
  instagram: string;
  behance: string;
  avatar: string;
  paragraphs: {
    consolidated: string;
    cta: string;
  };
  socialLinks: {
    name: string;
    href: string;
    icon: string;
  }[];
  hero: {
    eyebrow: string;
    heading: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    availability: string;
    location: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    description: string;
    extendedBio: string[];
    stats: {
      value: string;
      label: string;
    }[];
    portraitSrc: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    description: string;
    email: string;
    cta: string;
    socialLinks: {
      name: string;
      href: string;
      label: string;
    }[];
  };
}

export const profileData: ProfileData = {
  name: 'Harikrishnan S',
  role: 'UI/UX Designer',
  location: 'Trivandrum, India',
  availability: 'Open to work',
  email: 'harikrishnancherpunkal@gmail.com',
  linkedin:
    'https://www.linkedin.com/in/harikrishnan-s-712135233?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
  instagram:
    'https://www.instagram.com/___hariii.s?gwpx=dTBodmE2NzRiNnky&utm_source=qr',
  behance: 'https://www.behance.net/harikrishnans',
  avatar: '/images/profile-color.jpeg',
  paragraphs: {
    consolidated:
      "My journey started with a degree in computer science, but along the way, I discovered my interest in designing digital experiences. What began as curiosity soon became a career. Over the past 2.5+ years, I've worked on websites, mobile apps, and dashboards, learning something new with every project. I enjoy exploring ideas, solving problems, and turning them into simple, thoughtful designs that make everyday experiences easier for everyone.",
    cta:
      "I'm always open to discussing web apps, design systems, early-stage product concepts, or potential collaborations. Say hello at harikrishnancherpunkal@gmail.com or connect on LinkedIn."
  },
  socialLinks: [
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/harikrishnan-s-712135233?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
      icon: 'linkedin'
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/___hariii.s?gwpx=dTBodmE2NzRiNnky&utm_source=qr',
      icon: 'instagram'
    },
    {
      name: 'Behance',
      href: 'https://www.behance.net/harikrishnans',
      icon: 'behance'
    },
    {
      name: 'Email',
      href: 'mailto:harikrishnancherpunkal@gmail.com',
      icon: 'mail'
    }
  ],
  hero: {
    eyebrow: 'UI/UX Designer · Trivandrum, India',
    heading: 'Harikrishnan S',
    description:
      "I'm a UI/UX designer with a background in Computer Science, focused on building clean, intuitive, and visually refined digital experiences.",
    primaryCta: 'View projects',
    secondaryCta: 'Get in touch',
    availability: 'Open to work',
    location: 'Trivandrum, India'
  },
  about: {
    eyebrow: 'About',
    heading: 'Bridging design thinking with technical precision.',
    description:
      "I'm a UI/UX designer with a background in Computer Science, focused on building clean, intuitive, and visually refined digital experiences.",
    extendedBio: [
      'I currently design responsive websites, mobile applications, and admin/ERP dashboards at Zybo. Previously, I architected university web platforms at Amrita Vishwa Vidyapeetham and honed my UX research and interaction design skills at Zoople Technologies.',
      'Outside of client work, I continuously experiment with visual design on Behance, explore emerging AI tools like Claude in design workflows, and study modern micro-interactions and interface patterns.'
    ],
    stats: [
      { value: '3+', label: 'Years Experience' },
      { value: '15+', label: 'Projects Shipped' },
      { value: 'Web & Mobile', label: 'Cross-Platform Focus' }
    ],
    portraitSrc: '/images/profile-color.jpeg'
  },
  contact: {
    eyebrow: 'Connect',
    heading: "Let's make something remarkable together.",
    description:
      "I'm always open to discussing web apps, design systems, early-stage product concepts, or potential collaborations.",
    email: 'harikrishnancherpunkal@gmail.com',
    cta: 'Say hello',
    socialLinks: [
      {
        name: 'LinkedIn',
        href: 'https://www.linkedin.com/in/harikrishnan-s-712135233?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
        label: 'linkedin.com/in/harikrishnan-s'
      },
      {
        name: 'Behance',
        href: 'https://behance.net/harikrishnans',
        label: 'behance.net/harikrishnans'
      },
      {
        name: 'Email',
        href: 'mailto:harikrishnancherpunkal@gmail.com',
        label: 'harikrishnancherpunkal@gmail.com'
      }
    ]
  }
};
