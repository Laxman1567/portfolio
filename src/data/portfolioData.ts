export type SkillCategory = 'all' | 'frontend' | 'backend' | 'database' | 'devops' | 'languages';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'all'>;
  level: number;
  tier: string;
  experience: string;
  summary: string;
  color: string;
  glow: string;
  border: string;
}

export type ProjectCategory = 'all' | 'frontend' | 'fullstack' | 'backend' | 'motion';

export interface ProjectItem {
  id: string;
  title: string;
  kicker: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  year: string;
  image: string;
  description: string;
  overview: string;
  highlights: string[];
  stack: string[];
  liveUrl: string;
  repoUrl: string;
  accent: string;
  glow: string;
  border: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  type: string;
  summary: string;
  achievements: string[];
  stack: string[];
  accent: string;
}

export interface SocialLink {
  id: 'instagram' | 'x' | 'linkedin';
  label: string;
  handle: string;
  url: string;
  color: string;
  glow: string;
  border: string;
}

const withBase = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const PROFILE = {
  name: 'Laxman Kumar',
  shortName: 'Laxman',
  role: 'Full-Stack Developer & UI Engineer',
  location: 'India',
  email: 'laxmanvechalapu94@gmail.com',
  avatar: withBase('/assets/aistudio/an-anime-character-with-black-hair-and-red-eyes-free-vector_ef599ebf.jpg'),
  headline: 'Building expressive web products from backend APIs to crisp motion UI.',
  lead: 'I craft fast, responsive, and colorful digital experiences across the full stack — pairing clean architecture, dependable databases, and fluid interactive interfaces.',
  bioParagraphs: [
    'Full-stack developer building fast, responsive web apps with React, TypeScript, Node.js, SQL/NoSQL databases, and Docker — focused on clean code and smooth user experiences.',
  ],
  highlights: [
    { value: '18+', label: 'Shipped Projects', accent: '#ef233c' },
    { value: '5', label: 'Core Tech Domains', accent: '#ff7b00' },
    { value: '3+', label: 'Years Coding', accent: '#06b6d4' },
    { value: '99%', label: 'Responsive Polish', accent: '#8b5cf6' },
  ],
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@__.lakshman._006',
    url: 'https://www.instagram.com/__.lakshman._006/',
    color: '#e1306c',
    glow: 'rgba(225, 48, 108, 0.42)',
    border: 'rgba(225, 48, 108, 0.5)',
  },
  {
    id: 'x',
    label: 'X',
    handle: '@_Nachindhaa',
    url: 'https://x.com/_Nachindhaa',
    color: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.4)',
    border: 'rgba(56, 189, 248, 0.5)',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/laxman-kumar',
    url: 'https://www.linkedin.com/in/laxman-kumar-b551b3392',
    color: '#0a66c2',
    glow: 'rgba(10, 102, 194, 0.45)',
    border: 'rgba(10, 102, 194, 0.55)',
  },
];

export const SKILL_CATEGORIES: { id: SkillCategory; label: string; color: string }[] = [
  { id: 'all', label: 'All Skills', color: '#ef233c' },
  { id: 'frontend', label: 'Frontend', color: '#f43f5e' },
  { id: 'backend', label: 'Backend', color: '#f97316' },
  { id: 'database', label: 'Database', color: '#06b6d4' },
  { id: 'devops', label: 'DevOps', color: '#8b5cf6' },
  { id: 'languages', label: 'Programming Languages', color: '#eab308' },
];

export const SKILLS: SkillItem[] = [
  // Frontend
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    level: 94,
    tier: 'Expert',
    experience: '3+ years',
    summary: 'Custom hooks, performance memoization, state orchestration, and interactive SPA architecture.',
    color: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.36)',
    border: 'rgba(56, 189, 248, 0.45)',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'frontend',
    level: 86,
    tier: 'Advanced',
    experience: '2+ years',
    summary: 'App Router, server rendering, streaming data routes, and SEO-ready web deployments.',
    color: '#f43f5e',
    glow: 'rgba(244, 63, 94, 0.35)',
    border: 'rgba(244, 63, 94, 0.45)',
  },
  {
    id: 'html5',
    name: 'HTML5',
    category: 'frontend',
    level: 96,
    tier: 'Expert',
    experience: '3.5+ years',
    summary: 'Semantic landmarks, accessible ARIA patterns, forms, and clean SEO document structure.',
    color: '#f97316',
    glow: 'rgba(249, 115, 22, 0.36)',
    border: 'rgba(249, 115, 22, 0.45)',
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'frontend',
    level: 92,
    tier: 'Expert',
    experience: '3.5+ years',
    summary: 'Custom keyframes, glassmorphism, fluid clamp typography, grid layouts, and 60fps transforms.',
    color: '#3b82f6',
    glow: 'rgba(59, 130, 246, 0.36)',
    border: 'rgba(59, 130, 246, 0.45)',
  },

  // Backend
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    level: 90,
    tier: 'Advanced',
    experience: '2.5+ years',
    summary: 'Event-driven backend services, streaming endpoints, auth middleware, and high-throughput APIs.',
    color: '#22c55e',
    glow: 'rgba(34, 197, 94, 0.34)',
    border: 'rgba(34, 197, 94, 0.45)',
  },
  // Database
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'database',
    level: 88,
    tier: 'Advanced',
    experience: '2.5+ years',
    summary: 'Document schema patterns, aggregation pipelines, Atlas search, and Mongoose modeling.',
    color: '#10b981',
    glow: 'rgba(16, 185, 129, 0.35)',
    border: 'rgba(16, 185, 129, 0.45)',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'database',
    level: 85,
    tier: 'Advanced',
    experience: '2+ years',
    summary: 'ACID-compliant tables, stored procedures, foreign keys, and relational reporting queries.',
    color: '#0ea5e9',
    glow: 'rgba(14, 165, 233, 0.35)',
    border: 'rgba(14, 165, 233, 0.45)',
  },
  // DevOps
  {
    id: 'docker',
    name: 'Docker',
    category: 'devops',
    level: 82,
    tier: 'Advanced',
    experience: '2 years',
    summary: 'Multi-stage Dockerfiles, Compose stacks, container networking, and reproducible local builds.',
    color: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.36)',
    border: 'rgba(56, 189, 248, 0.45)',
  },
  {
    id: 'git',
    name: 'Git & GitHub',
    category: 'devops',
    level: 93,
    tier: 'Expert',
    experience: '3+ years',
    summary: 'Branching workflows, PR reviews, interactive rebasing, release tags, and collaborative repos.',
    color: '#f97316',
    glow: 'rgba(249, 115, 22, 0.36)',
    border: 'rgba(249, 115, 22, 0.45)',
  },
  {
    id: 'linux',
    name: 'Linux',
    category: 'devops',
    level: 83,
    tier: 'Advanced',
    experience: '2.5+ years',
    summary: 'Shell scripting, SSH server administration, systemd processes, Nginx proxies, and log debugging.',
    color: '#facc15',
    glow: 'rgba(250, 204, 21, 0.32)',
    border: 'rgba(250, 204, 21, 0.45)',
  },

  // Programming Languages
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'languages',
    level: 91,
    tier: 'Expert',
    experience: '2.5+ years',
    summary: 'Strict generics, discriminated unions, end-to-end typed APIs, and refactor-safe codebases.',
    color: '#3b82f6',
    glow: 'rgba(59, 130, 246, 0.36)',
    border: 'rgba(59, 130, 246, 0.45)',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'languages',
    level: 94,
    tier: 'Expert',
    experience: '3.5+ years',
    summary: 'Modern ESNext async patterns, closures, DOM performance, and browser APIs.',
    color: '#eab308',
    glow: 'rgba(234, 179, 8, 0.36)',
    border: 'rgba(234, 179, 8, 0.45)',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'languages',
    level: 88,
    tier: 'Advanced',
    experience: '3+ years',
    summary: 'Backend scripting, automation tools, FastAPI services, and algorithmic problem solving.',
    color: '#06b6d4',
    glow: 'rgba(6, 182, 212, 0.36)',
    border: 'rgba(6, 182, 212, 0.45)',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'languages',
    level: 82,
    tier: 'Advanced',
    experience: '2+ years',
    summary: 'Object-oriented architecture, collections, concurrency basics, and data-structure rigor.',
    color: '#f97316',
    glow: 'rgba(249, 115, 22, 0.36)',
    border: 'rgba(249, 115, 22, 0.45)',
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'languages',
    level: 79,
    tier: 'Proficient',
    experience: '2 years',
    summary: 'Competitive programming, STL mastery, memory fundamentals, and time-complexity optimization.',
    color: '#8b5cf6',
    glow: 'rgba(139, 92, 246, 0.36)',
    border: 'rgba(139, 92, 246, 0.45)',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'languages',
    level: 87,
    tier: 'Advanced',
    experience: '2.5+ years',
    summary: 'Window functions, CTEs, complex joins, schema migrations, and analytical query design.',
    color: '#14b8a6',
    glow: 'rgba(20, 184, 166, 0.35)',
    border: 'rgba(20, 184, 166, 0.45)',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'exp-1',
    period: '2025 — Present',
    role: 'Full-Stack Developer & Freelance Builder',
    organization: 'Independent Studio',
    location: 'Remote',
    type: 'Full-Stack',
    summary:
      'Designing and shipping custom web platforms, interactive dashboards, and scalable backend APIs for startups and independent creators.',
    achievements: [
      'Delivered end-to-end React, TypeScript, and Node.js applications with sub-second page transitions and full light/dark theme systems.',
      'Built clean MongoDB and MySQL data layers tuned for responsive real-time workflows.',
      'Containerized builds and streamlined deployments using Docker and Linux.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Docker'],
    accent: '#fb923c',
  },
  {
    id: 'exp-4',
    period: '2022 — 2026',
    role: 'B.Tech in Computer Science & Engineering',
    organization: 'Engineering University',
    location: 'India',
    type: 'Education',
    summary:
      'Focused on software engineering, operating systems, database management systems, computer networks, and web technologies.',
    achievements: [
      'Led full-stack capstone projects integrating interactive frontends with relational and NoSQL databases.',
      'Active participant in college coding hackathons and UI engineering showcases.',
    ],
    stack: ['C++', 'SQL', 'OS & Networks', 'DBMS', 'Web Tech'],
    accent: '#38bdf8',
  },
];

export const PROJECT_CATEGORIES: { id: ProjectCategory; label: string; color: string }[] = [
  { id: 'all', label: 'All Work', color: '#ef233c' },
  { id: 'fullstack', label: 'Full-Stack', color: '#ff7b00' },
  { id: 'frontend', label: 'Frontend', color: '#f43f5e' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pulseboard',
    title: 'PulseBoard Analytics',
    kicker: 'Full-Stack SaaS',
    category: 'fullstack',
    categoryLabel: 'Full-Stack',
    year: '2026',
    image: withBase('/src/assets/images/project_pulseboard_analytics_1797954612860.jpg'),
    description:
      'Interactive analytics workspace tracking live metrics, revenue funnels, and multi-series comparisons with smooth dark/light theme support.',
    overview:
      'PulseBoard was built to replace cluttered spreadsheet exports with a crisp real-time telemetry workspace. It pairs a high-density glassmorphic React dashboard with an indexed PostgreSQL aggregation API and Redis caching layer.',
    highlights: [
      'Interactive timeframe slicing with instant cross-chart transitions.',
      'Redis-cached rollups serving filtered queries in under 60ms.',
      'Keyboard-friendly command filtering and responsive mobile drawer.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis'],
    liveUrl: 'https://github.com',
    repoUrl: 'https://github.com',
    accent: '#ff7b00',
    glow: 'rgba(255, 123, 0, 0.34)',
    border: 'rgba(255, 123, 0, 0.48)',
  },
  {
    id: 'veloce',
    title: 'Veloce Storefront',
    kicker: 'E-Commerce Experience',
    category: 'frontend',
    categoryLabel: 'Frontend',
    year: '2025',
    image: withBase('/src/assets/images/project_veloce_commerce_1797954614169.jpg'),
    description:
      'High-contrast sneaker and streetwear storefront featuring instant category filtering, fluid product zoom, and a tactile slide-over bag.',
    overview:
      'Designed around dramatic editorial product framing and effortless shopping speed. Veloce balances bold crimson accents with airy negative space, zero-layout-shift image loading, and spring-animated cart feedback.',
    highlights: [
      'Zero-flicker size/color matrix with animated price updates.',
      'Smooth category and sort transitions powered by Framer Motion.',
      'Full WCAG AA contrast across light and dark shopping views.',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    liveUrl: 'https://github.com',
    repoUrl: 'https://github.com',
    accent: '#ef233c',
    glow: 'rgba(239, 35, 60, 0.35)',
    border: 'rgba(239, 35, 60, 0.5)',
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'connect', label: 'Connect' },
];
