import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight, Award, ExternalLink } from 'lucide-react';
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
        {/* Top Row: Badges + Close */}
        <div className="flex items-start justify-between gap-4 pb-5 mb-5 border-b border-[#F5F2ED]/10">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="font-mono text-[11px] uppercase tracking-widest px-2.5 py-1 rounded-full border border-[#8B0D1A] text-[#E03A4E]">
                {item.dates}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#8B0D1A]/20 border border-[#8B0D1A]/50 text-[#E03A4E]">
                {item.type}
              </span>
              {activeIndex === items.length - 1 && (
                <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#8B0D1A] text-[#F5F2ED]">
                  LATEST
                </span>
              )}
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
            className="shrink-0 w-9 h-9 rounded-full border border-[#F5F2ED]/15 bg-[#181818] text-[#F5F2ED]/80 hover:text-[#F5F2ED] hover:border-[#8B0D1A] flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Full Bullets */}
        <ul className="space-y-3 mb-6">
          {item.bullets.map((bullet, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 font-sans text-sm text-[#F5F2ED]/85 leading-relaxed"
            >
              <span
                aria-hidden="true"
                className="mt-2 w-1.5 h-1.5 rounded-full bg-[#8B0D1A] shrink-0"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        {/* All Tech Pills */}
        <div className="flex flex-wrap gap-2 pb-6 mb-5 border-b border-[#F5F2ED]/10">
          {item.tech.map((t) => (
            <span
              key={t}
              className="font-mono text-[11px] uppercase tracking-wider px-3 py-1 rounded-full border border-[#F5F2ED]/15 text-[#F5F2ED]/85"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Prev / Next Navigation */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => onSelectIndex(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous experience"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#F5F2ED]/15 bg-[#161616] text-[#F5F2ED] font-mono text-xs uppercase tracking-wider hover:border-[#8B0D1A] disabled:opacity-35 disabled:cursor-not-allowed transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
          >
            <ChevronLeft className="w-4 h-4" />
            Prev
          </button>

          <span className="font-mono text-xs uppercase tracking-widest text-[#F5F2ED]/60">
            {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(items.length).padStart(2, '0')}
          </span>

          <button
            type="button"
            onClick={() => onSelectIndex(activeIndex + 1)}
            disabled={activeIndex === items.length - 1}
            aria-label="Next experience"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#F5F2ED]/15 bg-[#161616] text-[#F5F2ED] font-mono text-xs uppercase tracking-wider hover:border-[#8B0D1A] disabled:opacity-35 disabled:cursor-not-allowed transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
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
  // Stored newest-first in portfolioData.ts; reversed for left-to-right chronological display
  const items = [...portfolioConfig.experience].reverse();
  const [run, setRun] = useState(0);
  const [playing, setPlaying] = useState(false);
  const active = useRef(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const revealActive = useSlideReveal(sectionRef);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      active.current = true;
      setPlaying(true);
      return;
    }

    const el = timelineRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.2 && !active.current) {
          active.current = true;
          setPlaying(true);
          setRun((r) => r + 1);
        } else if (entry.intersectionRatio === 0 && active.current) {
          active.current = false;
          setPlaying(false);
        }
      },
      { threshold: [0, 0.2] }
    );
    observer.observe(el);

    const safetyTimer = window.setTimeout(() => {
      if (!active.current && timelineRef.current) {
        const rect = timelineRef.current.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          active.current = true;
          setPlaying(true);
          setRun((r) => r + 1);
        }
      }
    }, 1500);

    return () => {
      observer.disconnect();
      window.clearTimeout(safetyTimer);
    };
  }, [reducedMotion]);

  const isVisible = reducedMotion || playing;

  return (
    <section
      id="experience"
      ref={sectionRef}
      data-slide=""
      data-active={revealActive}
      className="slide-section relative z-20 w-full pt-20 pb-8 px-6 sm:px-8 lg:px-12 bg-transparent"
    >
      <style>{`
        @keyframes expLineDraw {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        @keyframes expNodePop {
          from { transform: scale(0); }
          to { transform: scale(1); }
        }
        @keyframes expConnGrow {
          from { transform: scaleY(0); }
          to { transform: scaleY(1); }
        }
        @keyframes expCardFromBelow {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes expCardFromAbove {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes expFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <SectionHeader
          label="04. EXPERIENCE"
          title={items.length > 0 ? 'EXPERIENCE' : 'HONORS & EXPERIENCE'}
          caption={
            items.length > 0
              ? 'Internships & campus leadership'
              : 'Achievements, publications & open to internships'
          }
        />

        {items.length === 0 ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {portfolioConfig.achievements.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl bg-[#111] border border-[#F5F2ED]/10 p-6 flex flex-col justify-between transition-colors duration-300 hover:border-[#8B0D1A] shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full border border-[#8B0D1A]/50 bg-[#8B0D1A]/15 text-[#E03A4E]">
                        <Award className="w-3 h-3" />
                        {item.category}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-widest text-[#F5F2ED]/60">
                        {item.metric}
                      </span>
                    </div>
                    <h3 className="font-display font-black text-2xl uppercase tracking-tight text-[#F5F2ED] leading-tight">
                      {item.title}
                    </h3>
                    <p className="font-mono text-xs text-[#E03A4E] mt-1 mb-3">
                      {item.subtitle}
                    </p>
                    <p className="font-sans text-sm text-[#F5F2ED]/80 leading-relaxed mb-5">
                      {item.description}
                    </p>
                  </div>
                  {item.proofUrl && (
                    <div>
                      <a
                        href={item.proofUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#F5F2ED]/20 hover:border-[#8B0D1A] text-xs font-mono uppercase tracking-wider text-[#F5F2ED] hover:bg-[#8B0D1A]/15 transition-colors"
                      >
                        <span>View Credential / Article</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-dashed border-[#F5F2ED]/15 bg-[#111]/60 px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#E03A4E]">
                  INTERNSHIPS &amp; CAMPUS ROLES
                </p>
                <p className="text-sm text-[#F5F2ED]/70 mt-1">
                  First-year B.Tech AI &amp; Data Science student at Zeal College of Engineering &amp; Research, Pune — actively open to learning opportunities, projects, and internships.
                </p>
              </div>
              <a
                href="#contact"
                className="shrink-0 inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#8B0D1A] hover:bg-[#A8111F] text-xs font-mono uppercase tracking-wider text-[#F5F2ED] transition-colors"
              >
                Connect
              </a>
            </div>
          </div>
        ) : (
        /* Timeline Container (observed for restartable animation) */
        <div ref={timelineRef}>
          <div key={run}>
            {/* ── DESKTOP (1024px+): Alternating Horizontal Timeline ── */}
            <div className="hidden lg:block relative">
              {/* Centre Horizontal Line */}
              <div
                aria-hidden="true"
                className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-[2px] bg-[#F5F2ED]/10 overflow-hidden"
              >
                <div
                  className="w-full h-full bg-[#8B0D1A] origin-left"
                  style={{
                    transform: isVisible ? 'scaleX(1)' : 'scaleX(0)',
                    animation:
                      playing && !reducedMotion
                        ? 'expLineDraw 1.4s cubic-bezier(0.22, 1, 0.36, 1) both'
                        : 'none',
                    boxShadow: '0 0 12px rgba(139, 13, 26, 0.6)',
                  }}
                />
              </div>

              <div className="grid grid-cols-3 gap-6 items-stretch">
                {items.map((item, idx) => {
                  const isAbove = idx % 2 === 1; // 0: below, 1: above, 2: below
                  const isLatest = idx === items.length - 1;
                  const cardDelaySec = 0.5 + idx * 0.45;
                  const nodeDelaySec = Math.max(0, cardDelaySec - 0.25);
                  const connDelaySec = Math.max(0, cardDelaySec - 0.12);

                  const cardEl = (
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      aria-label={`View details for ${item.role} at ${item.company}`}
                      className="w-full h-[230px] text-left rounded-2xl bg-[#111] border border-[#F5F2ED]/10 p-5 flex flex-col justify-between transition-colors duration-300 hover:border-[#8B0D1A] hover:-translate-y-1 shadow-[0_10px_30px_rgba(0,0,0,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E] cursor-pointer"
                      style={{
                        opacity: isVisible ? 1 : 0,
                        animation:
                          playing && !reducedMotion
                            ? `${
                                isAbove ? 'expCardFromAbove' : 'expCardFromBelow'
                              } 500ms ease ${cardDelaySec}s both`
                            : 'none',
                      }}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                          <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 rounded border border-[#F5F2ED]/15 text-[#E03A4E]">
                            {item.type}
                          </span>
                          {isLatest && (
                            <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[#8B0D1A] text-[#F5F2ED]">
                              LATEST
                            </span>
                          )}
                        </div>

                        <h3 className="font-display font-black text-xl xl:text-2xl uppercase tracking-tight text-[#F5F2ED] leading-tight">
                          {item.role}
                        </h3>

                        <p className="font-mono text-xs text-[#F5F2ED]/70 mt-1 mb-3">
                          {item.company}
                        </p>

                        <p className="font-sans text-xs text-[#F5F2ED]/85 leading-relaxed line-clamp-3">
                          {item.bullets[0]}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {item.tech.slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-[#F5F2ED]/15 text-[#F5F2ED]/85"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </button>
                  );

                  return (
                    <div
                      key={item.id}
                      className="grid grid-rows-[250px_28px_250px] items-center"
                    >
                      {/* Top Half */}
                      <div className="h-full flex flex-col justify-end items-center pb-0">
                        {isAbove ? (
                          <>
                            {cardEl}
                            <div
                              aria-hidden="true"
                              className="w-[2px] h-5 bg-[#8B0D1A]/70 origin-bottom"
                              style={{
                                transform: isVisible ? 'scaleY(1)' : 'scaleY(0)',
                                animation:
                                  playing && !reducedMotion
                                    ? `expConnGrow 300ms ease ${connDelaySec}s both`
                                    : 'none',
                              }}
                            />
                          </>
                        ) : (
                          <span
                            className="font-mono text-[11px] uppercase tracking-widest text-[#E03A4E] pb-3"
                            style={{
                              opacity: isVisible ? 1 : 0,
                              animation:
                                playing && !reducedMotion
                                  ? `expFadeIn 400ms ease ${nodeDelaySec}s both`
                                  : 'none',
                            }}
                          >
                            {item.dates}
                          </span>
                        )}
                      </div>

                      {/* Centre Node */}
                      <div className="flex items-center justify-center">
                        <div
                          aria-hidden="true"
                          className="relative z-10 w-3.5 h-3.5 rounded-full bg-[#8B0D1A] border-2 border-[#0B0B0B]"
                          style={{
                            boxShadow: '0 0 14px rgba(139, 13, 26, 0.85)',
                            transform: isVisible ? 'scale(1)' : 'scale(0)',
                            animation:
                              playing && !reducedMotion
                                ? `expNodePop 400ms cubic-bezier(0.34, 1.56, 0.64, 1) ${nodeDelaySec}s both`
                                : 'none',
                          }}
                        />
                      </div>

                      {/* Bottom Half */}
                      <div className="h-full flex flex-col justify-start items-center pt-0">
                        {!isAbove ? (
                          <>
                            <div
                              aria-hidden="true"
                              className="w-[2px] h-5 bg-[#8B0D1A]/70 origin-top"
                              style={{
                                transform: isVisible ? 'scaleY(1)' : 'scaleY(0)',
                                animation:
                                  playing && !reducedMotion
                                    ? `expConnGrow 300ms ease ${connDelaySec}s both`
                                    : 'none',
                              }}
                            />
                            {cardEl}
                          </>
                        ) : (
                          <span
                            className="font-mono text-[11px] uppercase tracking-widest text-[#E03A4E] pt-3"
                            style={{
                              opacity: isVisible ? 1 : 0,
                              animation:
                                playing && !reducedMotion
                                  ? `expFadeIn 400ms ease ${nodeDelaySec}s both`
                                  : 'none',
                            }}
                          >
                            {item.dates}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ── MOBILE / TABLET (< 1024px): Horizontal Scroll-Snap Row ── */}
            <div className="lg:hidden relative">
              <div
                aria-hidden="true"
                className="w-full h-[2px] bg-[#F5F2ED]/10 mb-5 overflow-hidden"
              >
                <div
                  className="w-full h-full bg-[#8B0D1A] origin-left"
                  style={{
                    transform: isVisible ? 'scaleX(1)' : 'scaleX(0)',
                    animation:
                      playing && !reducedMotion
                        ? 'expLineDraw 1.4s cubic-bezier(0.22, 1, 0.36, 1) both'
                        : 'none',
                  }}
                />
              </div>

              <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-2">
                {items.map((item, idx) => {
                  const isLatest = idx === items.length - 1;
                  const cardDelaySec = 0.5 + idx * 0.45;

                  return (
                    <div
                      key={item.id}
                      className="snap-start shrink-0 w-[84vw] sm:w-[320px] flex flex-col items-stretch"
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedIndex(idx)}
                        aria-label={`View details for ${item.role} at ${item.company}`}
                        className="flex-1 w-full text-left rounded-2xl bg-[#111] border border-[#F5F2ED]/10 p-5 flex flex-col justify-between transition-colors duration-300 hover:border-[#8B0D1A] hover:-translate-y-1 shadow-[0_10px_30px_rgba(0,0,0,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E] cursor-pointer"
                        style={{
                          opacity: isVisible ? 1 : 0,
                          animation:
                            playing && !reducedMotion
                              ? `expCardFromBelow 500ms ease ${cardDelaySec}s both`
                              : 'none',
                        }}
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <span className="font-mono text-[11px] uppercase tracking-widest text-[#E03A4E]">
                              {item.dates}
                            </span>
                            <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 rounded border border-[#F5F2ED]/15 text-[#E03A4E]">
                              {item.type}
                            </span>
                            {isLatest && (
                              <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[#8B0D1A] text-[#F5F2ED]">
                                LATEST
                              </span>
                            )}
                          </div>

                          <h3 className="font-display font-black text-2xl uppercase tracking-tight text-[#F5F2ED] leading-tight">
                            {item.role}
                          </h3>

                          <p className="font-mono text-xs text-[#F5F2ED]/70 mt-1 mb-4">
                            {item.company}
                          </p>

                          <p className="font-sans text-xs sm:text-sm text-[#F5F2ED]/85 leading-relaxed line-clamp-3 mb-5">
                            {item.bullets[0]}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {item.tech.slice(0, 3).map((t) => (
                            <span
                              key={t}
                              className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-[#F5F2ED]/15 text-[#F5F2ED]/85"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
        )}
      </div>

      {/* Detail Modal */}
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
