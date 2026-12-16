export const SITE = {
  name: 'Sarina Rezanezhad',
  title: 'Frontend Developer | React • Next.js • TypeScript • Node.js',
  email: 'SarinnaRezanezhadfard@gmail.com',
  github: 'https://github.com/Sarina-R',
  linkedin: 'https://www.linkedin.com/in/sarina-rezanezhad-3b5a80316/',
}
export const NAV = [
  ['Home', '/'],
  ['About', '/about'],
  ['Projects', '/projects'],
  ['Experience', '/experience'],
  ['Contact', '/contact'],
] as const

export type Work = {
  id: string
  title: string
  tagline: string
  description: string
  role: string
  tags: string[]
  color: string
  href?: string
  github?: string
  problem: string
  approach: string[]
  results: string[]
}
export const WORKS: Work[] = [
  {
    id: 'exam-management',
    title: 'Exam Management Platform',
    color: '#FF6338',
    tagline: 'Question banks that non-technical staff can trust',
    description:
      'An exam creation and management system with role-based permissions, searchable question banks and a config-driven question editor where each question type renders its own UI and validation.',
    role: 'Frontend Developer',
    tags: ['Next.js', 'React', 'TypeScript', 'React Hook Form', 'Zod'],
    problem:
      "Exam content lived in whatever format the last person used. Adaptive and score-based exams needed different logic, but the UI didn't tell authors which rules applied.",
    approach: [
      'Modeled 11 question types with type-driven correct-answer logic via a shared metadata registry',
      'Branched the exam-connect flow between adaptive and score-based exams inside one two-panel layout',
      'Added a confirmation modal with a live JSON preview so authors see exactly what will publish',
      'Used React Hook Form field arrays to keep large, repeating question sets fast and validated',
    ],
    results: [
      'Non-technical staff author exams without engineering support',
      'Type mistakes are caught before publish, not after a student sees them',
    ],
  },
  {
    id: 'brand-book',
    title: 'JSON-Driven Brand Book Platform',
    color: '#FF4F91',
    tagline: 'An entire branded website generated from simple JSON',
    description:
      'A white-label brand book platform built with Next.js and TypeScript. Themes, colors, typography, layout and content come from configuration, and MDX lets each brand add custom React components.',
    role: 'Frontend Developer',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'MDX', 'JSON-driven'],
    href: 'https://brands.firaworldcup.org/ir',
    github: 'https://github.com/Sarina-R/brand-identity',
    problem:
      'Brand books are often static documents or one-off sites that are hard to reuse. Each brand needed its own identity, typography and components without a new codebase.',
    approach: [
      'JSON-driven architecture: a whole brand book configured through structured data instead of hardcoded pages',
      'Dynamic theming with multiple font roles (headings, paragraphs, other text) propagated through a global design system',
      'Next.js MDX so brands can mix documentation with custom interactive React components',
      'Separated branding configuration, content and presentation logic to keep the platform maintainable',
    ],
    results: [
      'A reusable platform that generates complete brand book websites from configuration data',
      'Reduced the need for a separate website and codebase per brand',
    ],
  },
  {
    id: 'avis-landing',
    title: 'AVIS Landing Pages',
    color: '#3155FF',
    tagline: 'Four products, five landing pages, one animated universe',
    description:
      'Landing pages for AVIS and four related products. I designed and built the experience: a modern, product-focused visual direction brought to life with animation and interactive details.',
    role: 'UI Design & Frontend Development',
    tags: ['Next.js', 'TypeScript', 'Framer Motion', 'Responsive Design'],
    href: 'https://www.avisengine.com/',
    problem:
      'Multiple landing pages had to feel like one ecosystem while each product kept its own identity.',
    approach: [
      'Defined one visual language, then gave each page its own personality',
      'Built five responsive pages from reusable components',
      'Added animation and interactive details for a polished feel',
    ],
    results: [
      'Five landing pages across AVIS and its product ecosystem',
      'Reusable components and patterns that keep the products consistent',
    ],
  },
  {
    id: 'melal-site',
    title: 'Melal Institute Public Site',
    color: '#F7E64B',
    tagline: 'A Persian-first RTL site that actually moves',
    description:
      'The public site for Melal Institute: a bento services grid, an audio-synced story section and a locations directory. All RTL, all animated with intent.',
    role: 'Frontend Developer',
    tags: ['Next.js', 'Framer Motion', 'RTL / Persian', 'Performance'],
    href: 'https://melalinstitute.com/company',
    problem:
      'The previous site read like a translated template: RTL was patched on afterward and the motion felt foreign to a Persian-first audience.',
    approach: [
      'RTL bento services grid with a card stack and cursor-reactive panels',
      'Karaoke-style story section highlighting words in sync with narrated audio',
      'Removed sequential .woff2 font loading and code-split below-the-fold sections with next/dynamic',
    ],
    results: [
      'Motion and grid ordering mirror correctly for RTL instead of being flipped afterward',
      'About page LCP improved after removing the font-loading waterfall',
    ],
  },
  {
    id: 'razavi-ipd',
    title: 'Razavi Hospital International Patient Platform',
    color: '#FF4F91',
    tagline: 'A multilingual healthcare platform reusable across brands',
    description:
      'A dynamic healthcare platform for Razavi Hospital’s International Patient Department, supporting English and Arabic with an architecture built to scale to more languages and brands.',
    role: 'Frontend Developer',
    tags: [
      'Next.js',
      'TypeScript',
      'Internationalization',
      'Jest',
      'Performance',
    ],
    href: 'https://www.razavihospitalipd.com/en',
    problem:
      'International patients needed several languages, and the platform had to support future brands and identities without losing performance or maintainability.',
    approach: [
      'English and Arabic with localized routes, designed to accept more languages',
      'Fully dynamic content and configuration instead of hardcoded pages',
      'Caching and rendering optimizations, plus Jest tests for safer changes',
    ],
    results: [
      'A scalable platform rather than a one-off hospital site',
      'Development and long-term support were later interrupted by external circumstances',
    ],
  },
  {
    id: 'canva-editor',
    title: 'Canva-Like Editor',
    color: '#3155FF',
    tagline: 'Templates generated from configuration',
    description:
      'A Canva-like editor extended with QR code generation and structured, JSON-driven content rendering.',
    role: 'Frontend Developer',
    tags: ['React', 'JSON-driven'],
    github: 'https://github.com/Sarina-R/canva-clone',
    problem:
      'Templates needed to be generated and rendered from structured data rather than built by hand.',
    approach: [
      'QR code generation',
      'Reusable template-generation patterns',
      'Dynamic rendering from structured configuration',
    ],
    results: ['Flexible template generation from configuration data'],
  },
]
export const getWork = (id: string) => WORKS.find((w) => w.id === id)

export const EXPERIENCE = [
  {
    role: 'Frontend Developer',
    org: 'Melal Institute',
    when: 'Apr 2026 – Present',
    color: '#FF6338',
    points: [
      'Build production educational and administrative apps in Next.js, React, TypeScript and Tailwind CSS',
      'Build dashboards, exam-management workflows and role-based interfaces',
      'Create config-driven question editors where UI and validation adapt to the question type',
      'Make deliberate Server/Client Component decisions to control rendering cost',
      'Write Node.js + TypeScript scripts with the Directus SDK to automate CMS data migrations',
      'Process nested JSON and UUID-based assets, generating asset URL fields while preserving existing CMS data',
    ],
  },
  {
    role: 'Frontend Developer',
    org: 'AVIS',
    when: 'Jun 2024 – Feb 2026',
    color: '#F7E64B',
    points: [
      'Built a configuration-driven brand identity platform generating branded sites from centralized JSON',
      'Extended it with MDX for predefined layouts and custom content',
      'Implemented multilingual experiences with localized routes',
      'Turned detailed UI/UX designs into animated production interfaces',
      'Collaborated through GitHub and GitLab workflows',
    ],
  },
  {
    role: 'UI/UX Designer → Frontend Developer',
    org: 'AVIS',
    when: 'Sep 2023 – May 2024',
    color: '#FF4F91',
    points: [
      'Designed interfaces and user flows in Figma',
      'Created responsive layouts and reusable UI patterns',
      'Moved from designing interfaces to implementing them in production',
    ],
  },
]

export const SKILLS = [
  {
    k: 'Frontend Engineering',
    c: '#3155FF',
    items: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Sass',
      'shadcn/ui',
    ],
    note: 'My home turf: production interfaces in React and Next.js, typed end to end.',
  },
  {
    k: 'Architecture',
    c: '#FF6338',
    items: [
      'Component-Based',
      'Reusable Components',
      'Feature-Based',
      'Design Systems',
      'Atomic Design',
      'Responsive Design',
      'Accessibility',
      'UI/UX Implementation',
    ],
    note: 'Structure first: components, features and tokens that keep big apps readable.',
  },
  {
    k: 'Next.js & Performance',
    c: '#F7E64B',
    items: [
      'App Router',
      'Server Components',
      'Client Components',
      'Rendering Strategies',
      'Dynamic Imports',
      'Lazy Loading',
      'Image Optimization',
      'Caching',
      'Data Fetching',
      'State Management',
    ],
    note: 'Server by default, client on purpose. Rendering cost is a design decision.',
  },
  {
    k: 'State & Data',
    c: '#FF4F91',
    items: [
      'Context API',
      'Zustand',
      'SWR',
      'REST API Integration',
      'Axios',
      'JSON-Driven Rendering',
      'Data Transformation',
    ],
    note: 'Turning API and JSON shapes into UI that stays predictable.',
  },
  {
    k: 'Backend & CMS',
    c: '#3155FF',
    items: [
      'Node.js',
      'TypeScript',
      'Directus SDK',
      'Headless CMS',
      'REST APIs',
      'Async/Await',
      'Data Migration',
      'JSON Processing',
      'Regular Expressions',
      'Environment Configuration',
    ],
    note: 'Frontend-first, but comfortable scripting CMS migrations and backend integration.',
  },
  {
    k: 'Forms & Quality',
    c: '#FF6338',
    items: [
      'React Hook Form',
      'Zod',
      'Jest',
      'Storybook',
      'Form Validation',
      'Debugging',
      'Clean Code',
      'Maintainability',
    ],
    note: 'Validated forms, tested behavior, and code the next person can change.',
  },
  {
    k: 'Tools & Collaboration',
    c: '#F7E64B',
    items: [
      'Git',
      'GitHub',
      'GitLab',
      'Branching & Merging',
      'Docker',
      'npm',
      'Figma',
      'MDX',
      'Agile Collaboration',
    ],
    note: 'Figma to pull request, with a team, in short loops.',
  },
]
