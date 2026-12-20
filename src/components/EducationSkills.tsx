import React, { useEffect, useRef, useState } from 'react';
import { portfolioConfig } from '../data/portfolioData';
import SkillsArc from './SkillsArc';
import { SectionHeader } from './SectionHeader';
import { useSlideReveal } from '../hooks/useSlideReveal';

// Helper component for count-up animation
const CountUpStat: React.FC<{
  target: number;
  suffix: string;
  isDecimal: boolean;
  reducedMotion: boolean;
}> = ({ target, suffix, isDecimal, reducedMotion }) => {
  const [displayValue, setDisplayValue] = useState<string>(
    reducedMotion ? (isDecimal ? target.toFixed(2) : target.toString()) : (isDecimal ? '0.00' : '0')
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const animatedRef = useRef<boolean>(false);

  useEffect(() => {
    if (reducedMotion) {
      setDisplayValue(isDecimal ? target.toFixed(2) : target.toString());
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          const duration = 1200;
          const startTime = performance.now();

          const step = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const currentVal = target * easeProgress;

            if (isDecimal) {
              setDisplayValue(currentVal.toFixed(2));
            } else {
              setDisplayValue(Math.floor(currentVal).toString());
            }

            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setDisplayValue(isDecimal ? target.toFixed(2) : target.toString());
            }
          };

          requestAnimationFrame(step);
        }
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [target, isDecimal, reducedMotion]);

  return (
    <div ref={containerRef} className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#F5F2ED] tracking-tight leading-none mb-2">
      {displayValue}
      {suffix}
    </div>
  );
};

export const EducationSkills: React.FC = () => {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(prefersReduced);
  }, []);

  const { statTiles, education } = portfolioConfig;
  const skillsRef = useRef<HTMLElement>(null);
  const revealActive = useSlideReveal(skillsRef);

  return (
    <section
      id="skills"
      ref={skillsRef}
      data-slide=""
      data-active={revealActive}
      className="slide-section relative z-20 w-full py-6 lg:!h-auto lg:!overflow-visible px-6 sm:px-8 lg:px-12 bg-transparent"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <SectionHeader
          label="02. SKILLS"
          title="SKILLS"
          caption="TECHNOLOGIES & ENGINEERING CAPABILITIES"
          className="mb-3 pb-3"
        />

        {/* Row 1: Full-width Skills Arc */}
        <div data-reveal="" style={{ '--i': 4 } as React.CSSProperties} className="w-full mb-4">
          <SkillsArc />
        </div>

        {/* Row 2: Full-width CURRENTLY STRONG IN stat tiles (4 in a row, 2x2 on mobile) */}
        <div data-reveal="" style={{ '--i': 5 } as React.CSSProperties} className="rounded-2xl border border-[#F5F2ED]/10 bg-[#111] p-4 transition-all duration-300 hover:border-[#8B0D1A] hover:-translate-y-1 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
          <div className="mb-3 pb-2 border-b border-[#F5F2ED]/10 flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widest text-[#E03A4E] font-semibold">
              CURRENTLY STRONG IN
            </span>
            <span className="font-mono text-xs text-[#F5F2ED]/50 uppercase tracking-wider">
              HIGHLIGHT METRICS
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {statTiles.map((tile) => (
              <div
                key={tile.label}
                className="p-4 rounded-xl bg-[#0B0B0B]/70 border border-[#F5F2ED]/10 flex flex-col justify-between"
              >
                <CountUpStat
                  target={tile.value}
                  suffix={tile.suffix}
                  isDecimal={tile.isDecimal}
                  reducedMotion={reducedMotion}
                />
                <span className="font-mono text-xs uppercase tracking-wider text-[#F5F2ED]/70 leading-snug">
                  {tile.label}
                </span>
              </div>
            ))}
          </div>

          {/* Academic Foundation Strip */}
          <div className="mt-3.5 pt-3.5 border-t border-[#F5F2ED]/10 grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="px-4 py-3 rounded-xl bg-[#0B0B0B]/60 border border-[#F5F2ED]/10">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#E03A4E] block mb-1">
                {education.period} · B.TECH
              </span>
              <p className="font-display font-bold text-base uppercase tracking-tight text-[#F5F2ED] leading-snug">
                {education.degree}
              </p>
              <p className="font-mono text-[11px] text-[#F5F2ED]/60 mt-1">
                {education.institution}
              </p>
            </div>
            {education.schooling.map((entry) => (
              <div
                key={entry.level}
                className="px-4 py-3 rounded-xl bg-[#0B0B0B]/60 border border-[#F5F2ED]/10 flex items-center justify-between gap-3"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#E03A4E] block mb-1">
                    {entry.year} · {entry.level}
                  </span>
                  <p className="font-mono text-xs text-[#F5F2ED]/75">
                    {entry.board}
                  </p>
                </div>
                <span className="font-display font-black text-3xl text-[#F5F2ED] shrink-0">
                  {entry.score}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
