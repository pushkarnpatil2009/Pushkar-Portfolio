export const SITE_URL = 'https://pushkar-patil.onrender.com/';

export interface ProjectWalkthroughStep {
  id: string;
  module: string;
  category: string;
  title: string;
  description: string;
  highlights: string[];
  workflow: string;
}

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
  walkthrough?: ProjectWalkthroughStep[];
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

export interface UpcomingProjectPlaceholder {
  id: string;
  number: string;
  badge: string;
  title: string;
  subtitle: string;
  message: string;
  statusLabel: string;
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
  level?: string;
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
  certificateUrl?: string;
  linkedinUrls?: string[];
}

export interface EditorialPillar {
  title: string;
  descriptions: string[];
}

export interface ProfileLink {
  id: string;
  platform: string;
  handle: string;
  note: string;
  url: string;
}

export interface LearningFocus {
  topic: string;
  detail: string;
}

export const portfolioConfig = {
  personal: {
    name: 'Pushkar Patil',
    roleTagline: 'AI & ML Engineer',
    location: 'Pune, Maharashtra, India',
    email: 'officialpushkar09@gmail.com',
    phone: '',
    summary:
      'First-year B.Tech student in Artificial Intelligence & Data Science at Zeal College of Engineering & Research, Pune (2026–Present). Focused on Python, C++, machine learning foundations, generative AI workflows, and modern web applications.',
    pitch:
      'First-year B.Tech AI & Data Science student at Zeal College of Engineering & Research, Pune — building practical AI-enabled web applications while strengthening foundations in Python, machine learning, and data science.',
    statusBadge: 'Open to Internships',
    metaHeadline: 'AI & DATA SCIENCE · PUNE',
    fixedRole: 'AI & ML Engineer',
    typewriterRoles: [
      'AI & ML Engineer',
      'AI & Data Science Student',
      'Python Developer',
      'Web Application Builder'
    ],
    photo: {
      src: '/assets/pushkar-cutout.png',
      alt: 'Portrait of Pushkar Patil'
    }
  },

  urls: {
    website: 'https://pushkar-patil.onrender.com/',
    github: 'https://github.com/pushkarnpatil2009',
    githubRepo: 'https://github.com/pushkarnpatil2009/Pushkar-Portfolio',
    linkedin: 'https://www.linkedin.com/in/pushkar-patil-229b6b40b/',
    instagram: 'https://www.instagram.com/pushkar_patil95/',
    leetcode: '',
    resumePdf: '',
    careerOsGithub: '',
    careerOsLive: ''
  },

  editorialPillars: [
    {
      title: 'AI-POWERED PRODUCT BUILDING',
      descriptions: [
        'Exploring practical ways to use AI in everyday workflows',
        'Building an AI-enabled personal career and productivity workspace',
        'Turning AI prototypes into usable web applications'
      ]
    },
    {
      title: 'WEB DEVELOPMENT',
      descriptions: [
        'Creating responsive personal and web application experiences',
        'Developing installable Progressive Web App features',
        'Shipping cleanly with Git, GitHub, Vercel, and Render'
      ]
    },
    {
      title: 'CONTINUOUS TECHNICAL LEARNING',
      descriptions: [
        'Strengthening programming foundations with Python, C, and C++',
        'Studying AI, machine learning, and Looker data workflows',
        'Improving through coursework, certifications, and hands-on builds'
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
      image: '/assets/aistudio/Pushkar_Career_OS_Command_Center_ccdbc2a1.png',
      tags: ['Google AI Studio', 'AI Workflows', 'Progressive Web App', 'Service Worker', 'Web Notifications'],
      summary:
        'A personal AI-enabled workspace created to bring career planning, study planning and productivity workflows together. Includes an installable Progressive Web App experience and browser notification workflow to surface updates when the workspace opens.',
      bullets: [
        'Career & Study Workspace: Combines personal learning and career-planning workflows in one unified interface.',
        'Installable PWA: Implemented Progressive Web App support with a service worker for supported browsers.',
        'Notification Workflow: Added web-push notification support and a startup catch-up sweep for timely updates.'
      ]
    }
  ] as Project[],

  // Easy-to-replace placeholder: move future builds into `projects` above when ready.
  upcomingProject: {
    id: 'upcoming-project',
    number: '02',
    badge: 'Coming Soon',
    title: 'Coming Soon — Currently Building',
    subtitle: 'Next Project in Active Development',
    message: 'Currently working on something exciting. Stay tuned!',
    statusLabel: 'In Development'
  } as UpcomingProjectPlaceholder,

  upcomingOpportunity: {
    badge: 'Currently Exploring Opportunities',
    title: 'Internship Opportunities — Coming Soon',
    message:
      'Actively working towards gaining industry experience and contributing to real-world projects.',
    focus: 'AI / Machine Learning · Data Science · Web Development Internships'
  },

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
        board: 'Maharashtra State Board',
        year: '2024',
        score: '91%'
      },
      {
        level: 'CLASS XII (HIGHER SECONDARY)',
        board: 'Maharashtra State Board',
        year: '2026',
        score: '75%'
      }
    ] as SchoolingEntry[]
  },

  // Organized into the 5 core engineering categories. Skill levels reflect verified coursework/projects only.
  skillGroups: [
    {
      category: 'Programming Languages',
      skills: [
        {
          name: 'Python',
          label: 'Python',
          level: 'Active Foundation',
          description: 'Primary language for programming fundamentals, automation, and AI/ML exploration.',
          highlight: true
        },
        {
          name: 'C',
          label: 'C',
          level: 'Academic Foundation',
          description: 'Structured programming fundamentals covered in undergraduate coursework.'
        },
        {
          name: 'C++',
          label: 'C++',
          level: 'Academic Foundation',
          description: 'Developing problem-solving, OOP concepts, and data structures foundations.'
        },
        {
          name: 'HTML',
          label: 'HTML',
          level: 'Project Applied',
          description: 'Semantic markup and accessible structure for web interfaces.'
        },
        {
          name: 'CSS',
          label: 'CSS',
          level: 'Project Applied',
          description: 'Responsive styling and layout workflows for web applications.'
        }
      ]
    },
    {
      category: 'AI & Machine Learning',
      skills: [
        {
          name: 'Artificial Intelligence',
          label: 'AI',
          level: 'Certified Coursework',
          description: 'Completed IndiaAI / TCS iON, NIELIT, Intel, Microsoft, and Google AI foundations.',
          highlight: true
        },
        {
          name: 'Generative AI',
          label: 'GenAI',
          level: 'Certified Coursework',
          description: 'Completed Google Introduction to Generative AI and applied AI workflow training.',
          highlight: true
        },
        {
          name: 'Prompt Engineering',
          label: 'Prompting',
          level: 'Certified Coursework',
          description: 'Completed Google Prompting Essentials specialization and AI Prompt War participation.'
        },
        {
          name: 'Machine Learning',
          label: 'ML',
          level: 'Workshop & Learning',
          description: 'Completed ML UNLOCKED workshop and building foundational ML concepts.'
        },
        {
          name: 'Google AI Studio',
          label: 'AI Studio',
          level: 'Project Applied',
          description: 'Used to design, prototype, and iterate on Pushkar Career OS.'
        }
      ]
    },
    {
      category: 'Data Science',
      skills: [
        {
          name: 'Data Analysis',
          label: 'Data',
          level: 'Certified Coursework',
          description: 'Studied data analysis workflows and Looker data modeling with Google Cloud credentials.'
        }
      ]
    },
    {
      category: 'Web Development',
      skills: [
        {
          name: 'Web Application Development',
          label: 'Web Apps',
          level: 'Project Applied',
          description: 'Building responsive personal web applications and interactive user interfaces.'
        },
        {
          name: 'Progressive Web Apps',
          label: 'PWA',
          level: 'Project Applied',
          description: 'Implemented installable PWA manifests and service workers in Pushkar Career OS.'
        },
        {
          name: 'Web Notifications',
          label: 'Notify',
          level: 'Project Applied',
          description: 'Implemented browser notification delivery and startup catch-up sweeps.'
        }
      ]
    },
    {
      category: 'Tools & Platforms',
      skills: [
        {
          name: 'Git',
          label: 'Git',
          level: 'Project Applied',
          description: 'Version control across personal repositories and project builds.'
        },
        {
          name: 'GitHub',
          label: 'GitHub',
          level: 'Project Applied',
          description: 'Source hosting and collaboration; active GitHub Student Developer Pack member.'
        },
        {
          name: 'Firebase',
          label: 'Firebase',
          level: 'Project Applied',
          description: 'Used while working with cloud database and web hosting workflows.'
        },
        {
          name: 'Vercel',
          label: 'Vercel',
          level: 'Project Applied',
          description: 'Frontend deployment workflows for web builds.'
        },
        {
          name: 'Canva',
          label: 'Canva',
          description: 'Visual communication and presentation asset preparation.'
        },
        {
          name: 'Notion',
          label: 'Notion',
          description: 'Academic note organization and project planning workflows.'
        }
      ]
    }
  ] as SkillCategory[],

  statTiles: [
    {
      value: 1,
      suffix: '',
      label: 'FEATURED PROJECT',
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
      label: 'CLASS X SCORE',
      isDecimal: false
    },
    {
      value: 75,
      suffix: '%',
      label: 'CLASS XII SCORE',
      isDecimal: false
    }
  ],

  achievements: [
    {
      id: 'github-student-pack',
      title: 'GitHub Student Developer Pack',
      metric: 'Verified Access',
      subtitle: 'GitHub Education · Sep 2026',
      description: 'Granted verified student access to the GitHub Student Developer Pack for developer tools and cloud workflows.',
      category: 'Coding',
      proofUrl: 'https://education.github.com/pack'
    },
    {
      id: 'hack2skill-indiaruns',
      title: 'Hack2Skill Indiaruns LinkedIn Article Challenge',
      metric: 'Published Article',
      subtitle: 'LinkedIn Pulse Technical Publication · 2026',
      description:
        'Published "Level Up Your Life: How AI Became My Personal Productivity Multiplier" on LinkedIn Pulse as part of the Hack2Skill Indiaruns challenge.',
      category: 'Coding',
      proofUrl:
        'https://www.linkedin.com/pulse/level-up-your-life-how-ai-became-my-personal-multiplier-pushkar-patil-ilidf'
    }
  ] as Achievement[],

  codingProfiles: [
    {
      id: 'github',
      platform: 'GitHub',
      handle: '@pushkarnpatil2009',
      note: 'Public profile with the portfolio source code, learning repositories, and project updates.',
      url: 'https://github.com/pushkarnpatil2009'
    },
    {
      id: 'linkedin',
      platform: 'LinkedIn',
      handle: 'Pushkar Patil',
      note: 'Academic updates, certifications, and technical Pulse articles.',
      url: 'https://www.linkedin.com/in/pushkar-patil-229b6b40b/'
    }
  ] as ProfileLink[],

  currentlyLearning: [
    {
      topic: 'Python & C++ Problem Solving',
      detail: 'Strengthening core syntax, algorithms, and data structures alongside B.Tech coursework.'
    },
    {
      topic: 'Machine Learning & Data Science',
      detail: 'Building mathematical and analytical foundations from workshops and Looker / AI coursework.'
    },
    {
      topic: 'Generative AI & Prompt Systems',
      detail: 'Applying structured prompting and practical AI studio workflows inside real web apps.'
    },
    {
      topic: 'Modern Web Engineering',
      detail: 'Improving responsive React, TypeScript, and Progressive Web App reliability.'
    }
  ] as LearningFocus[],

  professionalGoals: [
    'Build strong engineering fundamentals across B.Tech AI & Data Science coursework.',
    'Ship practical, well-tested AI and web software projects that solve real workflow needs.',
    'Gain hands-on industry experience through internships, open collaborations, and technical challenges.'
  ],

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
    callout: 'LET’S BUILD SOMETHING MEANINGFUL TOGETHER'
  },

  aiBuddyKnowledge: {
    systemPrompt: `You are Pushkar's portfolio assistant. Answer questions strictly and factually using the portfolio data. Pushkar Patil is a first-year B.Tech student in Artificial Intelligence & Data Science at Zeal College of Engineering & Research, Pune (2026–Present). He scored 91% in Class X (Maharashtra State Board, 2024) and 75% in Class XII (Maharashtra State Board, 2026). His skill areas include Programming Languages (Python, C, C++, HTML, CSS), AI & Machine Learning (AI, Generative AI, Prompt Engineering, Machine Learning, Google AI Studio), Data Science (Data Analysis), Web Development (Web Apps, PWA, Web Notifications), and Tools & Platforms (Git, GitHub, Firebase, Vercel, Canva, Notion). His featured project is Pushkar Career OS (AI-enabled career and productivity PWA workspace), and a second project is marked Coming Soon — Currently Building. He has no prior corporate internships listed yet and is currently exploring internship opportunities. He has 27 listed certificates/badges, GitHub Student Developer Pack access, and a LinkedIn Pulse article ("Level Up Your Life: How AI Became My Personal Productivity Multiplier"). Do not invent internships or grades not listed in the portfolio.`,
    suggestedQuestions: [
      'Tell me about Pushkar Career OS',
      'What is his education background?',
      'Which technical skills does he have?',
      'Show his certificates and verification links',
      'Is he open to internships?',
      'How can I contact Pushkar?'
    ]
  },

  journey: [
    {
      year: '2024',
      title: 'Class 10 Completed',
      board: 'Maharashtra State Board',
      score: '91%',
      scoreLabel: 'Class X score',
      summary: 'Completed Class X under the Maharashtra State Board in 2024 with 91%.',
      facts: [
        'Qualification: Secondary School Certificate (Class X).',
        'Board: Maharashtra State Board.',
        'Score achieved: 91%.'
      ]
    },
    {
      year: '2026',
      title: 'Class 12 Completed',
      board: 'Maharashtra State Board',
      score: '75%',
      scoreLabel: 'Class XII score',
      summary: 'Completed Class XII under the Maharashtra State Board in 2026 with 75%.',
      facts: [
        'Qualification: Higher Secondary Certificate (Class XII).',
        'Board: Maharashtra State Board.',
        'Score achieved: 75%.'
      ]
    },
    {
      year: '2026 – Present',
      title: 'B.Tech in AI & Data Science',
      institution: 'Zeal College of Engineering & Research, Narhe, Pune',
      tag: '2026 – PRESENT',
      summary: 'Pursuing B.Tech in Artificial Intelligence & Data Science at Zeal College of Engineering & Research, Pune.',
      facts: [
        'Programme: B.Tech in Artificial Intelligence & Data Science.',
        'Institution: Zeal College of Engineering & Research, Pune.',
        'Building core foundations in Python, C++, AI/ML, Data Science, and Web Development.'
      ]
    },
    {
      year: 'Ongoing',
      title: 'Building Real Projects & Credentials',
      tag: 'ACTIVE',
      summary: 'Shipping practical applications like Pushkar Career OS while earning verified AI & cloud credentials.',
      facts: [
        'Built Pushkar Career OS as an installable AI-enabled personal workspace.',
        'Earned 27 certificates & badges across Google, TCS iON, NIELIT, Intel, Microsoft, and ZCOER.',
        'Actively exploring internships and collaborative software/AI projects.'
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
      covers: ["Artificial Intelligence", "IndiaAI Mission"]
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
      covers: ["Generative AI", "Google Cloud"]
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
      covers: ["Kubernetes", "Google Cloud"]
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
      id: 'certificate-14',
      title: "Google AI Essentials Specialization",
      issuer: "Google",
      date: "May 2026",
      category: "AI & Machine Learning",
      image: '',
      verifyUrl: 'https://coursera.org/verify/specialization/JLTL2QK83A6J',
      description: "Credential ID: JLTL2QK83A6J.",
      covers: ["AI Essentials", "Productivity", "Prompting"]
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
      covers: ["Artificial Intelligence"]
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
      covers: ["Prompt Engineering"]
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
      covers: ["Data Modeling", "Looker"]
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
    }
  ] as Certificate[],

  experience: [
    {
      id: 'campuscrew-ambassador-2026',
      role: 'CampusCrew Ambassador',
      company: 'CampusCrew · Zeal College of Engineering & Research, Narhe, Pune',
      type: 'LEADERSHIP',
      dates: 'DEC 2026 – PRESENT',
      bullets: [
        'Selected as an official CampusCrew Ambassador in December 2026.',
        'Represents CampusCrew within the Zeal College of Engineering & Research student community.',
        'Role focused on campus representation, student awareness and community engagement.'
      ],
      tech: ['Student Leadership', 'Campus Representation', 'Community Engagement'],
      linkedinUrls: [
        'https://lnkd.in/p/dPCViDt3',
        'https://lnkd.in/p/dHr56RXN'
      ]
    }
  ] as ExperienceItem[],

  contact: {
    email: 'officialpushkar09@gmail.com',
    formspreeId: '',
    resumeUrl: '',
    socials: [
      {
        label: 'Email',
        value: 'officialpushkar09@gmail.com',
        href: 'mailto:officialpushkar09@gmail.com',
        external: true
      },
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
      }
    ]
  },

  closing: {
    name: 'Pushkar Patil',
    headline: 'Curious by nature. Building with purpose.',
    subline: 'B.Tech AI & Data Science · Zeal College of Engineering & Research, Pune',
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
