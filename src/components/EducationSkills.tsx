import React, { useEffect, useRef, useState } from 'react';
import { portfolioConfig } from '../data/portfolioData';
import SkillsArc, { skillIconMap } from './SkillsArc';
import { SectionHeader } from './SectionHeader';
import { useSlideReveal } from '../hooks/useSlideReveal';
import { Database } from 'lucide-react';

const CountUpStat: React.FC<{
  target: number;
  suffix: string;
  isDecimal: boolean;
  reducedMotion: boolean;
}> = ({ target, suffix, isDecimal, reducedMotion }) => {
  const [displayValue, setDisplayValue] = useState<string>(
    reducedMotion ? (isDecimal ? target.toFixed(2) : target.toString()) : isDecimal ? '0.00' : '0'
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

            setDisplayValue(isDecimal ? currentVal.toFixed(2) : Math.floor(currentVal).toString());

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

    return () => observer.disconnect();
  }, [target, isDecimal, reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-[#F5F2ED] tracking-tight leading-none mb-2"
    >
      {displayValue}
      {suffix}
    </div>
  );
};

export const EducationSkills: React.FC = () => {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const { statTiles, skillGroups } = portfolioConfig;
  const skillsRef = useRef<HTMLElement>(null);
  const revealActive = useSlideReveal(skillsRef);

  return (
    <section
      id="skills"
      ref={skillsRef}
      data-slide=""
      data-active={revealActive}
      className="slide-section relative z-20 w-full py-12 lg:!h-auto lg:!overflow-visible lg:py-16 px-6 sm:px-8 lg:px-12 bg-transparent"
    >
      <div className="max-w-7xl mx-auto w-full">
        <SectionHeader
          label="04. SKILLS"
          title="SKILLS"
          caption="ORGANIZED ACROSS 5 CORE DISCIPLINES"
          className="mb-4 pb-3"
        />

        {/* Row 1: Interactive Skills Arc */}
        <div data-reveal="" style={{ '--i': 3 } as React.CSSProperties} className="w-full mb-7">
          <SkillsArc />
        </div>

        {/* Row 2: Organized 5-Category Skill Cards Grid */}
        <div
          data-reveal=""
          style={{ '--i': 4 } as React.CSSProperties}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mb-7"
        >
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-[#F5F2ED]/10 bg-[#111] p-5 hover:border-[#8B0D1A]/70 transition-colors shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
            >
              <div className="flex items-center justify-between pb-3 mb-3.5 border-b border-[#F5F2ED]/10">
                <h3 className="font-mono text-xs uppercase tracking-widest text-[#E03A4E] font-semibold">
                  {group.category}
                </h3>
                <span className="font-mono text-[10px] text-[#F5F2ED]/45 uppercase">
                  {group.skills.length} {group.skills.length === 1 ? 'Skill' : 'Skills'}
                </span>
              </div>

              <div className="space-y-2.5">
                {group.skills.map((skill) => {
                  const Icon = skillIconMap[skill.name] || Database;
                  return (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#F5F2ED]/10 bg-[#0B0B0B]/70 px-3.5 py-2.5"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Icon size={16} className="text-[#E03A4E] shrink-0" />
                        <span className="text-xs sm:text-sm font-medium text-[#F5F2ED] truncate">
                          {skill.name}
                        </span>
                      </div>
                      {skill.level && (
                        <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-[#F5F2ED]/15 bg-[#151515] text-[#F5F2ED]/75 whitespace-nowrap">
                          {skill.level}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Row 3: Verified Highlight Metrics */}
        <div
          data-reveal=""
          style={{ '--i': 5 } as React.CSSProperties}
          className="rounded-2xl border border-[#F5F2ED]/10 bg-[#111] p-5 transition-all duration-300 hover:border-[#8B0D1A] shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
        >
          <div className="mb-3.5 pb-2.5 border-b border-[#F5F2ED]/10 flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widest text-[#E03A4E] font-semibold">
              VERIFIED OVERVIEW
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
        </div>
      </div>
    </section>
  );
};
