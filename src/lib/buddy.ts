import { portfolioConfig } from '../data/portfolioData';

export function getBuddyReply(rawQuery: string): string {
  const q = rawQuery.toLowerCase().trim();
  if (!q) {
    return "Ask me anything about Pushkar's projects, skills, education, or learning journey!";
  }

  // Greeting
  if (/^(hi|hello|hey|hola|namaste|yo)\b/.test(q)) {
    return "Hi! I'm Pushkar's AI Buddy. Ask me about Pushkar Career OS, skills, education at Zeal College of Engineering & Research, Pune, or how to find his work.";
  }

  // Thanks
  if (/\b(thanks|thank you|thx|ty)\b/.test(q)) {
    return "You're welcome! Let me know if you'd like to know more about Pushkar's projects or background.";
  }

  // Specific projects
  for (const project of portfolioConfig.projects) {
    const titleLower = project.title.toLowerCase();
    const idLower = project.id.toLowerCase();
    if (
      q.includes(titleLower) ||
      q.includes(idLower) ||
      (project.id === 'pushkar-career-os' && (q.includes('career os') || q.includes('careeros'))) ||
      (project.id === 'personal-portfolio' && q.includes('portfolio website'))
    ) {
      const links: string[] = [];
      if (project.githubUrl) links.push(`GitHub: ${project.githubUrl}`);
      if (project.liveUrl) links.push(`Live Demo: ${project.liveUrl}`);
      return `${project.title} (${project.tags.join(', ')}). ${project.summary}${
        links.length ? ` ${links.join(' | ')}` : ''
      }`;
    }
  }

  // All projects
  if (/\b(project|projects|work|built|portfolio)\b/.test(q)) {
    const names = portfolioConfig.projects.map((p) => p.title).join(' and ');
    const count = portfolioConfig.projects.length;
    return `Pushkar currently showcases ${count} ${count === 1 ? 'project' : 'projects'}: ${names}. Ask me about either of them for details!`;
  }

  // Education / College / Zeal / B.Tech / 10th / 12th / Scores
  if (/\b(education|college|university|zeal|pune|cgpa|gpa|degree|school|b\.?tech|studying|study|10th|ssc|class x|12th|hsc|class xii|score|scores|marks|percentage|board)\b/.test(q)) {
    const { degree, institution, period, cgpa, schooling } = portfolioConfig.education;
    const schoolingText = schooling
      .map((s) => `${s.level} (${s.board}, ${s.year}): ${s.score}`)
      .join('; ');
    return `Pushkar is pursuing his ${degree} at ${institution} (${period}). CGPA: ${cgpa}.${
      schoolingText ? ` Schooling scores — ${schoolingText}.` : ''
    }`;
  }

  // Skills
  if (/\b(skill|skills|tech|stack|language|languages|framework|tool|tools|learning|areas|technologies)\b/.test(q)) {
    const top = portfolioConfig.skillGroups
      .map((g) => `${g.category}: ${g.skills.map((s) => s.name).join(', ')}`)
      .join(' | ');
    return `Pushkar's current technical areas and tools include ${top}.`;
  }

  // Experience / Internships
  if (/\b(intern|internship|internships|experience|work history|company|job)\b/.test(q)) {
    if (portfolioConfig.experience.length === 0) {
      return "There are no internships or work experience entries listed on Pushkar's portfolio yet. He is a first-year B.Tech student building foundations through coursework and personal projects.";
    }
    const list = portfolioConfig.experience
      .map((e) => `${e.role} at ${e.company} (${e.dates})`)
      .join('; ');
    return `Experience listed on the portfolio: ${list}.`;
  }

  // Certificates
  if (/\b(cert|certificate|certificates|certification|certifications|badge|badges|coursera|google)\b/.test(q)) {
    if (portfolioConfig.certificates.length === 0) {
      return "No certificates are listed on Pushkar's portfolio yet.";
    }
    const count = portfolioConfig.certificates.length;
    const issuers = Array.from(new Set(portfolioConfig.certificates.map((c) => c.issuer))).slice(0, 6).join(', ');
    const sample = portfolioConfig.certificates
      .slice(0, 4)
      .map((c) => c.title)
      .join(', ');
    return `Pushkar has ${count} certificates and badges listed across ${issuers}, including ${sample}. Open the Certificates book section to browse all ${count}.`;
  }

  // Achievements & Publications
  if (/\b(achievement|achievements|pack|student developer|award|awards|hack2skill|article|publication|blog|pulse)\b/.test(q)) {
    if (portfolioConfig.achievements.length === 0) {
      return "No achievements are listed on Pushkar's portfolio yet.";
    }
    const list = portfolioConfig.achievements
      .map((a) => `${a.title} — ${a.description}${a.proofUrl ? ` (${a.proofUrl})` : ''}`)
      .join(' ');
    return list;
  }

  // Resume
  if (/\b(resume|cv|pdf)\b/.test(q)) {
    if (portfolioConfig.contact.resumeUrl) {
      return `You can view or download Pushkar's resume at ${portfolioConfig.contact.resumeUrl}.`;
    }
    return "A resume link has not been published on Pushkar's portfolio yet.";
  }

  // Contact / Email / Socials
  if (/\b(contact|email|mail|reach|github|social|connect|collaborate|collaboration)\b/.test(q)) {
    const parts: string[] = [];
    if (portfolioConfig.contact.email) {
      parts.push(`email him at ${portfolioConfig.contact.email}`);
    }
    if (portfolioConfig.urls.github) {
      parts.push(`check out his GitHub (${portfolioConfig.urls.github})`);
    }
    if (portfolioConfig.urls.linkedin) {
      parts.push(`connect on LinkedIn (${portfolioConfig.urls.linkedin})`);
    }
    if (parts.length > 0) {
      return `You can ${parts.join(', or ')}.`;
    }
    return "No public contact details are listed on this portfolio yet.";
  }

  // Location
  if (/\b(location|where|based|city|india|maharashtra)\b/.test(q)) {
    return `Pushkar is based in ${portfolioConfig.personal.location} and studying at ${portfolioConfig.education.institution}.`;
  }

  return portfolioConfig.urls.github
    ? `I don't have that on Pushkar's portfolio yet. You can check his GitHub at ${portfolioConfig.urls.github}.`
    : "I don't have that on Pushkar's portfolio yet.";
}
