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
    email: 'pushkarnpatil2009@gmail.com',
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
    linkedin: 'https://www.linkedin.com/in/pushkar-patil-229b6b40b/',
    leetcode: '',
    resumePdf: '',
    careerOsGithub: 'https://github.com/pushkarnpatil2009/MAKE',
    careerOsLive: 'https://pushkarpatil09.ai.studio',
    portfolioGithub: 'https://github.com/pushkarnpatil2009/MAKE',
    portfolioLive: 'https://pushkar-patil-ai-ml-engineer-builde.vercel.app/'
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
      githubUrl: 'https://github.com/pushkarnpatil2009/MAKE',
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
      githubUrl: 'https://github.com/pushkarnpatil2009/MAKE',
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
        level: 'CLASS X (SECONDARY)',
        board: 'Maharashtra State Board (SSC)',
        year: '2024',
        score: '91%'
      },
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
        { name: 'Generative AI', label: 'GenAI', description: 'Completed Google certifications in Generative AI and applied AI workflows.', highlight: true },
        { name: 'Prompt Engineering', label: 'Prompting', description: 'Completed Google Prompting Essentials and prompt design coursework.' },
        { name: 'Machine Learning', label: 'ML', description: 'Building foundational knowledge of machine learning concepts.' },
        { name: 'Data Analysis', label: 'Data', description: 'Learning data analysis concepts, Looker models, and presentation workflows.' },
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
      value: 27,
      suffix: '',
      label: 'CERTIFICATES & BADGES',
      isDecimal: false
    },
    {
      value: 91,
      suffix: '%',
      label: 'CLASS X (SSC) SCORE',
      isDecimal: false
    },
    {
      value: 75,
      suffix: '%',
      label: 'CLASS XII (HSC) SCORE',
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
    },
    {
      id: 'hack2skill-indiaruns',
      title: 'Hack2Skill Indiaruns LinkedIn Article Challenge',
      metric: 'Participant',
      subtitle: 'LinkedIn Pulse Technical Publication (2026)',
      description: 'Published "Level Up Your Life: How AI Became My Personal Productivity Multiplier" on LinkedIn Pulse as part of the Hack2Skill Indiaruns challenge.',
      category: 'Coding',
      proofUrl: 'https://www.linkedin.com/pulse/level-up-your-life-how-ai-became-my-personal-multiplier-pushkar-patil-ilidf'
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
    systemPrompt: `You are Pushkar's portfolio assistant. Answer questions strictly and factually using the portfolio data. Pushkar Patil is a first-year B.Tech student in Artificial Intelligence & Data Science at Zeal College of Engineering & Research, Pune (2026–Present). He scored 91% in Class X (SSC, Maharashtra State Board, 2024) and 75% in Class XII (HSC, Maharashtra State Board, 2026). He is learning Python, C, C++, Generative AI, Prompt Engineering, Machine Learning, Data Analysis, and Web Development. His listed projects are Pushkar Career OS (AI-enabled career and productivity PWA workspace) and his Personal Portfolio Website. He has 27 listed certificates and badges from Google, TCS iON / IndiaAI Mission, NIELIT, Intel, Microsoft, Unstop, Zeal College, IDC ZCOER, and CampusCrew, plus GitHub Student Developer Pack access and a LinkedIn Pulse article ("Level Up Your Life: How AI Became My Personal Productivity Multiplier") for the Hack2Skill Indiaruns challenge. Do not invent internships or grades not listed in the portfolio.`,
    suggestedQuestions: [
      'What are Pushkar’s 10th, 12th, and B.Tech details?',
      'Tell me about Pushkar Career OS',
      'Which certifications has Pushkar earned?',
      'Which technologies and areas is Pushkar learning?'
    ]
  },

  journey: [
    {
      year: '2024',
      title: 'Class 10 Completed',
      board: 'Maharashtra State Board (SSC)',
      score: '91%',
      scoreLabel: 'Class X (SSC) score',
      summary: 'Completed Class 10 under the Maharashtra State Board with 91%.',
      facts: [
        'Qualification: Secondary School Certificate (SSC).',
        'Board: Maharashtra State Board.',
        'Scored 91% in Class 10.'
      ]
    },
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

  certificates: [
    {
      id: 'certificate-01',
      title: "YUVA AI For All",
      issuer: "TCS iON / IndiaAI Mission",
      date: "Oct 23, 2026",
      category: "AI & Machine Learning",
      image: '/assets/certificates/yuva-ai-for-all-tcs.webp',
      verifyUrl: '',
      description: "Completed the YUVA AI For All course offered by the IndiaAI Mission through TCS iON.",
      covers: []
    },
    {
      id: 'certificate-02',
      title: "Yuva AI for All",
      issuer: "NIELIT",
      date: "Sep 2026",
      category: "AI & Machine Learning",
      image: '',
      verifyUrl: '',
      description: "Certificate of completion. Credential ID: 2026092776229992-112459.",
      covers: []
    },
    {
      id: 'certificate-03',
      title: "AI Appreciate Badge - AI For All",
      issuer: "Intel",
      date: "Jul 2026",
      category: "AI & Machine Learning",
      image: '',
      verifyUrl: '',
      description: "Intel AI For All badge.",
      covers: []
    },
    {
      id: 'certificate-04',
      title: "AI Aware Badge - AI For All",
      issuer: "Intel",
      date: "Jul 2026",
      category: "AI & Machine Learning",
      image: '',
      verifyUrl: '',
      description: "Intel AI For All badge.",
      covers: []
    },
    {
      id: 'certificate-05',
      title: "Certificate of Participation in Main Quiz (15 Questions) of QuizOff 2026 by CampusCrew",
      issuer: "Unstop",
      date: "Jul 19, 2026",
      category: "Professional Development",
      image: '/assets/certificates/quizoff-2026.webp',
      verifyUrl: '',
      description: "Participation certificate. Credential ID: 2d4186ac-6c1c-4869-a46c-01d7bcccc115.",
      covers: []
    },
    {
      id: 'certificate-06',
      title: "AI Skills Fest 2026",
      issuer: "Microsoft",
      date: "Jun 2026",
      category: "AI & Machine Learning",
      image: '',
      verifyUrl: '',
      description: "Microsoft-issued AI Skills Fest 2026 credential.",
      covers: []
    },
    {
      id: 'certificate-07',
      title: "Color Your Skills",
      issuer: "Google Cloud Skills Boost",
      date: "Mar 2025",
      category: "Cloud & DevOps",
      image: '',
      verifyUrl: '',
      description: "Credential ID: 14322628.",
      covers: []
    },
    {
      id: 'certificate-08',
      title: "Skills Boost Arcade Trivia March 2025 Week 1",
      issuer: "Google Cloud Skills Boost",
      date: "Mar 2025",
      category: "Cloud & DevOps",
      image: '',
      verifyUrl: '',
      description: "Credential ID: 14506230.",
      covers: []
    },
    {
      id: 'certificate-09',
      title: "Work Meets Play: Expressive Efficiency",
      issuer: "Google Cloud Skills Boost",
      date: "May 2026",
      category: "Professional Development",
      image: '',
      verifyUrl: '',
      description: "Credential ID: 24543853.",
      covers: []
    },
    {
      id: 'certificate-10',
      title: "Arcade Adventure: Modern App Deployment",
      issuer: "Google Cloud Skills Boost",
      date: "May 2026",
      category: "Cloud & DevOps",
      image: '',
      verifyUrl: '',
      description: "Credential ID: 24549624.",
      covers: []
    },
    {
      id: 'certificate-11',
      title: "Manage Data Models in Looker",
      issuer: "Google",
      date: "Jun 2026",
      category: "Data Analytics",
      image: '',
      verifyUrl: '',
      description: "Credential ID: 24619269.",
      covers: []
    },
    {
      id: 'certificate-12',
      title: "Deploy Kubernetes Applications on Google Cloud",
      issuer: "Google",
      date: "May 30, 2026",
      category: "Cloud & DevOps",
      image: '/assets/certificates/google-deploy-kubernetes.webp',
      verifyUrl: '',
      description: "Credential ID: 24543925.",
      covers: []
    },
    {
      id: 'certificate-13',
      title: "Introduction to Generative AI",
      issuer: "Google",
      date: "May 29, 2026",
      category: "AI & Machine Learning",
      image: '/assets/certificates/google-introduction-generative-ai.webp',
      verifyUrl: '',
      description: "Credential ID: 24508712.",
      covers: []
    },
    {
      id: 'certificate-14',
      title: "Google AI Essentials Specialization",
      issuer: "Google",
      date: "May 2026",
      category: "AI & Machine Learning",
      image: '',
      verifyUrl: 'https://coursera.org/verify/specialization/JLTL2QK83A6J',
      description: "Credential ID: JLTL2QK83A6J.",
      covers: []
    },
    {
      id: 'certificate-15',
      title: "Stay Ahead of the AI Curve",
      issuer: "Google",
      date: "May 2026",
      category: "AI & Machine Learning",
      image: '',
      verifyUrl: '',
      description: "Credential ID: LWXUZ84A57UH.",
      covers: []
    },
    {
      id: 'certificate-16',
      title: "Use AI Responsibly",
      issuer: "Google",
      date: "May 2026",
      category: "AI & Machine Learning",
      image: '',
      verifyUrl: '',
      description: "Credential ID: K0L99KJK6FB6.",
      covers: []
    },
    {
      id: 'certificate-17',
      title: "Discover the Art of Prompting",
      issuer: "Google",
      date: "May 2026",
      category: "Prompt Engineering",
      image: '',
      verifyUrl: '',
      description: "Credential ID: 0SRZSL9I7L1I.",
      covers: []
    },
    {
      id: 'certificate-18',
      title: "Maximize Productivity With AI Tools",
      issuer: "Google",
      date: "May 2026",
      category: "Professional Development",
      image: '',
      verifyUrl: '',
      description: "Credential ID: CNKSZVTAV6QG.",
      covers: []
    },
    {
      id: 'certificate-19',
      title: "Introduction to AI",
      issuer: "Google",
      date: "May 2026",
      category: "AI & Machine Learning",
      image: '',
      verifyUrl: 'https://coursera.org/verify/8TDXII1L7VN0',
      description: "Credential ID: 8TDXII1L7VN0.",
      covers: []
    },
    {
      id: 'certificate-20',
      title: "Google Prompting Essentials",
      issuer: "Google",
      date: "May 2026",
      category: "Prompt Engineering",
      image: '',
      verifyUrl: 'https://coursera.org/verify/E55K8UN1YD9M',
      description: "Credential ID: E55K8UN1YD9M.",
      covers: []
    },
    {
      id: 'certificate-21',
      title: "Use AI as a Creative or Expert Partner",
      issuer: "Google",
      date: "May 2026",
      category: "Prompt Engineering",
      image: '',
      verifyUrl: '',
      description: "Credential ID: O0R32V4PHL1D.",
      covers: []
    },
    {
      id: 'certificate-22',
      title: "Speed Up Data Analysis and Presentation Building",
      issuer: "Google",
      date: "May 2026",
      category: "Data Analytics",
      image: '',
      verifyUrl: '',
      description: "Credential ID: RQJU8JH20R8D.",
      covers: []
    },
    {
      id: 'certificate-23',
      title: "Design Prompts for Everyday Work Tasks",
      issuer: "Google",
      date: "May 2026",
      category: "Prompt Engineering",
      image: '',
      verifyUrl: '',
      description: "Credential ID: 783C22IK08YM.",
      covers: []
    },
    {
      id: 'certificate-24',
      title: "Start Writing Prompts Like a Pro",
      issuer: "Google",
      date: "May 2026",
      category: "Prompt Engineering",
      image: '',
      verifyUrl: '',
      description: "Credential ID: K7UFTP90V5TT.",
      covers: []
    },
    {
      id: 'certificate-25',
      title: "AI Prompt War – Certificate of Participation",
      issuer: "Zeal College of Engineering & Research, Pune",
      date: "Oct 31, 2026",
      category: "Prompt Engineering",
      image: "/assets/certificates/ai-prompt-war.webp",
      verifyUrl: '',
      description: "Participation certificate for AI Prompt War, organized by Zeal College of Engineering & Research, Pune, on October 31, 2026.",
      covers: ["Prompt Engineering", "Artificial Intelligence", "Event Participation"]
    },
    {
      id: 'certificate-26',
      title: "ML UNLOCKED – Certificate of Completion",
      issuer: "Indian Data Club (IDC) – ZCOER Chapter",
      date: "Oct 14, 2026",
      category: "AI & Machine Learning",
      image: "/assets/certificates/ml-unlocked.webp",
      verifyUrl: '',
      description: "Certificate of completion for ML UNLOCKED, organized by the Indian Data Club (IDC) – ZCOER Chapter.",
      covers: ["Machine Learning", "Artificial Intelligence", "Technical Workshop"]
    },
    {
      id: 'certificate-27',
      title: "Fund My Crazy: Grand Ideation Night – Certificate of Participation",
      issuer: "Google Gemini / CampusCrew",
      date: "Sep 5, 2026",
      category: "Innovation & AI",
      image: "/assets/certificates/fund-my-crazy.webp",
      verifyUrl: '',
      description: "Participation certificate recognizing Pushkar's participation in Fund My Crazy: Grand Ideation Night, hosted by CampusCrew in recognition of a selected student idea.",
      covers: ["Innovation", "Ideation", "Google Gemini"]
    }
  ] as Certificate[],

  experience: [] as ExperienceItem[],

  contact: {
    email: 'pushkarnpatil2009@gmail.com',
    formspreeId: '',
    resumeUrl: '',
    socials: [
      {
        label: 'LinkedIn',
        value: 'linkedin.com/in/pushkar-patil-229b6b40b',
        href: 'https://www.linkedin.com/in/pushkar-patil-229b6b40b/',
        external: true
      },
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
