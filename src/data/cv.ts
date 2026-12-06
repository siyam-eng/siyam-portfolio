import { SITE } from './site';

export interface CvEducation {
  institution: string;
  degree: string;
  period: string;
  details: string[];
  todo?: string;
}

export interface CvProject {
  name: string;
  stack: string;
  period: string;
  slug: string;
  bullets: string[];
}

export interface CvSkillGroup {
  label: string;
  items: string[];
}

export interface CvExperienceSlot {
  role: string;
  organization: string;
  period: string;
  bullets: string[];
  isTodo?: boolean;
}

export const CV_DATA = {
  name: SITE.author,
  headline: 'Full-Stack Software Developer · Student of English Literature',
  location: SITE.location,
  email: SITE.email,
  github: 'github.com/siyam-eng',
  linkedin: 'linkedin.com/in/siyam88',
  x: 'x.com/siyam_88',
  summary:
    'Undergraduate student in the Department of English at the University of Dhaka and full-stack software builder. Experienced across Python backends (FastAPI, Django/DRF), TypeScript frontends (Svelte, React, Next.js, Astro), native Kotlin Android, Flutter, and Postgres data modeling—building readable systems grounded in real-world workflows.',
  education: [
    {
      institution: 'University of Dhaka',
      degree: 'B.A. (Honours) in English Literature — Department of English',
      period: 'Currently 7th Semester',
      details: [
        'Coursework spanning Romantic & Victorian poetry, Modernist literature, Literary Criticism, Stylistics, and English Language Teaching.',
      ],
      todo: '[TODO: Add enrollment/expected graduation years and CGPA if desired]',
    },
  ] satisfies CvEducation[],
  projects: [
    {
      name: 'BD News Lens & BCS Editorial Studio',
      stack: 'Python, FastAPI, Svelte 5, TypeScript, Neon Postgres, Gemini API',
      period: '2026',
      slug: '/work/bd-news-lens',
      bullets: [
        'Built a bilingual (English & Bangla) news aggregator monitoring 18 portals and 11 opinion feeds with conditional ETag ingestion and cross-lingual clustering.',
        'Designed a quota-lean multi-model LLM cascade with offline TF-IDF + bilingual glossary fallback, deterministic Blindspot detection, and 1-RTT Postgres queries.',
      ],
    },
    {
      name: 'DU English Dept Routine Management Platform',
      stack: 'Django 5.2, DRF, Neon Postgres, FullCalendar, Flutter (Riverpod, Dio)',
      period: '2025–2026',
      slug: '/work/du-routine-management',
      bullets: [
        'Engineered an academic scheduling platform for recurring Sun–Thu timetables, dated cancellations/reschedules, room conflict checks, and multi-role approvals.',
        'Shipped a companion Flutter mobile client with JWT token refresh, offline schedule caching, and local class notifications.',
      ],
    },
    {
      name: 'PhoneDetox',
      stack: 'Kotlin 2.2, Jetpack Compose, Material 3, Room SQLite, Android SDK',
      period: '2026',
      slug: '/work/phonedetox',
      bullets: [
        'Built an open-source, ad-free Android focus blocker with zero internet permission, strict full-screen overlay, emergency-call allowlisting, and weekly midnight-crossing schedules.',
      ],
    },
    {
      name: 'Verse Folio — Poetry Close-Reading Studio',
      stack: 'React 19, TypeScript, Tailwind CSS, IndexedDB, Firebase Auth & Firestore',
      period: '2026',
      slug: '/work/verse-folio',
      bullets: [
        'Created a synchronized 3-column workspace pairing verse lines (with 18 device annotations), plain paraphrase, and critical apparatus with offline-first IndexedDB persistence.',
      ],
    },
    {
      name: 'E-Commerce Order & Shipping Reconciliation Pipeline',
      stack: 'Python, Pandas, Selenium, OpenPyXL, SMTP Automation',
      period: '2026',
      slug: '/work/ecommerce-fulfillment-automation',
      bullets: [
        'Automated multi-portal order and carrier data collection, multi-pass Pandas reconciliation across IDs/tracking/location fallbacks, Excel reporting, and batch customer tracking emails.',
      ],
    },
  ] satisfies CvProject[],
  skills: [
    {
      label: 'Languages',
      items: ['Python', 'TypeScript', 'JavaScript', 'Kotlin', 'Dart', 'SQL', 'HTML / CSS'],
    },
    {
      label: 'Backend & Data',
      items: ['FastAPI', 'Django & DRF', 'PostgreSQL (Neon)', 'SQLite', 'Room ORM', 'Pandas', 'Firestore'],
    },
    {
      label: 'Frontend & Mobile',
      items: ['Svelte 5', 'React', 'Next.js', 'Astro', 'Jetpack Compose', 'Flutter', 'Tailwind CSS'],
    },
    {
      label: 'Tooling & Delivery',
      items: ['Git & GitHub Actions', 'Docker', 'Vercel', 'Heroku', 'Render', 'Linux (Hyprland)'],
    },
  ] satisfies CvSkillGroup[],
  experience: [
    {
      role: '[TODO: Freelance / Internship / Campus Role]',
      organization: '[TODO: Organization or Independent Practice]',
      period: '[TODO: Dates]',
      bullets: [
        '[TODO: Add 2–3 concrete outcomes from freelance Python/full-stack work or university leadership.]',
      ],
      isTodo: true,
    },
  ] satisfies CvExperienceSlot[],
} as const;
