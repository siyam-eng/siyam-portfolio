import type { ImageMetadata } from 'astro';
import midnightManuscriptPreview from '@assets/midnight-manuscript-preview.png';

export type ArchiveArea = 'web' | 'python' | 'mobile' | 'design';

export interface ArchiveEntry {
  title: string;
  year: string;
  area: ArchiveArea;
  visibility: 'Public' | 'Private' | 'Local Studio';
  summary: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  featuredImage?: {
    src: ImageMetadata;
    alt: string;
  };
}

export const ARCHIVE_AREA_LABELS: Record<'all' | ArchiveArea, string> = {
  all: 'All',
  web: 'Full-Stack & Web',
  python: 'Python & Automation',
  mobile: 'Mobile',
  design: 'Design & Themes',
};

export const ARCHIVE_ENTRIES: ArchiveEntry[] = [
  {
    title: 'Midnight Manuscript',
    year: '2026',
    area: 'design',
    visibility: 'Local Studio',
    summary:
      'Dark academia system-wide Omarchy Linux theme built around an 11.94:1 contrast warm calfskin, archival vellum, and aged-brass palette with curated library wallpapers and Hyprland rules.',
    stack: ['Omarchy 4.x', 'TOML', 'Hyprland Lua', 'EB Garamond', 'iA Writer Mono S'],
    featuredImage: {
      src: midnightManuscriptPreview,
      alt: 'Midnight Manuscript dark academia Omarchy Linux theme preview card',
    },
  },
  {
    title: 'StellarX',
    year: '2025',
    area: 'web',
    visibility: 'Public',
    summary:
      'Interactive space-weather learning experience built for NASA Space Apps 2025, guiding students through solar phenomena with stories, simulations, and custom visuals.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    repoUrl: 'https://github.com/siyam-eng/Space-Apps-Website-2025',
    liveUrl: 'https://team.robosuperior.com',
  },
  {
    title: 'Onneshon',
    year: '2024',
    area: 'web',
    visibility: 'Public',
    summary: 'Official static web page for Onneshon with custom layout and responsive CSS.',
    stack: ['HTML', 'CSS', 'Custom Domain'],
    repoUrl: 'https://github.com/siyam-eng/Onneshon',
  },
  {
    title: 'Next.js Dashboard App',
    year: '2025',
    area: 'web',
    visibility: 'Public',
    summary:
      'Full-stack Next.js App Router dashboard implementation featuring server components, routing, and live Vercel deployment.',
    stack: ['Next.js', 'TypeScript', 'React', 'Vercel'],
    repoUrl: 'https://github.com/siyam-eng/nextjs-dashboard-app',
    liveUrl: 'https://nextjs-dashboard-app-eight-sigma.vercel.app',
  },
  {
    title: 'Multi-Step Form',
    year: '2025',
    area: 'web',
    visibility: 'Public',
    summary:
      'Accessible multi-step interactive React and TypeScript form flow with validation, plan toggles, and summary confirmation.',
    stack: ['React', 'TypeScript', 'CSS'],
    repoUrl: 'https://github.com/siyam-eng/multi-step-form-react',
  },
  {
    title: 'Countries Explorer',
    year: '2025',
    area: 'web',
    visibility: 'Public',
    summary:
      'REST Countries browser in React and TypeScript with region filtering, live search, border navigation, and theme switching.',
    stack: ['React', 'TypeScript', 'REST API'],
    repoUrl: 'https://github.com/siyam-eng/countries-api-react',
  },
  {
    title: 'Flutter URL Shortener',
    year: '2021',
    area: 'mobile',
    visibility: 'Public',
    summary:
      'Cross-platform Flutter mobile frontend for shortening and managing links, paired with a custom backend API.',
    stack: ['Flutter', 'Dart', 'REST API'],
    repoUrl: 'https://github.com/siyam-eng/flutter-url-shortener',
  },
  {
    title: 'No-Framework WSGI Web App',
    year: '2021',
    area: 'python',
    visibility: 'Public',
    summary:
      'Minimal web application built directly on Gunicorn and raw WSGI primitives without a web framework to study HTTP routing from scratch.',
    stack: ['Python', 'Gunicorn', 'WSGI', 'HTML'],
    repoUrl: 'https://github.com/siyam-eng/no-framework-web-app',
  },
  {
    title: 'OCR & Barcode Toolkit',
    year: '2021',
    area: 'python',
    visibility: 'Public',
    summary:
      'Python utility for extracting text from images via optical character recognition and generating barcodes and QR codes.',
    stack: ['Python', 'OCR', 'Barcode / QR'],
    repoUrl: 'https://github.com/siyam-eng/OCR',
  },
  {
    title: 'AppStoreScrape',
    year: '2020–2025',
    area: 'python',
    visibility: 'Public',
    summary:
      'Python scraper that accepts mobile app store URLs across Android and iOS storefronts and extracts structured app metadata.',
    stack: ['Python', 'BeautifulSoup', 'Requests'],
    repoUrl: 'https://github.com/siyam-eng/AppStoreScrape',
  },
  {
    title: 'Website Tag Explorer',
    year: '2021',
    area: 'python',
    visibility: 'Public',
    summary:
      'Automated analyzer detecting analytics and marketing tags embedded across target websites.',
    stack: ['Python', 'HTML Parsing'],
    repoUrl: 'https://github.com/siyam-eng/website_tag_explorer',
  },
  {
    title: 'FolderObserver',
    year: '2020',
    area: 'python',
    visibility: 'Public',
    summary:
      'Filesystem watcher script that monitors target directories and automatically routes incoming files into categorized folders.',
    stack: ['Python', 'Filesystem Events'],
    repoUrl: 'https://github.com/siyam-eng/FolderObserver',
  },
];
