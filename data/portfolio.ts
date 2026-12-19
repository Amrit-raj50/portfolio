export type ProjectCategory =
  | 'react'
  | 'react-native'
  | 'experimental'
  | 'hackathon';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  badge: string;
  accentColor: string;
  description: string;
  problem: string;
  role: string;
  outcome: string;
  image?: string;
  imageAlt?: string;
  highlights: string[];
  tech: string[];
  github: string;
  live?: string;
  secondaryRepo?: { label: string; url: string };
}

export interface MergedPR {
  number: string;
  title: string;
  url: string;
  mergedAt: string;
  summary: string;
}

export interface OpenSourceRepo {
  repo: string;
  org: string;
  repoUrl: string;
  stack: string[];
  accentColor: string;
  prs: MergedPR[];
}

export interface SkillGroup {
  category: string;
  subtitle: string;
  accentColor: string;
  items: string[];
}

export interface SkillCertificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  color: string;
  badge: string;
  image: string;
  skills: string[];
  description?: string;
}

export interface HackathonCertificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  position: string;
  repoUrl?: string;
  repoLabel?: string;
  color: string;
  badge: string;
  image: string;
  problem: string;
  solution: string;
  outcome: string;
}

export interface FigmaDesign {
  id: string;
  title: string;
  description: string;
  link: string;
  image: string;
  tag: string;
}

export const SITE_CONFIG = {
  name: 'Amrit Raj',
  brand: 'AR.',
  role: 'Full Stack & React Native Engineer',
  headline: 'Software Engineer · B.E. Computer Engineering Student',
  tagline:
    'Building full-stack React & FastAPI platforms, React Native mobile apps, AI-driven hackathon systems, and upstream open-source contributions.',
  url: 'https://amrit-raj-jh.vercel.app',
  email: 'amrit.raj.cg@gmail.com',
  location: 'Gujarat, India',
  availability: 'Open to software engineering internships · Remote / Gujarat',
  education: {
    degree: 'B.E. in Computer Engineering',
    institution: 'Swaminarayan University, Kalol, Gandhinagar, Gujarat',
    focus: 'Full Stack Web, React Native Mobile & Open-Source Systems',
    period: '2025 – Present',
  },
  resumeUrl: '/Amrit_Raj_Resume.pdf',
  profileImage: '/images/amrit.png',
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/Amrit-raj50',
      handle: '@Amrit-raj50',
    },
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/amrit-raj-5b2993343',
      handle: 'Amrit Raj',
    },
    {
      label: 'Twitter',
      href: 'https://x.com/AmritRaj0017',
      handle: '@AmritRaj0017',
    },
    {
      label: 'LeetCode',
      href: 'https://leetcode.com/u/amritrajjh17/',
      handle: 'amritrajjh17',
    },
  ],
};

export const HERO_STATS = [
  { num: '1,500+', label: 'GitHub Contributions', icon: '⚡' },
  { num: '04', label: 'Upstream Merged PRs', icon: '🔀' },
  { num: '07', label: 'Projects Built', icon: '💻' },
  { num: "WCE '26", label: 'Hackathon Finalist', icon: '🏆' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'React & Frontend',
    subtitle: 'Web interfaces, state, and modern SSR',
    accentColor: '#3fb950',
    items: [
      'React 19',
      'Next.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'Tailwind CSS',
      'Vite',
      'Zustand',
      'React Router',
      'shadcn/ui',
      'HTML5 & CSS3',
    ],
  },
  {
    category: 'React Native & Mobile',
    subtitle: 'Cross-platform mobile apps & device APIs',
    accentColor: '#bb9af7',
    items: [
      'React Native',
      'Expo (SDK 54–58)',
      'Expo Router',
      'NativeWind',
      'React Navigation',
      'Expo Location & Maps',
      'Camera & Image Picker',
      'Audio / Speech & i18next',
      'Capacitor (Android)',
    ],
  },
  {
    category: 'Backend, AI & Databases',
    subtitle: 'APIs, queues, realtime & LLM pipelines',
    accentColor: '#39d353',
    items: [
      'Node.js',
      'Express 5',
      'Python',
      'FastAPI',
      'MongoDB & Mongoose',
      'PostgreSQL & Prisma',
      'Supabase',
      'Socket.io',
      'Redis & BullMQ',
      'JWT & OAuth',
      'Gemini & OpenAI APIs',
    ],
  },
  {
    category: 'Systems & Developer Tools',
    subtitle: 'Open source, DSA & deployment',
    accentColor: '#e0af68',
    items: [
      'Git & GitHub',
      'C++ & C',
      'Docker',
      'Vitest & Cypress',
      'Vercel & Netlify',
      'Postman',
      'Figma',
      'VS Code',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'shree-ram-hardware',
    title: 'Shree Ram Hardware',
    subtitle: 'Full-Stack Store Catalog & Admin Inventory Platform',
    category: 'react',
    categoryLabel: 'Next.js & Full-Stack',
    badge: 'Next.js 16 · Live',
    accentColor: '#e0af68',
    description:
      'Full-stack hardware store catalog with a protected owner admin dashboard. Public storefront with search and category filters, product pages with one-tap WhatsApp/Call enquiry, and admin tools for items, categories and store settings with Cloudinary image uploads.',
    problem: 'Local hardware store had no online catalog; customers could not browse stock or enquire remotely.',
    role: 'Solo — design, Next.js storefront, admin dashboard, auth and deployment.',
    outcome: 'Live storefront with WhatsApp/Call enquiry and owner-managed inventory.',
    image: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Fshree-ram-hardware.vercel.app?w=1200',
    imageAlt: 'Shree Ram Hardware live storefront homepage screenshot',
    highlights: [
      'JWT session auth with rate-limited login, Zod validation and security headers',
      'Dynamic sitemap/robots, SEO metadata and noindex protection on admin routes',
    ],
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'MongoDB', 'Tailwind CSS v4', 'Cloudinary', 'Zod'],
    github: 'https://github.com/Amrit-raj50/shree_ram_hardware',
    live: 'https://shree-ram-hardware.vercel.app',
  },
  {
    id: 'bharatyatra',
    title: 'BharatYatra',
    subtitle: 'Offline-First 1-Stop Train Connection Planner',
    category: 'react-native',
    categoryLabel: 'React Native',
    badge: 'React Native · Expo 58',
    accentColor: '#39d353',
    description:
      'Offline-first planner for Indian Railways passengers when direct trains are unavailable or waitlisted. Searches 8,990 stations, 5,208 trains and 417,080 scheduled stops, rates transfer buffers, and saves journeys offline — in English and Hindi. Planning utility only; it does not book tickets or show live running status.',
    problem: 'Direct trains are often unavailable or waitlisted, and passengers cannot judge whether a 1-stop transfer is safe.',
    role: 'Solo — timetable data pipeline, offline search, UI and Android APK.',
    outcome: 'Offline planner over 8,990 stations / 5,208 trains, in English and Hindi, shipped as an Android APK.',
    image: 'https://raw.githubusercontent.com/Amrit-raj50/Bharat_Yatra/main/docs/screenshots/home.jpg',
    imageAlt: 'BharatYatra app home screen for planning 1-stop train connections',
    highlights: [
      'Rule-based Tight/OK/Comfortable buffer ratings with late-night transfer warnings',
      'Offline SQLite fallback and bookmarks, bilingual English/Hindi UI, Android APK',
    ],
    tech: ['React Native', 'Expo 58', 'TypeScript', 'Node.js', 'MongoDB Atlas', 'SQLite', 'Zustand', 'Jest'],
    github: 'https://github.com/Amrit-raj50/Bharat_Yatra',
  },
  {
    id: 'fieldops',
    title: 'fieldOps',
    subtitle: 'Real-Time Field Operations & GPS Tracking App',
    category: 'react-native',
    categoryLabel: 'React Native',
    badge: 'React Native · Expo',
    accentColor: '#bb9af7',
    description:
      'Role-based mobile platform for Admins, Field Employees, and Clients built with Expo & TypeScript. Supports live GPS location broadcasting on interactive maps, task claiming, photo evidence uploads, and client complaint tracking.',
    problem: 'Field teams were coordinated over calls, with no live location or proof of completed work.',
    role: 'Team build — React Native app and role-based flows for admins, employees and clients.',
    outcome: 'Live GPS tracking, task claiming and photo evidence in one mobile platform.',
    image: 'https://opengraph.githubassets.com/1/Amrit-raj50/fieldOps',
    imageAlt: 'fieldOps GitHub repository preview card',
    highlights: [
      'Three distinct mobile roles with Expo Router & Bottom Tabs',
      'Live GPS coordinates + React Native Maps & image evidence',
    ],
    tech: ['React Native', 'Expo 54', 'TypeScript', 'Expo Router', 'Maps & Location', 'Express 5', 'MongoDB'],
    github: 'https://github.com/Amrit-raj50/fieldOps',
  },
  {
    id: 'tozo',
    title: 'Tozo',
    subtitle: "AI GitHub Repository Analyzer & Contributor's Companion",
    category: 'react',
    categoryLabel: 'React & Full-Stack',
    badge: 'AI + FastAPI',
    accentColor: '#7aa2f7',
    description:
      'Full-stack repository intelligence platform powered by a 12-stage FastAPI MVC pipeline combining AST parsing, Ruff, Radon complexity scoring, Codespell, and concurrent LLM reasoning to onboard open-source contributors faster.',
    problem: 'New contributors waste hours understanding an unfamiliar repository before their first PR.',
    role: 'Solo — FastAPI analysis pipeline and React dashboard.',
    outcome: '12-stage AST/static-analysis + AI repo report, with a live demo.',
    image: 'https://s0.wp.com/mshots/v1/https%3A%2F%2Ftozo.vercel.app%2F?w=1200',
    imageAlt: 'Tozo AI GitHub repository analyzer live homepage screenshot',
    highlights: [
      '12-stage AST, static analysis (Ruff/Radon) & AI reasoning pipeline',
      'GitHub OAuth via Vercel serverless + interactive health dashboard',
    ],
    tech: ['React', 'Tailwind CSS', 'Python', 'FastAPI', 'GitPython', 'OpenAI/Groq', 'SQLite'],
    github: 'https://github.com/Amrit-raj50/Tozo',
    live: 'https://tozo.vercel.app/',
  },
  {
    id: 'leetcompiler',
    title: 'leetCompiler',
    subtitle: 'Dual-Mode Online Code Editor & Compiler',
    category: 'react',
    categoryLabel: 'React & Full-Stack',
    badge: 'Full-Stack React',
    accentColor: '#3fb950',
    description:
      'Browser-based code execution studio supporting JavaScript, Python, C++, and Java with custom stdin, a Monaco Editor workspace, PWA support, and optional JWT + MongoDB Atlas persistence for solved problems, streaks, and revision queues.',
    problem: 'DSA practice means switching tools to run code, track streaks and manage revisions.',
    role: 'Solo — editor, code execution, auth and persistence.',
    outcome: 'Multi-language runner with JWT/MongoDB streaks and revision queues, live.',
    image: 'https://image.thum.io/get/width/1200/crop/675/https://leet-compiler.vercel.app/',
    imageAlt: 'leetCompiler online code editor live homepage screenshot',
    highlights: [
      'Monaco Editor + multi-language execution with stdin',
      'Standalone runner + Integrated JWT/MongoDB Atlas streak mode',
    ],
    tech: ['React 19', 'Vite', 'Monaco Editor', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    github: 'https://github.com/Amrit-raj50/leetCompiler',
    live: 'https://leet-compiler.vercel.app/',
  },
  {
    id: 'samadhan-setu-mobile',
    title: 'Samadhan Setu Mobile',
    subtitle: 'Voice-First Multilingual Civic Reporting App',
    category: 'hackathon',
    categoryLabel: 'Hackathon',
    badge: 'Internal-SIH Winner',
    accentColor: '#3fb950',
    description:
      'Accessible React Native + Expo citizen app designed for low-friction civic reporting with Bhashini regional voice guidance, audio capture, multilingual i18next localization, offline-aware checks, and geotagged multipart photo uploads.',
    problem: 'Civic complaints are hard to file for low-literacy and regional-language users.',
    role: 'Team hackathon build — React Native app flows.',
    outcome: 'Voice-first multilingual civic reporting app; Internal-SIH winner.',
    image: 'https://opengraph.githubassets.com/1/Amrit-raj50/Samadhan_Setu_App',
    imageAlt: 'Samadhan Setu Mobile GitHub repository preview card',
    highlights: [
      'Bhashini voice guide + screen-level audio & i18next localization',
      'Expo 57, NativeWind, SecureStore & geotagged media capture',
    ],
    tech: ['React Native', 'Expo 57', 'TypeScript', 'NativeWind', 'i18next', 'Expo Audio/Speech', 'Location'],
    github: 'https://github.com/Amrit-raj50/Samadhan_Setu_App',
  },
  {
    id: 'india-post-pin-explorer',
    title: 'India Post PIN Explorer',
    subtitle: '155,000+ Pincode Search & Export Platform',
    category: 'react',
    categoryLabel: 'React & Full-Stack',
    badge: 'MERN Stack',
    accentColor: '#ff9e64',
    description:
      'High-speed full-stack directory for searching, filtering, and exporting 155,000+ India Post PIN codes with cascading State, District and Taluk selectors, instant 6-digit lookup, debounced global search, and CSV downloads.',
    problem: 'Searching 155,000+ PIN codes across scattered sources is slow and painful.',
    role: 'Solo — MERN search and export platform.',
    outcome: 'Cascading State/District/Taluk search with CSV export, live demo.',
    image: 'https://image.thum.io/get/width/1200/crop/675/https://pincode-india7.netlify.app/',
    imageAlt: 'India Post PIN Explorer live search homepage screenshot',
    highlights: [
      'Cascading State/District/Taluk APIs & debounced global search',
      'One-click CSV export backed by Express 5 + MongoDB indexing',
    ],
    tech: ['React 19', 'Vite', 'Node.js', 'Express 5', 'MongoDB', 'Mongoose'],
    github: 'https://github.com/Amrit-raj50/pincode',
    live: 'https://pincode-india7.netlify.app/',
  },
];

export const OPEN_SOURCE_PRS: OpenSourceRepo[] = [
  {
    repo: 'git/git.github.io',
    org: 'Git',
    repoUrl: 'https://github.com/git/git.github.io',
    stack: ['Jekyll', 'JavaScript', 'CSS', 'Markdown'],
    accentColor: '#ff9e64',
    prs: [
      {
        number: '#873',
        title: 'Add CONTRIBUTING.md with community contribution guidelines',
        url: 'https://github.com/git/git.github.io/pull/873',
        mergedAt: 'Oct 5, 2026',
        summary: 'Documented PR/email-patch workflows, local Jekyll setup, and Git Rev News guidelines.',
      },
      {
        number: '#861',
        title: 'Integrate Prism.js syntax highlighting for fenced code blocks',
        url: 'https://github.com/git/git.github.io/pull/861',
        mergedAt: 'Sep 14, 2026',
        summary: 'Added language-aware Prism.js highlighting across site code blocks (fixes #490).',
      },
    ],
  },
  {
    repo: 'fossasia/scrum_helper',
    org: 'FOSSASIA',
    repoUrl: 'https://github.com/fossasia/scrum_helper',
    stack: ['JavaScript', 'WebExtension', 'Tauri', 'Biome'],
    accentColor: '#3fb950',
    prs: [
      {
        number: '#867',
        title: 'Updated CONTRIBUTING.md with Vitest, Biome & Tauri workflows',
        url: 'https://github.com/fossasia/scrum_helper/pull/867',
        mergedAt: 'Sep 23, 2026',
        summary: 'Added testing, formatting, Opera build, and Rust/Tauri desktop instructions (fixes #863).',
      },
    ],
  },
  {
    repo: 'fossasia/eventyay-checkin',
    org: 'FOSSASIA',
    repoUrl: 'https://github.com/fossasia/eventyay-checkin',
    stack: ['Vite', 'Tailwind CSS', 'Docker', 'Vitest'],
    accentColor: '#7aa2f7',
    prs: [
      {
        number: '#155',
        title: 'Update README with setup guides, prerequisites & station workflows',
        url: 'https://github.com/fossasia/eventyay-checkin/pull/155',
        mergedAt: 'Sep 13, 2026',
        summary: 'Documented kiosk badge printing, attendee check-in, and exhibitor lead scanning setup.',
      },
    ],
  },
];

export const SKILL_CERTIFICATES: SkillCertificate[] = [
  {
    id: 'sc-react',
    title: 'Frontend Developer (React)',
    issuer: 'HackerRank',
    date: 'April 2026',
    color: '#3fb950',
    badge: 'REACT',
    image: '/images/fron.png',
    skills: ['React.js', 'JavaScript', 'CSS', 'Frontend Architecture'],
    description:
      'Earned the HackerRank Frontend Developer (React) certification validating component design, hooks, and modern frontend engineering.',
  },
  {
    id: 'sc-ai',
    title: 'AI Foundations',
    issuer: 'Simplilearn SkillUP',
    date: '28th July 2025',
    credentialId: 'Code: 8696924',
    color: '#e0af68',
    badge: 'AI',
    image: '/images/cert_simplilearn.png',
    skills: ['Artificial Intelligence', 'Machine Learning', 'AI Concepts'],
  },
  {
    id: 'sc-python',
    title: 'Python Programming',
    issuer: 'Reliance Foundation Skilling Academy',
    date: '20th June 2025',
    credentialId: 'ID: RFSA000228747',
    color: '#3fb950',
    badge: 'PY',
    image: '/images/cert_reliance.png',
    skills: ['Python', 'Programming', 'Problem Solving'],
  },
];

export const HACKATHON_CERTIFICATES: HackathonCertificate[] = [
  {
    id: 'hc-wce',
    title: 'WCE National Level Hackathon 2026 (Vision 2026)',
    issuer: 'Walchand College of Engineering, Sangli',
    date: '20th–21st March 2026',
    position: 'Finalist',
    repoUrl: 'https://github.com/Amrit-raj50/Sanjeevani_Su_Startup',
    repoLabel: 'View Repo',
    color: '#7aa2f7',
    badge: 'WCE',
    image: '/images/walchand.jpeg',
    problem:
      'Critical delay in accessing patient medical history and coordinating emergency response during road accidents.',
    solution:
      'Built Sanjeevani, an AI-powered emergency healthcare ecosystem combining facial biometrics, live SOS GPS tracking, Gemini predictive triage, and geo-fenced blood donor alerts.',
    outcome:
      'Selected as a Finalist with a working Supabase + Gemini AI + Android Capacitor prototype.',
  },
  {
    id: 'hc-su',
    title: 'SU_HACKATHON — 2026',
    issuer: 'Sangam University, Bhilwara',
    date: '14th–15th March 2026',
    position: 'Participation',
    repoUrl: 'https://github.com/Amrit-raj50/Sanjeevani_Su_Startup',
    repoLabel: 'View Repo',
    color: '#3fb950',
    badge: 'SU',
    image: '/images/su_hackathon.jpeg',
    problem:
      'Fragmented emergency coordination between bystanders, ambulances, hospitals, and pharmacies during trauma events.',
    solution:
      'Designed the Sanjeevani healthcare platform for QR emergency health profiles, live hospital bed status, and coordinated emergency contact alerts.',
    outcome:
      'Delivered a working TypeScript + React + Supabase platform that evolved into our WCE Finalist build.',
  },
  {
    id: 'hc-ieee',
    title: 'Electrosphere 2026',
    issuer: 'IEEE Student Branch',
    date: '27th–28th January 2026',
    position: 'Participation',
    color: '#bb9af7',
    badge: 'IEEE',
    image: '/images/electrosphere.jpeg',
    problem:
      'Manual inspection delays when detecting structural micro-cracks in industrial manufacturing components.',
    solution:
      'Prototyped a computer vision inspection workflow for automated defect logging and industrial monitoring.',
    outcome:
      'Strengthened practical experience in computer vision pipelines for industrial diagnostics.',
  },
];

export const FIGMA_DESIGNS: FigmaDesign[] = [
  {
    id: 'fig-chat',
    title: 'Modern Chat App UI',
    tag: 'Mobile UI',
    description:
      'Dark-themed mobile messaging interface crafted with glassmorphic surfaces, live presence indicators, and clean conversation flows.',
    link: 'https://www.figma.com/design/V4dFQRdvATMqSQMHiPK6qd/Untitled?node-id=305-8&t=n7pxC58FEA7ikjtW-1',
    image: '/images/chat_app.png',
  },
  {
    id: 'fig-edskills',
    title: 'Ed-Skills Learning Platform',
    tag: 'Web UX',
    description:
      'Student learning dashboard design featuring course progress tracking, modular skill paths, and structured UX wireframes.',
    link: 'https://www.figma.com/design/V4dFQRdvATMqSQMHiPK6qd/Untitled?node-id=0-1&t=n7pxC58FEA7ikjtW-1',
    image: '/images/edskills_app.png',
  },
  {
    id: 'fig-ecommerce',
    title: 'Premium E-Commerce Concept',
    tag: 'Product Design',
    description:
      'Clean storefront interface focusing on visual hierarchy, intuitive product discovery, and streamlined checkout flows.',
    link: 'https://www.figma.com/design/V4dFQRdvATMqSQMHiPK6qd/Untitled?node-id=0-1&t=n7pxC58FEA7ikjtW-1',
    image: '/images/e-commerce.png',
  },
];

export const NAV_LINKS = [
  { name: 'Work', href: '/projects' },
  { name: 'Open Source', href: '/open-source' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];
