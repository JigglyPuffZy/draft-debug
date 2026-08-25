export interface MemberExperience {
  role: string
  company: string
  period: string
  highlights: string[]
}

export interface MemberProject {
  name: string
  role: string
  period: string
  description: string
}

export interface MemberProfile {
  headline: string
  location: string
  phone: string
  email: string
  portfolio?: string
  summary: string
  resumeUrl: string
  experience: MemberExperience[]
  projects: MemberProject[]
  education: {
    degree: string
    school: string
    period: string
  }[]
  certifications: string[]
  skillGroups: { label: string; items: string[] }[]
  achievements: string[]
}

export const memberProfiles: Record<string, MemberProfile> = {
  'ralph-punzalan': {
    headline: 'Full-Stack Web Developer | UI/UX Designer | Video Editor',
    location: 'Centro, Santo Tomas, Isabela',
    phone: '(+63) 945 338 6067',
    email: 'ralphmatthewpunzalan23@gmail.com',
    portfolio: 'https://ralph-matthew-punzalan.vercel.app/',
    summary:
      'Web Developer, UI/UX Designer, and Video Editor with over 3 years of experience building responsive web applications, designing user-friendly interfaces, and creating engaging multimedia content. Proficient in React.js, Next.js, TypeScript, Figma, Adobe Premiere Pro, and DaVinci Resolve, with a passion for delivering high-quality digital solutions.',
    resumeUrl: '/team/ralph-matthew-punzalan-resume.pdf',
    experience: [
      {
        role: 'Web Developer & Video Editor',
        company: 'Department of Science and Technology Region II',
        period: 'Oct 2025 – Jun 2026 (Project-Based)',
        highlights: [
          'Developed the Community Empowerment through Science and Technology (CEST) Dashboard for project tracking, data collection, and report generation.',
          'Designed responsive front-end interfaces and interactive dashboards to improve accessibility and user experience.',
          'Built data visualization and reporting features for real-time project insights and performance metrics.',
          'Collaborated with DOST personnel on requirements, workflows, and program alignment.',
          'Produced and edited promotional videos, event documentation, and multimedia content for DOST programs.',
        ],
      },
      {
        role: 'Front-End Developer',
        company: 'VA4U',
        period: 'Jan 2026 – Jun 2026',
        highlights: [
          'Worked on the Australian Rewards Club website using React and Tailwind CSS.',
          'Redesigned the prize section landing page for stronger visual hierarchy, responsiveness, and accessibility.',
          'Collaborated with design and back-end teams to deliver a consistent, modern platform.',
        ],
      },
      {
        role: 'Junior Front-End Developer',
        company: 'One Over Zero Technologies, Inc.',
        period: '2025 – 2026',
        highlights: [
          'Developed and maintained web applications using React.js, Next.js, TypeScript, and Tailwind CSS.',
          'Built responsive interfaces and reusable components while integrating REST APIs and third-party services.',
          'Participated in testing, debugging, code reviews, and deployment for enterprise applications.',
        ],
      },
      {
        role: 'Front-End Developer, UI/UX & Video Editor',
        company: 'Caribbean Led Solutions',
        period: 'Nov 2024 – Feb 2026',
        highlights: [
          'Designed the Brioray platform UI in Figma and developed it in React, improving onboarding and usability.',
          'Created marketing graphics, infographics, and branded visual assets for campaigns.',
          'Edited promotional and social media videos with motion graphics, transitions, and color correction.',
        ],
      },
      {
        role: 'Secretary / Social Media Manager',
        company: 'LGU Sto. Tomas',
        period: 'Jun 2024 – Aug 2024',
        highlights: [
          'Managed social media content and increased audience reach within two months.',
          'Designed content for SK and barangay initiatives to improve community engagement.',
          'Digitized workflows to make document retrieval faster and operations more efficient.',
        ],
      },
      {
        role: 'Social Media Manager / UI/UX Designer',
        company: 'DILG',
        period: 'Aug 2024 – Nov 2024',
        highlights: [
          'Enhanced internal system design and usability for faster staff navigation.',
          'Managed daily social media content and supported administrative creative tasks.',
        ],
      },
    ],
    projects: [
      {
        name: 'CEST Dashboard',
        role: 'Full-Stack Developer',
        period: 'Apr 2026',
        description:
          'Web-based dashboard for the DOST CEST program with project monitoring, data visualization, analytics, and administrative workflows.',
      },
      {
        name: 'Calora',
        role: 'Full-Stack Developer',
        period: 'May 2026',
        description:
          'Mobile calorie-tracking app built with React Native (Expo) and Supabase for meal logging, nutrition monitoring, and health goals.',
      },
      {
        name: 'Pansi Finder',
        role: 'Full-Stack Developer',
        period: 'Mar 2026',
        description:
          'Location-based food discovery platform for finding nearby pancit restaurants and local eateries with search and filtering.',
      },
      {
        name: 'LaborLinkz',
        role: 'Front-End Developer & UI/UX Designer',
        period: 'Nov 2023 – Jan 2024',
        description:
          'Job-matching app for blue-collar workers using React.js and Figma with role-based dashboards.',
      },
      {
        name: 'Doctor Santi',
        role: 'Full-Stack Developer',
        period: 'Jul 2025',
        description:
          'AI-powered virtual veterinarian platform using React, TypeScript, Node.js, and OpenAI GPT-3.5 for instant pet care advice.',
      },
      {
        name: 'VTrack Web & Mobile',
        role: 'Front-End Developer & UI/UX Designer',
        period: 'Mar 2024 – Jun 2024',
        description:
          'Violator tracking system using Flutter with dashboards, citation tools, and SMS alerts for local government units.',
      },
    ],
    education: [
      {
        degree: 'BS in Information Technology',
        school: 'University of Saint Louis Tuguegarao',
        period: '2020 – 2024',
      },
    ],
    certifications: [
      'Computer System Servicing NC II (Certified, 2023)',
      'Front-End Development',
    ],
    skillGroups: [
      {
        label: 'Front-End Development',
        items: [
          'React.js',
          'Next.js',
          'React Native',
          'Expo',
          'Flutter',
          'Alpine.js',
          'Tailwind CSS',
          'Vite',
          'Framer Motion',
          'HTML5',
          'CSS3',
        ],
      },
      {
        label: 'Programming Languages',
        items: ['JavaScript', 'TypeScript', 'Dart'],
      },
      {
        label: 'UI/UX & Multimedia',
        items: [
          'Figma',
          'Adobe XD',
          'Wireframing',
          'Prototyping',
          'Responsive Design',
          'Adobe Premiere Pro',
          'DaVinci Resolve',
          'CapCut',
        ],
      },
      {
        label: 'Back-End & Databases',
        items: ['Node.js', 'Express.js', 'Firebase', 'Supabase', 'REST APIs'],
      },
      {
        label: 'Tools',
        items: ['GitHub'],
      },
    ],
    achievements: [
      'Awarded Gawad San Luis Award (2024) for innovation in UI/UX design.',
      'Presented LaborLinkz at a national research conference in Boracay.',
    ],
  },
  'jan-dela-cruz': {
    headline:
      'Administrative Officer | Public Administration Graduate | Digital Marketing Assistant',
    location: 'Cagayan, Philippines',
    phone: '(+63) 992 822 0920',
    email: 'janelledcruz09@gmail.com',
    summary:
      'Public Administration graduate with experience in administrative support, digital marketing, and legislative research. Adept at handling office operations, documentation, communication, and coordination tasks. Interested in governance, public service, and organizational development.',
    resumeUrl: '/team/jan-leianelle-dela-cruz-resume.pdf',
    experience: [
      {
        role: 'Office Secretary',
        company: 'F.L. Vargas College Inc.',
        period: 'January 2026 – May 2026',
        highlights: [
          'Performed administrative and clerical functions, including records management, document control, and filing systems.',
          'Prepared, reviewed, and maintained reports, memoranda, official correspondence, and administrative documents.',
          'Coordinated schedules, meetings, appointments, and day-to-day office activities for faculty, staff, and management.',
          'Maintained organized physical and digital records with timely retrieval and compliance with institutional procedures.',
          'Utilized Microsoft Word and Excel to prepare documents, maintain databases, and generate reports.',
        ],
      },
      {
        role: 'Junior Digital Marketing Assistant',
        company: 'Caribbean LED Solutions',
        period: 'April 2025 – December 2025',
        highlights: [
          'Assisted in planning and executing digital marketing campaigns to enhance brand awareness and online visibility.',
          'Created, scheduled, and managed social media content across multiple platforms.',
          'Coordinated with cross-functional teams on marketing materials, promotional content, and campaign assets.',
          'Monitored social media performance and customer engagement to improve content effectiveness.',
          'Supported online branding initiatives and administrative marketing tasks, including content calendars and reports.',
        ],
      },
      {
        role: 'Legislative Research and Policy Division',
        company: 'Office of the Vice-Governor of Cagayan',
        period: 'Internship / On-the-Job Training',
        highlights: [
          'Assisted in conducting legislative and policy research for local government initiatives.',
          'Gathered, organized, and analyzed legal, policy, and administrative documents.',
          'Prepared research summaries, reports, and supporting documentation for policy-related projects.',
          'Performed records management, document filing, data encoding, and drafting of official correspondence.',
          'Collaborated with division personnel while maintaining confidentiality and professionalism.',
        ],
      },
    ],
    projects: [],
    education: [
      {
        degree: 'Professional Education Units',
        school: 'F.L. Vargas College Inc.',
        period: 'Present',
      },
      {
        degree: 'Bachelor of Science in Public Administration (Graduate)',
        school: 'Saint Paul University Philippines',
        period: '2022 – 2025',
      },
      {
        degree: 'Bachelor of Arts in Political Science (80 Units)',
        school: 'Cagayan State University – Carig Campus',
        period: '2020 – 2022',
      },
      {
        degree: 'Senior High School – HUMSS Strand | Top 8',
        school: 'University of Saint Louis Tuguegarao',
        period: '2014 – 2020',
      },
      {
        degree: 'Elementary Education | Batch Salutatorian',
        school: 'Holy Trinity Montessori School',
        period: '2008 – 2014',
      },
    ],
    certifications: [
      'Using AI Responsibly (Google & DICT)',
      'Maximizing Productivity with AI Tools (Google & DICT)',
      'Foundations: Data, Data, Everywhere (Google & DICT)',
      'Working in a Gender-Diverse Environment (E-TESDA)',
      'Receiving and Responding to Workplace Communication (E-TESDA)',
      'Basic Computer Literacy (Infinitech Training Center)',
    ],
    skillGroups: [
      {
        label: 'Administrative & Office',
        items: [
          'Administrative Support',
          'Records and Document Management',
          'Bookkeeping and Documentation',
          'Calendar and Email Management',
          'Data Entry and Database Management',
          'Report Preparation and Office Correspondence',
          'File Organization and Records Management',
        ],
      },
      {
        label: 'Digital & Communication',
        items: [
          'Microsoft Office Suite (Word, Excel, PowerPoint, Outlook)',
          'Research and Documentation',
          'Digital Marketing Assistance',
          'Social Media Management',
          'Public Relations and Stakeholder Coordination',
          'Written and Verbal Communication',
        ],
      },
      {
        label: 'Professional Skills',
        items: [
          'Time Management and Organizational Skills',
          'Attention to Detail',
          'Team Collaboration and Problem-Solving',
        ],
      },
      {
        label: 'Languages',
        items: ['Filipino (Native)', 'English (Professional Working Proficiency)'],
      },
    ],
    achievements: [
      'Senior High School HUMSS Strand, Top 8 at University of Saint Louis Tuguegarao.',
      'Elementary Education, Batch Salutatorian at Holy Trinity Montessori School.',
    ],
  },
}
