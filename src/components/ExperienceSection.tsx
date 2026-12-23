import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight, ExternalLink, Briefcase, ArrowUpRight } from 'lucide-react';
import { portfolioConfig, ExperienceItem } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { useSlideReveal } from '../hooks/useSlideReveal';

// ─── Experience Detail Modal ──────────────────────────────────────────────────
interface ExperienceModalProps {
  items: ExperienceItem[];
  activeIndex: number;
  onSelectIndex: (idx: number) => void;
  onClose: () => void;
  reducedMotion: boolean;
}

const ExperienceModal: React.FC<ExperienceModalProps> = ({
  items,
  activeIndex,
  onSelectIndex,
  onClose,
  reducedMotion,
}) => {
  const item = items[activeIndex];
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
      if (e.key === 'ArrowLeft' && activeIndex > 0) {
        onSelectIndex(activeIndex - 1);
        return;
      }
      if (e.key === 'ArrowRight' && activeIndex < items.length - 1) {
        onSelectIndex(activeIndex + 1);
        return;
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'button:not(:disabled), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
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
  }, [activeIndex, items.length, onClose, onSelectIndex]);

  if (!item) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.role} at ${item.company}`}
      className="fixed inset-0 z-[1000] flex items-start justify-center overflow-y-auto px-4 pt-6 pb-8 sm:pt-10"
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(6px)',
      }}
      onClick={onClose}
    >
      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full rounded-2xl bg-[#101010] border border-[#F5F2ED]/10 p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.85)] ${
          reducedMotion ? '' : 'animate-fadeIn'
        }`}
        style={{ width: 'min(640px, 100vw - 32px)' }}
      >
        <div className="flex items-start justify-between gap-4 pb-5 mb-5 border-b border-[#F5F2ED]/10">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="font-mono text-[11px] uppercase tracking-widest px-2.5 py-1 rounded-full border border-[#8B0D1A] text-[#E03A4E]">
                {item.dates}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#8B0D1A]/20 border border-[#8B0D1A]/50 text-[#E03A4E]">
                {item.type}
              </span>
            </div>

            <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#F5F2ED] leading-tight">
              {item.role}
            </h3>
            <p className="font-mono text-xs sm:text-sm text-[#F5F2ED]/70 mt-1">
              {item.company}
            </p>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close experience details"
            className="shrink-0 w-9 h-9 rounded-full border border-[#F5F2ED]/15 bg-[#181818] text-[#F5F2ED]/80 hover:text-[#F5F2ED] hover:border-[#8B0D1A] flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <ul className="space-y-3 mb-6">
          {item.bullets.map((bullet, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 font-sans text-sm text-[#F5F2ED]/85 leading-relaxed"
            >
              <span aria-hidden="true" className="mt-2 w-1.5 h-1.5 rounded-full bg-[#8B0D1A] shrink-0" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-5 border-b border-[#F5F2ED]/10">
          <div className="flex flex-wrap gap-2">
            {item.tech.map((t) => (
              <span
                key={t}
                className="font-mono text-[11px] uppercase tracking-wider px-3 py-1 rounded-full border border-[#F5F2ED]/15 text-[#F5F2ED]/85"
              >
                {t}
              </span>
            ))}
          </div>

          {item.linkedinUrls?.map((url, index) => (
            <a
              key={url}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#F5F2ED]/20 hover:border-[#8B0D1A] text-[#F5F2ED] font-mono text-[11px] uppercase tracking-wider"
            >
              <span>LinkedIn Post {index + 1}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ))}
          {item.certificateUrl && (
            <a
              href={item.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#8B0D1A] hover:bg-[#A8111F] text-[#F5F2ED] font-mono text-[11px] uppercase tracking-wider"
            >
              <span>Verify Certificate</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => onSelectIndex(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous experience"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#F5F2ED]/15 bg-[#161616] text-[#F5F2ED] font-mono text-xs uppercase tracking-wider hover:border-[#8B0D1A] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            Prev
          </button>

          <span className="font-mono text-xs uppercase tracking-widest text-[#F5F2ED]/60">
            {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>

          <button
            type="button"
            onClick={() => onSelectIndex(activeIndex + 1)}
            disabled={activeIndex === items.length - 1}
            aria-label="Next experience"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#F5F2ED]/15 bg-[#161616] text-[#F5F2ED] font-mono text-xs uppercase tracking-wider hover:border-[#8B0D1A] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

// ─── Main Section ─────────────────────────────────────────────────────────────
export const ExperienceSection: React.FC = () => {
  const items = [...portfolioConfig.experience].reverse();
  const { upcomingOpportunity } = portfolioConfig;
  const [reducedMotion, setReducedMotion] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const revealActive = useSlideReveal(sectionRef);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      data-slide=""
      data-active={revealActive}
      className="slide-section relative z-20 w-full py-10 lg:!h-auto lg:!overflow-visible lg:py-12 px-6 sm:px-8 lg:px-12 bg-transparent"
    >
      <div className="max-w-7xl mx-auto w-full">
        <SectionHeader
          label="02. EXPERIENCE"
          title="INTERNSHIPS & EXPERIENCE"
          caption="INDUSTRY WORKFLOWS & ACTIVE EXPLORATION"
        />

        {/* Real verified internships / experience cards (shown only when real entries exist) */}
        {items.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-7">
            {items.map((item, idx) => (
              <div
                key={item.id}
                data-reveal=""
                style={{ '--i': 3 + idx } as React.CSSProperties}
                className="rounded-2xl bg-[#111] border border-[#F5F2ED]/10 p-6 flex flex-col justify-between hover:border-[#8B0D1A] transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[#E03A4E]">
                      {item.dates}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-full border border-[#8B0D1A]/50 bg-[#8B0D1A]/15 text-[#E03A4E]">
                      {item.type}
                    </span>
                  </div>
                  <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#F5F2ED] leading-tight">
                    {item.role}
                  </h3>
                  <p className="font-mono text-xs text-[#F5F2ED]/70 mt-1 mb-4">{item.company}</p>
                  <ul className="space-y-2 mb-5">
                    {item.bullets.slice(0, 3).map((b, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-[#F5F2ED]/80 leading-relaxed">
                        <span className="text-[#E03A4E] mt-0.5">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#F5F2ED]/10">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tech.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-[#F5F2ED]/15 text-[#F5F2ED]/80"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      className="font-mono text-[11px] uppercase tracking-wider text-[#F5F2ED]/80 hover:text-[#E03A4E] cursor-pointer"
                    >
                      Details
                    </button>
                    {item.linkedinUrls?.map((url, index) => (
                      <a
                        key={url}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#F5F2ED]/20 hover:border-[#8B0D1A] font-mono text-[10px] uppercase tracking-wider text-[#F5F2ED]"
                      >
                        Post {index + 1} <ExternalLink className="w-3 h-3" />
                      </a>
                    ))}
                    {item.certificateUrl && (
                      <a
                        href={item.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#F5F2ED]/20 hover:border-[#8B0D1A] font-mono text-[10px] uppercase tracking-wider text-[#F5F2ED]"
                      >
                        Verify <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Separate Dedicated Premium Card: Internship Opportunities — Coming Soon */}
        <div
          data-reveal=""
          style={{ '--i': 4 } as React.CSSProperties}
          className="relative rounded-2xl border border-[#8B0D1A]/40 bg-gradient-to-br from-[#160A0C]/90 via-[#111]/95 to-[#0E0E0E] p-6 sm:p-8 shadow-[0_14px_40px_rgba(0,0,0,0.55)] overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 w-72 h-72 rounded-full opacity-25 blur-3xl"
            style={{ background: 'radial-gradient(circle, #8B0D1A 0%, transparent 70%)' }}
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-[#8B0D1A]/20 border border-[#8B0D1A]/50 text-[#E03A4E] whitespace-nowrap">
                  <span
                    className={`w-2 h-2 rounded-full bg-[#E03A4E] ${
                      reducedMotion ? '' : 'animate-pulse'
                    }`}
                  />
                  {upcomingOpportunity.badge}
                </span>

                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#F5F2ED]/60">
                  <Briefcase className="w-3.5 h-3.5 text-[#E03A4E]" />
                  <span>{items.length === 0 ? 'B.Tech Year 1 · Open for Roles' : 'Open for Future Roles'}</span>
                </span>
              </div>

              <h3 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight text-[#F5F2ED] leading-tight mb-2.5">
                {upcomingOpportunity.title}
              </h3>

              <p className="text-sm sm:text-base text-[#F5F2ED]/85 leading-relaxed mb-3">
                {upcomingOpportunity.message}
              </p>

              <p className="font-mono text-xs uppercase tracking-wider text-[#E03A4E]/90">
                Focus Areas: {upcomingOpportunity.focus}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3 shrink-0">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#8B0D1A] hover:bg-[#A8111F] text-[#F5F2ED] font-mono text-xs uppercase tracking-widest font-semibold transition-all shadow-[0_6px_22px_rgba(139,13,26,0.4)] whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
              >
                <span>Discuss an Opportunity</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <span className="font-mono text-[11px] text-[#F5F2ED]/50 uppercase tracking-wider">
                Pune, India · Remote / Hybrid
              </span>
            </div>
          </div>
        </div>
      </div>

      {selectedIndex !== null && (
        <ExperienceModal
          items={items}
          activeIndex={selectedIndex}
          onSelectIndex={setSelectedIndex}
          onClose={() => setSelectedIndex(null)}
          reducedMotion={reducedMotion}
        />
      )}
    </section>
  );
};
