import { portfolioConfig } from '../data/portfolioData';

export function getBuddyReply(rawQuery: string): string {
  const q = rawQuery.toLowerCase().trim();
  if (!q) {
    return "Ask me anything about my projects, skills, experience, education, or how to contact me!";
  }

  // Greeting
  if (/^(hi|hello|hey|hola|namaste|yo)\b/.test(q)) {
    return "Hi! I'm Vanshika's AI Buddy. Ask me about my projects (like Vitalis), top skills, internships, or how to get in touch.";
  }

  // Thanks
  if (/\b(thanks|thank you|thx|ty)\b/.test(q)) {
    return "You're welcome! Let me know if you'd like to know more about my work or connect via email.";
  }

  // Specific projects
  for (const project of portfolioConfig.projects) {
    const titleLower = project.title.toLowerCase();
    const idLower = project.id.toLowerCase();
    if (
      q.includes(titleLower) ||
      q.includes(idLower) ||
      (project.id === 'parkinsons-prediction' && q.includes('parkinson')) ||
      (project.id === 'pothole-detection' && q.includes('pothole'))
    ) {
      const links: string[] = [];
      if (project.githubUrl) links.push(`GitHub: ${project.githubUrl}`);
      if (project.liveUrl) links.push(`Live Demo: ${project.liveUrl}`);
      return `I built ${project.title} (${project.tags.join(', ')}). ${project.summary}${
        links.length ? ` ${links.join(' | ')}` : ''
      }`;
    }
  }

  // All projects
  if (/\b(project|projects|work|built|portfolio)\b/.test(q)) {
    const names = portfolioConfig.projects.map((p) => p.title).join(', ');
    return `I've built 5 main projects: ${names}. Ask me about any of them for details!`;
  }

  // Skills
  if (/\b(skill|skills|tech|stack|language|languages|framework|tool|tools|backend|frontend|database)\b/.test(q)) {
    const top = portfolioConfig.skillGroups
      .map((g) => `${g.category}: ${g.skills.map((s) => s.name).join(', ')}`)
      .slice(0, 4)
      .join(' | ');
    return `My core technical skills include ${top}.`;
  }

  // Experience / Internships
  if (/\b(intern|internship|internships|experience|qskill|uptoskills|guesss|work history|company)\b/.test(q)) {
    const list = portfolioConfig.experience
      .map((e) => `${e.role} at ${e.company} (${e.dates})`)
      .join('; ');
    return `I have experience as: ${list}.`;
  }

  // Education / CGPA / VIT
  if (/\b(education|college|university|vit|bhopal|cgpa|gpa|degree|school|b\.?tech)\b/.test(q)) {
    const { degree, institution, period, cgpa } = portfolioConfig.education;
    return `I'm pursuing my ${degree} at ${institution} (${period}) with a current CGPA of ${cgpa}.`;
  }

  // Certificates
  if (/\b(cert|certificate|certificates|certification|oracle|nptel|hackerrank|nss|adviitya)\b/.test(q)) {
    const count = portfolioConfig.certificates.length;
    const sample = portfolioConfig.certificates
      .slice(0, 4)
      .map((c) => c.title)
      .join(', ');
    return `I have ${count} certificates in my portfolio, including ${sample}, and more in the Certificates book.`;
  }

  // LeetCode / DSA / Achievements
  if (/\b(leetcode|dsa|achievement|achievements|problem|problems|healthhack)\b/.test(q)) {
    return `I've solved 300+ DSA problems on LeetCode (${portfolioConfig.urls.leetcode}) and was shortlisted in the Top 20 at HealthHackathon'26.`;
  }

  // Resume
  if (/\b(resume|cv|pdf)\b/.test(q)) {
    return `You can view or download my resume at ${portfolioConfig.contact.resumeUrl}.`;
  }

  // Contact / Email / Socials (never phone number)
  if (/\b(contact|email|mail|reach|linkedin|github|hire|available|availability)\b/.test(q)) {
    return `I'm open to internships and entry-level roles! You can email me at ${portfolioConfig.contact.email}, or connect on LinkedIn (${portfolioConfig.urls.linkedin}) and GitHub (${portfolioConfig.urls.github}).`;
  }

  // Location
  if (/\b(location|where|based|city|india)\b/.test(q)) {
    return `I'm based in ${portfolioConfig.personal.location} and studying at ${portfolioConfig.education.institution}.`;
  }

  return `I don't have that on my portfolio yet. You can email me at ${portfolioConfig.contact.email}.`;
}
