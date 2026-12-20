import React, { useRef } from 'react';
import { Award, ExternalLink, Code2, BookOpen, Target, ArrowUpRight } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { useSlideReveal } from '../hooks/useSlideReveal';

export const HighlightsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const revealActive = useSlideReveal(sectionRef);

  const { achievements, codingProfiles, currentlyLearning, professionalGoals } = portfolioConfig;

  return (
    <section
      id="highlights"
      ref={sectionRef}
      data-slide=""
      data-active={revealActive}
      className="slide-section relative z-20 w-full py-10 lg:!h-auto lg:!overflow-visible lg:py-12 px-6 sm:px-8 lg:px-12 bg-transparent"
    >
      <div className="max-w-7xl mx-auto w-full">
        <SectionHeader
          label="06. HIGHLIGHTS"
          title="ACHIEVEMENTS & FOCUS"
          caption="PUBLICATIONS, PROFILES, LEARNING & GOALS"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* 1. Achievements */}
          <div
            data-reveal=""
            style={{ '--i': 3 } as React.CSSProperties}
            className="rounded-2xl border border-[#F5F2ED]/10 bg-[#111] p-5 flex flex-col justify-between shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
          >
            <div>
              <div className="flex items-center gap-2.5 pb-3.5 mb-4 border-b border-[#F5F2ED]/10">
                <Award className="w-4 h-4 text-[#E03A4E]" />
                <h3 className="font-mono text-xs uppercase tracking-widest text-[#E03A4E] font-semibold">
                  Achievements
                </h3>
              </div>

              <div className="space-y-4">
                {achievements.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-[#F5F2ED]/10 bg-[#0B0B0B]/70 p-4 hover:border-[#8B0D1A]/60 transition-colors"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[#E03A4E]">
                        {item.subtitle}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-full border border-[#8B0D1A]/40 bg-[#8B0D1A]/15 text-[#F5F2ED]/85">
                        {item.metric}
                      </span>
                    </div>
                    <h4 className="font-display font-bold text-2xl uppercase tracking-tight text-[#F5F2ED] mb-1.5">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#F5F2ED]/75 leading-relaxed mb-3">
                      {item.description}
                    </p>
                    {item.proofUrl && (
                      <a
                        href={item.proofUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#E03A4E] hover:text-[#F5F2ED] transition-colors"
                      >
                        <span>View Proof / Article</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 2. Coding & Developer Profiles */}
          <div
            data-reveal=""
            style={{ '--i': 4 } as React.CSSProperties}
            className="rounded-2xl border border-[#F5F2ED]/10 bg-[#111] p-5 flex flex-col justify-between shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
          >
            <div>
              <div className="flex items-center gap-2.5 pb-3.5 mb-4 border-b border-[#F5F2ED]/10">
                <Code2 className="w-4 h-4 text-[#E03A4E]" />
                <h3 className="font-mono text-xs uppercase tracking-widest text-[#E03A4E] font-semibold">
                  Coding &amp; Developer Profiles
                </h3>
              </div>

              <div className="space-y-3">
                {codingProfiles.map((profile) => (
                  <a
                    key={profile.id}
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-xl border border-[#F5F2ED]/10 bg-[#0B0B0B]/70 p-4 hover:border-[#8B0D1A] transition-all"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5 mb-1">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[#E03A4E]">
                          {profile.platform}
                        </span>
                        <span className="font-mono text-[11px] text-[#F5F2ED]/50">·</span>
                        <span className="font-mono text-xs text-[#F5F2ED] font-semibold truncate">
                          {profile.handle}
                        </span>
                      </div>
                      <p className="text-xs text-[#F5F2ED]/70 leading-relaxed">
                        {profile.note}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#E03A4E] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* 3. Currently Learning */}
          <div
            data-reveal=""
            style={{ '--i': 5 } as React.CSSProperties}
            className="rounded-2xl border border-[#F5F2ED]/10 bg-[#111] p-5 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
          >
            <div className="flex items-center gap-2.5 pb-3.5 mb-4 border-b border-[#F5F2ED]/10">
              <BookOpen className="w-4 h-4 text-[#E03A4E]" />
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#E03A4E] font-semibold">
                Currently Learning
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {currentlyLearning.map((item) => (
                <div
                  key={item.topic}
                  className="rounded-xl border border-[#F5F2ED]/10 bg-[#0B0B0B]/70 p-4"
                >
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#F5F2ED] font-semibold mb-1.5">
                    {item.topic}
                  </h4>
                  <p className="text-xs text-[#F5F2ED]/70 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Professional Goals */}
          <div
            data-reveal=""
            style={{ '--i': 6 } as React.CSSProperties}
            className="rounded-2xl border border-[#F5F2ED]/10 bg-[#111] p-5 flex flex-col justify-between shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
          >
            <div>
              <div className="flex items-center gap-2.5 pb-3.5 mb-4 border-b border-[#F5F2ED]/10">
                <Target className="w-4 h-4 text-[#E03A4E]" />
                <h3 className="font-mono text-xs uppercase tracking-widest text-[#E03A4E] font-semibold">
                  Professional Goals
                </h3>
              </div>

              <div className="space-y-3 mb-5">
                {professionalGoals.map((goal, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3.5 rounded-xl border border-[#F5F2ED]/10 bg-[#0B0B0B]/70 px-4 py-3"
                  >
                    <span className="font-mono text-xs font-bold text-[#E03A4E] pt-0.5 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="text-xs sm:text-sm text-[#F5F2ED]/80 leading-relaxed">
                      {goal}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-[#F5F2ED]/10">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#F5F2ED]/55">
                Open to learning &amp; collaboration
              </span>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#E03A4E] hover:text-[#F5F2ED] transition-colors whitespace-nowrap"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
