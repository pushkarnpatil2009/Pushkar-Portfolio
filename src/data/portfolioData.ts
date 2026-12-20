export const SITE_URL = 'https://pushkar-patil-ai-ml-engineer-builde.vercel.app/';

export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  type: string;
  category: 'Full-Stack' | 'AI / Machine Learning' | 'Web Application';
  isFeatured?: boolean;
  githubUrl: string;
  liveUrl?: string;
  liveTooltip?: string;
  image: string;
  imageWebp?: string;
  tags: string[];
  summary: string;
  bullets: string[];
  architectureBreakdown?: {
    roles: string[];
    llmLogic: string;
    concurrencyProtection: string;
    metrics: string[];
  };
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  bullets: string[];
  badge?: string;
}

export interface Achievement {
  id: string;
  title: string;
  metric: string;
  subtitle: string;
  description: string;
  category: 'Coding' | 'Hackathon' | 'Leadership' | 'Sports';
  proofUrl?: string;
}

export interface Skill {
  name: string;
  label?: string;
  description?: string;
  highlight?: boolean;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface SchoolingEntry {
  level: string;
  institution?: string;
  board: string;
  year: string;
  score: string;
}

export interface JourneyEntry {
  year: string;
  title: string;
  institution?: string;
  board?: string;
  score?: string;
  scoreLabel?: string;
  tag?: string;
  summary: string;
  facts: [string, string, string];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
  image: string;
  verifyUrl: string;
  description: string;
  covers: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  type: 'INTERNSHIP' | 'LEADERSHIP';
  dates: string;
  bullets: string[];
  tech: string[];
}

export interface EditorialPillar {
  title: string;
  descriptions: string[];
}

export const portfolioConfig = {
  personal: {
    name: 'Pushkar Patil',
    roleTagline: 'AI & ML Engineer',
    location: 'Pune, Maharashtra, India',
    email: '',
    phone: '',
    summary:
      'First-year B.Tech student in Artificial Intelligence and Data Science at Zeal College of Engineering & Research, Pune. Interested in building practical AI-powered products and web applications, while developing foundations in Python, C++, machine learning, data analysis and full-stack development.',
    pitch:
      'An aspiring AI & ML engineer who enjoys turning ideas into useful digital products, learning by building, and exploring the intersection of artificial intelligence and web development.',
    statusBadge: 'OPEN TO LEARNING + COLLABORATIONS',
    metaHeadline: 'AI & ML ENGINEER / ZEAL COLLEGE, PUNE',
    fixedRole: 'AI & ML ENGINEER',
    typewriterRoles: [
      'AI & ML ENGINEER',
      'AI & DATA SCIENCE STUDENT',
      'PYTHON DEVELOPER',
      'WEB APPLICATION BUILDER',
      'ASPIRING FULL-STACK DEVELOPER',
      'LIFELONG LEARNER'
    ],
    photo: {
      src: '/assets/pushkar-cutout.png',
      alt: 'Portrait of Pushkar Patil'
    }
  },

  urls: {
    github: 'https://github.com/pushkarnpatil2009',
    linkedin: '',
    leetcode: '',
    resumePdf: '',
    careerOsGithub: '',
    careerOsLive: 'https://pushkarpatil09.ai.studio',
    portfolioGithub: '',
    portfolioLive: 'https://pushkar-patil-ai-ml-engineer-builde.vercel.app/',
    // Retained as empty compatibility keys in case existing UI components use them.
    vitalisGithub: '',
    vitalisLive: '',
    hisaab360Github: '',
    hisaab360Live: '',
    potholeGithub: '',
    potholeLive: '',
    buildoraGithub: '',
    buildoraLive: '',
    parkinsonsGithub: '',
    hackerrankProof: '',
    healthhackProof: ''
  },

  editorialPillars: [
    {
      title: 'AI-POWERED PRODUCT BUILDING',
      descriptions: [
        'Exploring practical ways to use AI in everyday workflows',
        'Building an AI-enabled personal career and productivity workspace',
        'Learning how to turn AI prototypes into useful applications'
      ]
    },
    {
      title: 'WEB DEVELOPMENT',
      descriptions: [
        'Creating responsive personal and web application experiences',
        'Learning frontend and backend development fundamentals',
        'Using GitHub and modern deployment platforms for projects'
      ]
    },
    {
      title: 'CONTINUOUS TECHNICAL LEARNING',
      descriptions: [
        'Developing programming foundations with Python and C++',
        'Studying AI, machine learning and data analysis',
        'Improving through practical projects and experimentation'
      ]
    }
  ] as EditorialPillar[],

  projects: [
    {
      id: 'pushkar-career-os',
      number: '01',
      title: 'Pushkar Career OS',
      tagline: 'AI-Enabled Personal Career, Learning & Productivity Workspace',
      type: 'AI Productivity Application',
      category: 'AI / Machine Learning',
      isFeatured: true,
      githubUrl: '',
      liveUrl: 'https://pushkarpatil09.ai.studio',
      image: '/assets/projects/pushkar-career-os.png',
      imageWebp: '/assets/projects/pushkar-career-os.webp',
      tags: ['Google AI Studio', 'AI Workflows', 'Progressive Web App', 'Service Worker', 'Web Notifications'],
      summary:
        'A personal AI-enabled workspace created to bring career planning, study planning and productivity workflows together. The app includes a progressive web app experience and browser notification functionality to help surface updates when the workspace is opened.',
      bullets: [
        'Career & Study Workspace: Brings personal learning and career-planning workflows into one application.',
        'Installable PWA: Implemented a Progressive Web App experience with a service worker for supported browsers.',
        'Notification Workflow: Added web-push notification functionality and a startup catch-up sweep to surface relevant updates when the app starts.'
      ]
    },
    {
      id: 'personal-portfolio',
      number: '02',
      title: 'Personal Portfolio Website',
      tagline: 'A Personal Showcase for AI, Data Science and Web Development',
      type: 'Personal Website',
      category: 'Web Application',
      isFeatured: false,
      githubUrl: '',
      liveUrl: 'https://pushkar-patil-ai-ml-engineer-builde.vercel.app/',
      image: '/assets/projects/pushkar-portfolio.png',
      imageWebp: '/assets/projects/pushkar-portfolio.webp',
      tags: ['Web Development', 'Portfolio', 'Vercel', 'GitHub'],
      summary:
        'A deployed personal website intended to present Pushkar’s background, AI and Data Science interests, learning journey and project work in one place.',
      bullets: [
        'Personal Branding: Presents education, technical interests and project work through a dedicated website.',
        'Project Showcase: Provides a central place to share deployed applications and future builds.',
        'Live Deployment: Published on Vercel for public access.'
      ]
    }
  ] as Project[],

  education: {
    institution: 'Zeal College of Engineering & Research, Narhe, Pune',
    degree: 'Bachelor of Technology, Artificial Intelligence & Data Science',
    period: '2026 – Present',
    cgpa: 'Not published yet',
    summary:
      'First-year B.Tech student building foundations in programming, mathematics, data science and artificial intelligence while developing practical projects.',
    schooling: [
      {
        level: 'CLASS XII (HIGHER SECONDARY)',
        board: 'Maharashtra State Board (HSC)',
        year: '2026',
        score: '75%'
      }
    ] as SchoolingEntry[]
  },

  skillGroups: [
    {
      category: 'PROGRAMMING',
      skills: [
        { name: 'Python', label: 'Python', description: 'Actively learning Python for programming, automation and AI/ML foundations.', highlight: true },
        { name: 'C', label: 'C', description: 'Programming language covered in first-year engineering coursework.' },
        { name: 'C++', label: 'C++', description: 'Developing problem-solving and data structures foundations.' },
        { name: 'HTML', label: 'HTML', description: 'Markup fundamentals used while working on web pages.' },
        { name: 'CSS', label: 'CSS', description: 'Styling and layout fundamentals for web interfaces.' }
      ]
    },
    {
      category: 'AI & DATA SCIENCE',
      skills: [
        { name: 'Artificial Intelligence', label: 'AI', description: 'Exploring AI concepts and practical AI-powered application workflows.', highlight: true },
        { name: 'Machine Learning', label: 'ML', description: 'Building foundational knowledge of machine learning concepts.' },
        { name: 'Data Analysis', label: 'Data', description: 'Learning data analysis concepts and workflows.' },
        { name: 'Google AI Studio', label: 'AI Studio', description: 'Used to build and iterate on the Pushkar Career OS application.' }
      ]
    },
    {
      category: 'WEB DEVELOPMENT',
      skills: [
        { name: 'Web Application Development', label: 'Web Apps', description: 'Building and improving personal web application projects.' },
        { name: 'Progressive Web Apps', label: 'PWA', description: 'Implemented installable PWA behavior and service-worker functionality in Pushkar Career OS.' },
        { name: 'Web Notifications', label: 'Notifications', description: 'Implemented browser notification functionality in a personal application.' }
      ]
    },
    {
      category: 'TOOLS & PLATFORMS',
      skills: [
        { name: 'Git', label: 'Git', description: 'Version control in development workflows.' },
        { name: 'GitHub', label: 'GitHub', description: 'Code hosting and developer collaboration; GitHub Student Developer Pack access.' },
        { name: 'Firebase', label: 'Firebase', description: 'Used while working with Firebase database services.' },
        { name: 'Vercel', label: 'Vercel', description: 'Deployment platform used for the personal portfolio website.' },
        { name: 'Canva', label: 'Canva', description: 'Visual design and presentation work.' },
        { name: 'Notion', label: 'Notion', description: 'Planning and organizing learning and project work.' }
      ]
    }
  ] as SkillCategory[],

  statTiles: [
    {
      value: 2,
      suffix: '',
      label: 'PROJECTS SHOWCASED',
      isDecimal: false
    },
    {
      value: 1,
      suffix: '',
      label: 'LIVE AI WORKSPACE',
      isDecimal: false
    },
    {
      value: 4,
      suffix: '',
      label: 'ACTIVE LEARNING AREAS',
      isDecimal: false
    },
    {
      value: 2026,
      suffix: '',
      label: 'B.TECH JOURNEY STARTED',
      isDecimal: false
    }
  ],

  experiences: [] as Experience[],

  achievements: [
    {
      id: 'github-student-pack',
      title: 'GitHub Student Developer Pack',
      metric: 'Access',
      subtitle: 'Student developer benefits',
      description: 'Access to the GitHub Student Developer Pack, recorded in September 2026.',
      category: 'Coding',
      proofUrl: 'https://education.github.com/pack'
    }
  ] as Achievement[],

  workProcess: [
    {
      step: '01',
      title: 'Identify the Problem',
      desc: 'Understand the user need, define the goal and break the idea into manageable tasks.'
    },
    {
      step: '02',
      title: 'Explore & Learn',
      desc: 'Research the concepts, tools and technologies needed to build a practical solution.'
    },
    {
      step: '03',
      title: 'Build a Prototype',
      desc: 'Turn the idea into a working application and connect the required components.'
    },
    {
      step: '04',
      title: 'Test & Improve',
      desc: 'Try real usage scenarios, identify issues and refine the experience.'
    },
    {
      step: '05',
      title: 'Deploy & Keep Learning',
      desc: 'Publish the project, gather feedback and continue improving it with new skills.'
    }
  ],

  quote: {
    text: 'Learn by building. Improve by experimenting. Create with purpose.',
    author: 'Pushkar Patil',
    callout: 'LET’S BUILD SOMETHING MEANINGFUL TOGETHER +'
  },

  aiBuddyKnowledge: {
    systemPrompt: `You are Pushkar's portfolio assistant. Answer questions strictly and factually using the portfolio data. Pushkar Patil is a first-year B.Tech student in Artificial Intelligence & Data Science at Zeal College of Engineering & Research, Pune. He is interested in AI/ML, Python, C++, data analysis and web development. His currently listed projects are Pushkar Career OS, an AI-enabled career and productivity workspace with PWA and notification functionality, and his personal portfolio website. Do not invent internships, certifications, awards, grades, project metrics or technical experience that are not listed in the portfolio. Keep answers concise, friendly and professional.`,
    suggestedQuestions: [
      'Tell me about Pushkar Career OS',
      'What is Pushkar studying at Zeal College?',
      'Which technologies and areas is Pushkar learning?',
      'What projects has Pushkar built?'
    ]
  },

  journey: [
    {
      year: '2026',
      title: 'Class 12 Completed',
      board: 'Maharashtra State Board (HSC)',
      score: '75%',
      scoreLabel: 'Class XII score',
      summary: 'Completed Class 12 under the Maharashtra State Board in 2026.',
      facts: [
        'Completed Higher Secondary education under the Maharashtra State Board.',
        'Scored 75% in Class XII.',
        'Moved forward to undergraduate engineering studies.'
      ]
    },
    {
      year: '2026',
      title: 'B.Tech Journey Begins',
      institution: 'Zeal College of Engineering & Research, Narhe, Pune',
      tag: 'SEPTEMBER 2026',
      summary: 'Started B.Tech in Artificial Intelligence & Data Science at Zeal College of Engineering & Research, Pune.',
      facts: [
        'Programme: B.Tech in Artificial Intelligence & Data Science.',
        'Institution: Zeal College of Engineering & Research, Pune.',
        'Building foundations in programming, engineering mathematics and AI/DS.'
      ]
    },
    {
      year: '2026 – Present',
      title: 'Learning Through Projects',
      tag: 'ONGOING',
      summary: 'Started developing personal digital products while learning programming, AI/ML and web development.',
      facts: [
        'Created Pushkar Career OS as an AI-enabled personal workspace.',
        'Published a personal portfolio website.',
        'Continuing to develop skills through coursework and hands-on practice.'
      ]
    }
  ] as JourneyEntry[],

  certificates: [] as Certificate[],

  experience: [] as ExperienceItem[],

  contact: {
    email: '',
    formspreeId: '',
    resumeUrl: '',
    socials: [
      {
        label: 'GitHub',
        value: 'github.com/pushkarnpatil2009',
        href: 'https://github.com/pushkarnpatil2009',
        external: true
      },
      {
        label: 'Portfolio',
        value: 'pushkar-patil-ai-ml-engineer-builde.vercel.app',
        href: 'https://pushkar-patil-ai-ml-engineer-builde.vercel.app/',
        external: true
      },
      {
        label: 'Career OS',
        value: 'pushkarpatil09.ai.studio',
        href: 'https://pushkarpatil09.ai.studio',
        external: true
      }
    ]
  },

  closing: {
    name: 'Pushkar Patil',
    headline: 'Curious by nature. Building with purpose.',
    subline: 'AI & Data Science · Zeal College of Engineering & Research, Pune',
    instagram: ''
  }
};

export const skillCategories = portfolioConfig.skillGroups.map((group) => ({
  name: group.category,
  skills: group.skills.map((skill) => ({
    name: skill.name,
    label: skill.label || skill.name.split(' ')[0].slice(0, 9),
    desc: skill.description || `${skill.name} learning and development workflows.`
  }))
}));
