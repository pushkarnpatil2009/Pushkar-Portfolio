import { portfolioConfig } from '../data/portfolioData.ts';

function toPdfAscii(input: string): string {
  return input
    .replace(/[–—]/g, '-')
    .replace(/·/g, '|')
    .replace(/•/g, '*')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[^\x20-\x7E]/g, ' ');
}

function escapePdfString(input: string): string {
  return toPdfAscii(input)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = toPdfAscii(text).trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = words[0];

  for (let i = 1; i < words.length; i++) {
    const candidate = `${current} ${words[i]}`;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[i];
    }
  }
  lines.push(current);
  return lines;
}

export function generateResumePdfBytes(): Uint8Array {
  const { personal, urls, education, projects, skillGroups, achievements, certificates } =
    portfolioConfig;
  const featured = projects[0];

  const ops: string[] = [];
  let y = 748;
  const leftX = 48;
  const rightEdge = 564;

  const drawText = (
    text: string,
    x: number,
    yPos: number,
    font: 'F1' | 'F2',
    size: number,
    colorRgb = '0.1 0.1 0.1'
  ) => {
    ops.push(
      `BT /${font} ${size} Tf ${colorRgb} rg 1 0 0 1 ${x} ${yPos} Tm (${escapePdfString(text)}) Tj ET`
    );
  };

  const drawRule = (yPos: number, rgb = '0.55 0.05 0.1') => {
    ops.push(`${rgb} RG 1 w ${leftX} ${yPos} m ${rightEdge} ${yPos} l S`);
  };

  const drawSectionHeading = (title: string) => {
    y -= 10;
    drawText(title.toUpperCase(), leftX, y, 'F2', 10, '0.55 0.05 0.1');
    y -= 5;
    drawRule(y, '0.82 0.82 0.82');
    y -= 13;
  };

  // Header
  drawText(personal.name.toUpperCase(), leftX, y, 'F2', 20, '0.07 0.07 0.07');
  y -= 16;
  drawText(
    `${education.degree} | ${education.institution}`,
    leftX,
    y,
    'F1',
    9.5,
    '0.35 0.35 0.35'
  );
  y -= 13;
  drawText(
    `${personal.location}  |  ${personal.email}`,
    leftX,
    y,
    'F1',
    9,
    '0.25 0.25 0.25'
  );
  y -= 12;
  drawText(
    `GitHub: ${urls.github}  |  LinkedIn: ${urls.linkedin}`,
    leftX,
    y,
    'F1',
    8.5,
    '0.3 0.3 0.3'
  );
  y -= 8;
  drawRule(y);
  y -= 10;

  // Profile Summary
  drawSectionHeading('Profile Summary');
  for (const line of wrapText(personal.summary, 94)) {
    drawText(line, leftX, y, 'F1', 9.5);
    y -= 12.5;
  }

  // Education
  drawSectionHeading('Education');
  drawText(
    `${education.degree} (${education.period})`,
    leftX,
    y,
    'F2',
    9.5
  );
  y -= 12;
  drawText(education.institution, leftX + 8, y, 'F1', 9, '0.3 0.3 0.3');
  y -= 13;

  for (const s of [...education.schooling].reverse()) {
    drawText(
      `${s.level} - ${s.board} (${s.year}) : ${s.score}`,
      leftX,
      y,
      'F1',
      9.2
    );
    y -= 12.5;
  }

  // Featured Project
  if (featured) {
    drawSectionHeading('Featured Project');
    drawText(`${featured.title} - ${featured.tagline}`, leftX, y, 'F2', 9.5);
    y -= 12;
    if (featured.githubUrl) {
      drawText(`Source: ${featured.githubUrl}`, leftX + 8, y, 'F1', 8.5, '0.3 0.3 0.3');
      y -= 12;
    }
    for (const line of wrapText(featured.summary, 94)) {
      drawText(line, leftX, y, 'F1', 9);
      y -= 12;
    }
    for (const bullet of featured.bullets) {
      const wrapped = wrapText(bullet, 90);
      wrapped.forEach((line, idx) => {
        drawText(idx === 0 ? `* ${line}` : `  ${line}`, leftX + 6, y, 'F1', 8.8);
        y -= 11.5;
      });
    }
  }

  // Technical Skills
  drawSectionHeading('Technical Skills');
  for (const group of skillGroups) {
    const lineText = `${group.category}: ${group.skills.map((s) => s.name).join(', ')}`;
    for (const line of wrapText(lineText, 94)) {
      drawText(line, leftX, y, 'F1', 9);
      y -= 12;
    }
  }

  // Achievements & Certifications
  drawSectionHeading(`Achievements & Certifications (${certificates.length} Listed)`);
  for (const item of achievements) {
    const wrapped = wrapText(`${item.title} (${item.subtitle}): ${item.description}`, 90);
    wrapped.forEach((line, idx) => {
      if (y < 46) return;
      drawText(idx === 0 ? `* ${line}` : `  ${line}`, leftX + 4, y, 'F1', 8.8);
      y -= 11.5;
    });
  }
  if (y >= 46) {
    const certNote =
      'Credentials from Google (AI Essentials, Prompting Essentials, Generative AI, Kubernetes, Looker), TCS iON / IndiaAI, NIELIT, Intel, Microsoft, and ZCOER.';
    for (const line of wrapText(`* ${certNote}`, 92)) {
      if (y < 40) break;
      drawText(line, leftX + 4, y, 'F1', 8.8);
      y -= 11.5;
    }
  }

  const streamContent = ops.join('\n');
  const encoder = new TextEncoder();
  const streamByteLen = encoder.encode(streamContent).length;

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamByteLen} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  const header = '%PDF-1.4\n';
  const chunks: Uint8Array[] = [encoder.encode(header)];
  let currentOffset = chunks[0].length;
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(currentOffset);
    const bytes = encoder.encode(obj);
    chunks.push(bytes);
    currentOffset += bytes.length;
  }

  const xrefOffset = currentOffset;
  let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i++) {
    xref += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  const trailer = `${xref}trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  chunks.push(encoder.encode(trailer));

  const totalLen = chunks.reduce((acc, c) => acc + c.length, 0);
  const result = new Uint8Array(totalLen);
  let pos = 0;
  for (const chunk of chunks) {
    result.set(chunk, pos);
    pos += chunk.length;
  }
  return result;
}

export function downloadResumePdf(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const bytes = generateResumePdfBytes();
  const arrayBuffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
  const blob = new Blob([arrayBuffer], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Pushkar_Patil_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
