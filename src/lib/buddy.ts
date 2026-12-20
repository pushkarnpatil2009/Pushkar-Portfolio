import { portfolioConfig } from '../data/portfolioData.ts';

export function getBuddyReply(rawQuery: string): string {
  const q = rawQuery.toLowerCase().trim();
  if (!q) {
    return "Ask me anything about Pushkar's projects, education, skills, certificates, or how to get in touch!";
  }

  // Greeting
  if (/^(hi|hello|hey|hola|namaste|yo)\b/.test(q)) {
    return [
      "Hi! I'm Pushkar's AI Buddy.",
      'You can ask me about:',
      '• Featured project: Pushkar Career OS',
      '• Education: B.Tech AI & DS at Zeal College, Pune (Class XII 75%, Class X 91%)',
      '• Skills, 27 certificates, internship status, or contact info',
    ].join('\n');
  }

  // Thanks
  if (/\b(thanks|thank you|thx|ty)\b/.test(q)) {
    return "You're welcome! Let me know if you'd like links to Pushkar Career OS, his certificates, or contact details.";
  }

  // Upcoming / Coming soon project
  if (/\b(coming soon|upcoming|next project|building|working on)\b/.test(q)) {
    return `Beside Pushkar Career OS, Pushkar has a dedicated project slot (${portfolioConfig.upcomingProject.title}): "${portfolioConfig.upcomingProject.message}" You can follow updates on his GitHub: ${portfolioConfig.urls.github}`;
  }

  // Specific projects
  for (const project of portfolioConfig.projects) {
    const titleLower = project.title.toLowerCase();
    const idLower = project.id.toLowerCase();
    if (
      q.includes(titleLower) ||
      q.includes(idLower) ||
      (project.id === 'pushkar-career-os' && (q.includes('career os') || q.includes('careeros')))
    ) {
      return [
        `${project.title} — ${project.tagline}`,
        `${project.summary}`,
        `Technologies: ${project.tags.join(', ')}`,
        project.githubUrl ? `GitHub: ${project.githubUrl}` : '',
        project.liveUrl ? `Live Demo: ${project.liveUrl}` : '',
      ]
        .filter(Boolean)
        .join('\n');
    }
  }

  // All projects
  if (/\b(project|projects|work|built|portfolio)\b/.test(q)) {
    const featured = portfolioConfig.projects[0];
    return [
      `Featured Project: ${featured.title} (${featured.type})`,
      featured.summary,
      [
        featured.liveUrl ? `Live Demo: ${featured.liveUrl}` : '',
        featured.githubUrl ? `GitHub: ${featured.githubUrl}` : '',
      ]
        .filter(Boolean)
        .join(' | '),
      `Next Project: ${portfolioConfig.upcomingProject.title} — ${portfolioConfig.upcomingProject.message}`,
    ]
      .filter(Boolean)
      .join('\n');
  }

  // Education / College / Zeal / B.Tech / 10th / 12th / Scores
  if (/\b(education|college|university|zeal|pune|cgpa|gpa|degree|school|b\.?tech|studying|study|10th|ssc|class x|12th|hsc|class xii|score|scores|marks|percentage|board|academic)\b/.test(q)) {
    const { degree, institution, period, schooling } = portfolioConfig.education;
    return [
      'Education Background:',
      `• ${degree} — ${institution} (${period})`,
      ...schooling.map((s) => `• ${s.level}: ${s.board} (${s.year}) — ${s.score}`),
    ].join('\n');
  }

  // Skills
  if (/\b(skill|skills|tech|stack|language|languages|framework|tool|tools|areas|technologies)\b/.test(q)) {
    return [
      'Technical Skills by Category:',
      ...portfolioConfig.skillGroups.map(
        (g) => `• ${g.category}: ${g.skills.map((s) => s.name).join(', ')}`
      ),
    ].join('\n');
  }

  // Currently learning & Goals
  if (/\b(learning|currently learning|goal|goals|aim|ambition|career goal)\b/.test(q)) {
    return [
      'Currently Learning & Focus Areas:',
      ...portfolioConfig.currentlyLearning.map((l) => `• ${l.topic}: ${l.detail}`),
      'Goals:',
      ...portfolioConfig.professionalGoals.map((g) => `• ${g}`),
    ].join('\n');
  }

  // Experience / Internships
  if (/\b(intern|internship|internships|experience|work history|company|job|opportunity|opportunities)\b/.test(q)) {
    if (portfolioConfig.experience.length === 0) {
      return [
        `${portfolioConfig.upcomingOpportunity.title} (${portfolioConfig.upcomingOpportunity.badge})`,
        portfolioConfig.upcomingOpportunity.message,
        `Contact: ${portfolioConfig.contact.email} | LinkedIn: ${portfolioConfig.urls.linkedin}`,
      ].join('\n');
    }
    const list = portfolioConfig.experience
      .map((e) => `• ${e.role} at ${e.company} (${e.dates})`)
      .join('\n');
    return `Experience listed on the portfolio:\n${list}`;
  }

  // Certificates & Verification
  if (/\b(cert|certificate|certificates|certification|certifications|badge|badges|coursera|google|verify|verification)\b/.test(q)) {
    const count = portfolioConfig.certificates.length;
    const verified = portfolioConfig.certificates.filter((c) => c.verifyUrl);
    return [
      `Pushkar has ${count} certificates and badges across Google, TCS iON / IndiaAI Mission, NIELIT, Intel, Microsoft, Unstop, Google Cloud Skills Boost, CampusCrew, and Zeal College.`,
      verified.length > 0 ? 'Coursera Verification Links:' : '',
      ...verified.map((c) => `• ${c.title}: ${c.verifyUrl}`),
    ]
      .filter(Boolean)
      .join('\n');
  }

  // Achievements & Publications
  if (/\b(achievement|achievements|pack|student developer|award|awards|hack2skill|article|publication|blog|pulse)\b/.test(q)) {
    return [
      'Verified Achievements & Publications:',
      ...portfolioConfig.achievements.map(
        (a) => `• ${a.title} (${a.subtitle}) — ${a.description}${a.proofUrl ? ` ${a.proofUrl}` : ''}`
      ),
    ].join('\n');
  }

  // Resume
  if (/\b(resume|cv|pdf)\b/.test(q)) {
    if (portfolioConfig.contact.resumeUrl) {
      return `You can view Pushkar's resume at ${portfolioConfig.contact.resumeUrl}.`;
    }
    return `Use the Resume button in the Hero section to open Pushkar's academic & technical summary, or email ${portfolioConfig.contact.email} to request a copy.`;
  }

  // Coding profiles / Contact / Email / Socials
  if (/\b(contact|email|mail|reach|github|linkedin|instagram|insta|social|profile|profiles|connect|collaborate|collaboration|website|render)\b/.test(q)) {
    return [
      'Direct Links & Contact:',
      `• Email: ${portfolioConfig.contact.email}`,
      `• LinkedIn: ${portfolioConfig.urls.linkedin}`,
      `• GitHub: ${portfolioConfig.urls.github}`,
      ...(portfolioConfig.urls.instagram
        ? [`• Instagram: ${portfolioConfig.urls.instagram}`]
        : []),
      ...(portfolioConfig.urls.careerOsLive
        ? [`• Featured App (Pushkar Career OS): ${portfolioConfig.urls.careerOsLive}`]
        : []),
    ].join('\n');
  }

  // Location
  if (/\b(location|where|based|city|india|maharashtra)\b/.test(q)) {
    return `Pushkar is based in ${portfolioConfig.personal.location} and studying B.Tech AI & Data Science at ${portfolioConfig.education.institution}.`;
  }

  return [
    "I can only answer using verified details from Pushkar's portfolio.",
    'Try asking about Pushkar Career OS, his 10th/12th/B.Tech education, skills, 27 certificates, internship status, or contact links.',
    `GitHub: ${portfolioConfig.urls.github} | LinkedIn: ${portfolioConfig.urls.linkedin}`,
  ].join('\n');
}
