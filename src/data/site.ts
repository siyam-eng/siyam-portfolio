export interface NavItem {
  label: string;
  href: string;
}

export const SITE = {
  title: 'Siyam Ahmed',
  tagline: 'Full-stack developer and student of English Literature at the University of Dhaka.',
  description:
    'Dual-track digital home of Siyam Ahmed: software engineering case studies, project archive, literary writing, reading shelf, and CV.',
  author: 'Siyam Ahmed',
  location: 'Dhaka, Bangladesh',
  banglaLocation: 'ঢাকা',
  email: 'siyam.eng.du@gmail.com',
  links: {
    github: 'https://github.com/siyam-eng',
    linkedin: 'https://linkedin.com/in/siyam88',
    x: 'https://x.com/siyam_88',
  },
  nav: [
    { label: 'Work', href: '/work' },
    { label: 'Writing', href: '/writing' },
    { label: 'Now', href: '/now' },
    { label: 'About', href: '/about' },
    { label: 'CV', href: '/cv' },
  ] satisfies NavItem[],
} as const;
