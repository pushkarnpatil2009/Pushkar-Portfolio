import React, { useRef } from 'react';
import { portfolioConfig } from '../data/portfolioData';
import SkillsArc, { skillIconMap } from './SkillsArc';
import { SectionHeader } from './SectionHeader';
import { useSlideReveal } from '../hooks/useSlideReveal';
import { Database } from 'lucide-react';

export const EducationSkills: React.FC = () => {
  const { skillGroups } = portfolioConfig;
  const skillsRef = useRef<HTMLElement>(null);
  const revealActive = useSlideReveal(skillsRef);

  return (
    <section
      id="skills"
      ref={skillsRef}
      data-slide=""
      data-active={revealActive}
      className="slide-section relative z-20 w-full py-10 lg:!h-auto lg:!overflow-visible lg:py-12 px-6 sm:px-8 lg:px-12 bg-transparent"
    >
      <div className="max-w-7xl mx-auto w-full">
        <SectionHeader
          label="04. SKILLS"
          title="SKILLS"
          caption="ORGANIZED ACROSS 5 CORE DISCIPLINES"
          className="mb-4 pb-3"
        />

        {/* Row 1: Interactive Skills Arc */}
        <div data-reveal="" style={{ '--i': 3 } as React.CSSProperties} className="w-full mb-6">
          <SkillsArc />
        </div>

        {/* Row 2: Organized 5-Category Skill Cards Grid */}
        <div
          data-reveal=""
          style={{ '--i': 4 } as React.CSSProperties}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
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

              <div className="space-y-2">
                {group.skills.map((skill) => {
                  const Icon = skillIconMap[skill.name] || Database;
                  return (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#F5F2ED]/10 bg-[#0B0B0B]/70 px-3.5 py-2"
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
      </div>
    </section>
  );
};
