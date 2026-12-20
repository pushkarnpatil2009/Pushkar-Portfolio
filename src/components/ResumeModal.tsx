import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, Printer, Download, ExternalLink, Mail, MapPin } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioData';
import { downloadResumePdf } from '../lib/resumePdf';

interface ResumeModalProps {
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ onClose }) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'button:not(:disabled), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const { personal, urls, education, projects, skillGroups, achievements, certificates } =
    portfolioConfig;
  const featured = projects[0];

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Pushkar Patil Resume Summary"
      className="resume-print-overlay fixed inset-0 z-[1050] flex items-start justify-center overflow-y-auto px-4 pt-6 pb-10 sm:pt-10 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        className="resume-print-sheet relative w-full max-w-3xl rounded-2xl border border-[#F5F2ED]/15 bg-[#101010] text-[#F5F2ED] p-6 sm:p-8 shadow-[0_24px_70px_rgba(0,0,0,0.9)]"
      >
        {/* Top Action Bar (hidden in print) */}
        <div className="print:hidden flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-[#F5F2ED]/10">
          <span className="font-mono text-xs uppercase tracking-widest text-[#E03A4E] font-semibold">
            VERIFIED RESUME SUMMARY
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => downloadResumePdf()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#8B0D1A] hover:bg-[#A8111F] text-[#F5F2ED] font-mono text-xs uppercase tracking-wider font-semibold transition-colors whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#F5F2ED]/20 hover:border-[#8B0D1A] bg-[#181818] text-[#F5F2ED]/85 hover:text-[#F5F2ED] font-mono text-xs uppercase tracking-wider transition-colors whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
            >
              <Printer className="w-3.5 h-3.5 text-[#E03A4E]" />
              <span>Print</span>
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="w-9 h-9 rounded-full border border-[#F5F2ED]/15 bg-[#181818] text-[#F5F2ED]/80 hover:text-[#F5F2ED] hover:border-[#8B0D1A] flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Header */}
        <header className="pb-5 mb-5 border-b border-[#F5F2ED]/10">
          <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight text-[#F5F2ED] leading-none">
            {personal.name}
          </h2>
          <p className="font-mono text-xs uppercase tracking-widest text-[#E03A4E] mt-2">
            {education.degree} · {education.institution}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-3 text-xs font-mono text-[#F5F2ED]/75">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#E03A4E]" />
              {personal.location}
            </span>
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#F5F2ED] underline decoration-[#8B0D1A]/60 underline-offset-4"
            >
              <Mail className="w-3.5 h-3.5 text-[#E03A4E]" />
              {personal.email}
            </a>
            <a
              href={urls.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#F5F2ED] underline decoration-[#8B0D1A]/60 underline-offset-4"
            >
              GitHub <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={urls.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#F5F2ED] underline decoration-[#8B0D1A]/60 underline-offset-4"
            >
              LinkedIn <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </header>

        {/* Summary */}
        <section className="mb-5">
          <h3 className="font-mono text-[11px] uppercase tracking-widest text-[#E03A4E] font-semibold mb-1.5">
            Profile Summary
          </h3>
          <p className="text-sm text-[#F5F2ED]/85 leading-relaxed">{personal.summary}</p>
        </section>

        {/* Education */}
        <section className="mb-5">
          <h3 className="font-mono text-[11px] uppercase tracking-widest text-[#E03A4E] font-semibold mb-2.5">
            Education
          </h3>
          <div className="space-y-2.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 rounded-xl bg-[#0B0B0B]/70 border border-[#F5F2ED]/10 px-4 py-3">
              <div>
                <p className="font-semibold text-sm text-[#F5F2ED]">{education.degree}</p>
                <p className="font-mono text-xs text-[#F5F2ED]/65">{education.institution}</p>
              </div>
              <span className="font-mono text-xs text-[#E03A4E] shrink-0">{education.period}</span>
            </div>
            {education.schooling
              .slice()
              .reverse()
              .map((entry) => (
                <div
                  key={entry.level}
                  className="flex items-center justify-between gap-3 rounded-xl bg-[#0B0B0B]/70 border border-[#F5F2ED]/10 px-4 py-2.5"
                >
                  <div>
                    <p className="font-semibold text-sm text-[#F5F2ED]">{entry.level}</p>
                    <p className="font-mono text-xs text-[#F5F2ED]/65">
                      {entry.board} · {entry.year}
                    </p>
                  </div>
                  <span className="font-display font-black text-2xl text-[#F5F2ED]">
                    {entry.score}
                  </span>
                </div>
              ))}
          </div>
        </section>

        {/* Featured Project */}
        {featured && (
          <section className="mb-5">
            <h3 className="font-mono text-[11px] uppercase tracking-widest text-[#E03A4E] font-semibold mb-2.5">
              Featured Project
            </h3>
            <div className="rounded-xl bg-[#0B0B0B]/70 border border-[#F5F2ED]/10 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <p className="font-semibold text-base text-[#F5F2ED]">
                  {featured.title} — <span className="text-[#F5F2ED]/75 font-normal">{featured.tagline}</span>
                </p>
                <div className="flex items-center gap-3 font-mono text-[11px] text-[#E03A4E]">
                  <a href={featured.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    GitHub
                  </a>
                  {featured.liveUrl && (
                    <a href={featured.liveUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
              <p className="text-xs text-[#F5F2ED]/80 leading-relaxed mb-2">{featured.summary}</p>
              <ul className="space-y-1 text-xs text-[#F5F2ED]/75">
                {featured.bullets.map((b, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#E03A4E]">•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Skills */}
        <section className="mb-5">
          <h3 className="font-mono text-[11px] uppercase tracking-widest text-[#E03A4E] font-semibold mb-2.5">
            Technical Skills
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {skillGroups.map((group) => (
              <div
                key={group.category}
                className="rounded-xl bg-[#0B0B0B]/70 border border-[#F5F2ED]/10 px-4 py-3"
              >
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#E03A4E] block mb-1">
                  {group.category}
                </span>
                <p className="text-xs text-[#F5F2ED]/85 leading-relaxed">
                  {group.skills.map((s) => s.name).join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Achievements & Credentials */}
        <section>
          <h3 className="font-mono text-[11px] uppercase tracking-widest text-[#E03A4E] font-semibold mb-2">
            Achievements &amp; Certifications ({certificates.length} Listed)
          </h3>
          <ul className="space-y-1.5 text-xs text-[#F5F2ED]/80">
            {achievements.map((a) => (
              <li key={a.id} className="flex items-start gap-2">
                <span className="text-[#E03A4E]">•</span>
                <span>
                  <strong className="text-[#F5F2ED]">{a.title}</strong> ({a.subtitle}): {a.description}
                </span>
              </li>
            ))}
            <li className="flex items-start gap-2">
              <span className="text-[#E03A4E]">•</span>
              <span>
                Verified certifications from Google (AI Essentials, Prompting Essentials, Generative AI, Kubernetes, Looker), TCS iON / IndiaAI, NIELIT, Intel, Microsoft, and ZCOER.
              </span>
            </li>
          </ul>
        </section>
      </div>
    </div>,
    document.body
  );
};
