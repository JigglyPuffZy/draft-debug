export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Team', href: '#team' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
] as const

export const services = [
  {
    id: 'research',
    title: 'Editing, methodology, and documentation',
    description:
      'Structured support for theses, papers, and research projects. All chapters are reviewed and fixed — from introduction through conclusion — while keeping academic integrity intact.',
    items: [
      'Research consultation',
      'Paper editing and revision',
      'Methodology review',
      'Literature review support',
      'Data presentation',
      'Citation and reference formatting',
    ],
    cta: 'Ask about research support',
    href: '#contact',
  },
  {
    id: 'web',
    title: 'Web Development',
    description:
      'Production-ready websites and web apps built for speed, responsive layout, and dependable day-to-day use.',
    items: [
      'Business websites',
      'Web applications',
      'WordPress sites',
      'Dashboard interfaces',
      'API integration',
      'Website maintenance',
    ],
    cta: 'Start a web project',
    href: '#contact',
  },
  {
    id: 'mobile',
    title: 'Mobile Development',
    description:
      'Native-feel iOS and Android apps with clean UI, stable performance, and practical feature sets.',
    items: [
      'iOS and Android apps',
      'React Native development',
      'App UI implementation',
      'Backend integration',
      'Performance improvements',
      'Ongoing support',
    ],
    cta: 'Talk about your app',
    href: '#contact',
  },
  {
    id: 'uiux',
    title: 'UI/UX Design',
    description:
      'Wireframes, interfaces, and design systems that make products easier to understand and use.',
    items: [
      'User interface design',
      'User experience planning',
      'Wireframing and prototyping',
      'Design systems',
      'Responsive layouts',
      'Figma files and design handoff',
    ],
    cta: 'Discuss design',
    href: '#contact',
  },
  {
    id: 'custom',
    title: 'Custom Development Solutions',
    description:
      'Dashboards, databases, APIs, and internal tools tailored to how your team actually works.',
    items: [
      'Custom web systems',
      'Database integration',
      'API development',
      'Operational dashboards',
      'Workflow automation',
      'Technical consulting',
    ],
    cta: 'Plan a custom build',
    href: '#contact',
  },
] as const

export type PortfolioCategory = 'development' | 'research'

export type PortfolioPlatformPreview = {
  label: 'Web' | 'Mobile'
  alt: string
  src?: string
  locked?: boolean
  lockedReason?: string
}

export type PortfolioProject = {
  id: string
  title: string
  type: string
  category: PortfolioCategory
  tech: string
  description: string
  accent: string
  locked?: boolean
  lockedReason?: string
  images: PortfolioPlatformPreview[]
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 'vtrack',
    title: 'VTrack',
    type: 'Web & Mobile Application',
    category: 'development' as const,
    tech: 'Flutter · Citations · SMS · Admin Dashboard',
    images: [
      {
        label: 'Web',
        src: '/portfolio/vtrack-web.png',
        alt: 'VTrack web admin dashboard with violation stats, charts, and recent citations',
      },
      {
        label: 'Mobile',
        src: '/portfolio/vtrack-mobile.png',
        alt: 'VTrack mobile app with violator profiles, citations, and search',
      },
    ],
    description:
      'A violator tracking system with a web admin dashboard for fines, reports, and analytics, plus a mobile app for citations, violator search, and field enforcement.',
    accent: '#1e40af',
  },
  {
    id: 'trireg',
    title: 'TriReg',
    type: 'Web & Mobile Application',
    category: 'development' as const,
    tech: 'Flutter · QR Codes · SMS · Admin Dashboard',
    images: [
      {
        label: 'Web',
        src: '/portfolio/trireg.png',
        alt: 'TriReg admin dashboard with barangay distribution and permit application stats',
      },
      {
        label: 'Mobile',
        src: '/portfolio/trireg-mobile.png',
        alt: 'TriReg mobile app with login, digital QR permits, and document upload',
      },
    ],
    description:
      'A digital tricycle registration system with a web admin dashboard and mobile app for driver login, QR permits, document uploads, and SMS notifications.',
    accent: '#2563eb',
  },
  {
    id: 'marians-pottery',
    title: "Marian's Pottery",
    type: 'Mobile Application',
    category: 'development' as const,
    tech: 'BangaMarket · Buyer & Seller · COD · GCash',
    images: [
      {
        label: 'Mobile',
        src: '/portfolio/marians-pottery.png',
        alt: "Marian's Pottery BangaMarket mobile app screens for pottery shopping, cart, and checkout",
      },
    ],
    description:
      'BangaMarket, an online shop mobile app for Santa Maria pottery products with buyer and seller roles, cart, checkout, and order management.',
    accent: '#16a34a',
  },
  {
    id: 'quiz-whirl',
    title: 'Quiz Whirl',
    type: 'Mobile Application',
    category: 'development' as const,
    tech: 'Gamified Learning · Multiple Choice · Drag & Drop · AI Quizzes',
    images: [
      {
        label: 'Mobile',
        src: '/portfolio/quiz-whirl.png',
        alt: 'Quiz Whirl gamified mobile app for reviewer preparation with quiz screens',
      },
    ],
    description:
      'A gamified mobile app that helps secondary and tertiary students review for quizzes and exams through multiple choice, drag-and-drop, and AI-generated personalized quizzes.',
    accent: '#15803d',
  },
]

export const processSteps = [
  {
    step: '01',
    title: 'Discover',
    description: 'We learn what you need and what a good outcome looks like.',
  },
  {
    step: '02',
    title: 'Plan',
    description: 'We agree on scope, timeline, and what you will receive.',
  },
  {
    step: '03',
    title: 'Create',
    description: 'We design, build, or edit the work with your input.',
  },
  {
    step: '04',
    title: 'Review',
    description: 'We share progress, gather feedback, and revise together.',
  },
  {
    step: '05',
    title: 'Deliver',
    description: 'We finalize the work and hand over ready-to-use files.',
  },
] as const

export const teamMembers = [
  {
    id: 'ralph-punzalan',
    image: '/team/ralph-punzalan.png',
    name: 'Ralph Matthew D. Punzalan',
    role: 'Software Developer',
    title: 'Development Lead',
    quote:
      'I turn ideas into websites, apps, and interfaces that people can actually use.',
    focus: [
      'Web and mobile development',
      'UI/UX design',
      'Front-end development',
      'Database integration',
      'Software and product development',
    ],
    technologies: [
      'React.js',
      'React Native',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Firebase',
      'Supabase',
      'WordPress',
      'Figma',
    ],
  },
  {
    id: 'jan-dela-cruz',
    image: '/team/jan-dela-cruz.png',
    name: 'Jan Leianelle Mari P. dela Cruz',
    role: 'Research Specialist',
    title: 'Research Support Lead',
    quote:
      'I help researchers improve their work through consultation, editing, formatting, and documentation.',
    focus: [
      'Research consultation',
      'Paper editing and revision',
      'Methodology review',
      'Data presentation',
      'Citation and formatting',
      'Technical documentation',
    ],
    technologies: [],
  },
] as const

export const faqs = [
  {
    category: 'Services',
    question: 'What kind of work does dNd take on?',
    answer:
      'Research consultation, editing, formatting, and documentation. We also build websites, web apps, mobile apps, UI/UX design, and custom systems.',
  },
  {
    category: 'Policy',
    question: 'Do you write academic papers for students?',
    answer:
      'No. We provide editing, formatting, methodology review, and technical help. We do not write or complete papers for clients to submit as their own work.',
  },
  {
    category: 'Clients',
    question: 'Who do you usually work with?',
    answer:
      'Students, researchers, small businesses, startups, professionals, and project teams.',
  },
  {
    category: 'Process',
    question: 'What does your process look like?',
    answer:
      'Discover, Plan, Create, Review, and Deliver. We align on scope first, do the work with your input, and hand over the finished output.',
  },
  {
    category: 'Technology',
    question: 'What tools do you use for development?',
    answer:
      'React, React Native, Next.js, TypeScript, Tailwind CSS, Firebase, Supabase, and WordPress, depending on the project.',
  },
  {
    category: 'Getting Started',
    question: 'How do I start a project with dNd?',
    answer:
      'Send a message through the contact form with your project type, timeline, budget if you have one, and a short description.',
  },
] as const

export const projectTypes = [
  'Research Support',
  'Website',
  'Web Application',
  'Mobile Application',
  'UI/UX Design',
  'Custom System',
  'Other',
] as const

export const budgetRanges = [
  'Under ₱10,000',
  '₱10,000 – ₱25,000',
  '₱25,000 – ₱50,000',
  '₱50,000 – ₱100,000',
  '₱100,000+',
  'To be discussed',
] as const
