import React, { useEffect, useRef, useState } from 'react';
import { skillCategories } from '../data/portfolioData';
import {
  SiOpenjdk,
  SiC,
  SiHtml5,
  SiPython,
  SiCplusplus,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiVite,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPrisma,
  SiPostgresql,
  SiMongodb,
  SiFirebase,
  SiDocker,
  SiGit,
  SiGithub,
  SiPostman,
  SiJupyter,
  SiScikitlearn,
  SiSocketdotio,
  SiVercel,
  SiNotion,
  SiGooglegemini
} from 'react-icons/si';
import {
  Database,
  Network,
  BarChart3,
  Sparkles,
  Gauge,
  BarChartHorizontal,
  Lightbulb,
  Webhook,
  Link2,
  CheckCircle2,
  Bug,
  Code2,
  BrainCircuit,
  TerminalSquare,
  Globe,
  Smartphone,
  BellRing,
  Palette
} from 'lucide-react';

type Skill = { name: string; label?: string; desc: string; icon?: string };
type Category = { name: string; skills: Skill[] };

interface FlatSkill {
  name: string;
  label: string;
  desc: string;
  category: string;
}

const cats = skillCategories as Category[];

// Flatten all categories in order (Languages, Frontend, Backend, Databases, AI / ML, Testing, Tools)
const allSkills: FlatSkill[] = cats.flatMap((cat) =>
  cat.skills.map((skill) => ({
    name: skill.name,
    label: skill.label || skill.name.split(' ')[0].slice(0, 9),
    desc: skill.desc,
    category: cat.name
  }))
);

const categories = cats.map((c) => c.name);

// Explicit name-to-icon mapping
export const skillIconMap: Record<
  string,
  React.ComponentType<{ size?: number | string; className?: string; style?: React.CSSProperties }>
> = {
  Java: SiOpenjdk,
  Python: SiPython,
  C: SiC,
  'C++': SiCplusplus,
  HTML: SiHtml5,
  CSS: Code2,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  SQL: Database,
  React: SiReact,
  Vite: SiVite,
  'Tailwind CSS': SiTailwindcss,
  Recharts: BarChart3,
  'Node.js': SiNodedotjs,
  'Express.js': SiExpress,
  'REST APIs': Network,
  'Socket.io': SiSocketdotio,
  Prisma: SiPrisma,
  MongoDB: SiMongodb,
  PostgreSQL: SiPostgresql,
  Firebase: SiFirebase,
  'Artificial Intelligence': BrainCircuit,
  'Generative AI': Sparkles,
  'Prompt Engineering': TerminalSquare,
  'Machine Learning': Network,
  'Data Analysis': BarChart3,
  'Google AI Studio': SiGooglegemini,
  'Web Application Development': Globe,
  'Progressive Web Apps': Smartphone,
  'Web Notifications': BellRing,
  'LLM Integration': Sparkles,
  'Scikit-learn': SiScikitlearn,
  'Model Evaluation': Gauge,
  SHAP: BarChartHorizontal,
  LIME: Lightbulb,
  'API Testing': Webhook,
  'Integration Testing': Link2,
  'Functional Testing': CheckCircle2,
  Debugging: Bug,
  Postman: SiPostman,
  VSCode: Code2,
  Git: SiGit,
  GitHub: SiGithub,
  Vercel: SiVercel,
  Canva: Palette,
  Notion: SiNotion,
  Jupyter: SiJupyter,
  Docker: SiDocker
};

export default function SkillsArc() {
  const [active, setActive] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [clickPaused, setClickPaused] = useState(false);
  const [R, setR] = useState(380);

  const pauseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastClickTimeRef = useRef<number>(0);
  const touchStartX = useRef<number | null>(null);
  const hasNudged = useRef(false);
  const nudgeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const arcContainerRef = useRef<HTMLDivElement>(null);

  const cancelNudge = () => {
    hasNudged.current = true;
    if (nudgeTimerRef.current) {
      clearTimeout(nudgeTimerRef.current);
      nudgeTimerRef.current = null;
    }
  };

  const n = allSkills.length;

  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Responsive radius: R ~380px on desktop, ~150px on mobile
  useEffect(() => {
    const handleResize = () => setR(window.innerWidth < 768 ? 150 : 380);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Interaction pause helper: resumes 4s after mouse leaves or 4s after last click
  const registerClick = (idx: number) => {
    cancelNudge();
    const now = Date.now();
    if (now - lastClickTimeRef.current < 400) return; // 400ms debounce
    lastClickTimeRef.current = now;

    setActive(idx);
    setClickPaused(true);

    if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    pauseTimerRef.current = setTimeout(() => {
      setClickPaused(false);
    }, 4000);
  };

  const handleMouseEnter = () => {
    cancelNudge();
    setIsHovered(true);
    if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setClickPaused(true);
    if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    pauseTimerRef.current = setTimeout(() => {
      setClickPaused(false);
    }, 4000);
  };

  // Auto-advance every 5s unless hovered, clicked, or reduced-motion
  useEffect(() => {
    if (isHovered || clickPaused || reduce) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % n);
    }, 5000);
    return () => clearInterval(timer);
  }, [isHovered, clickPaused, reduce, n]);

  // One-time nudge on first visit when #skills becomes data-active="true"
  useEffect(() => {
    if (reduce || hasNudged.current) return;
    const slideEl = arcContainerRef.current?.closest('[data-slide]');
    if (!slideEl) return;

    const triggerNudge = () => {
      if (hasNudged.current) return;
      nudgeTimerRef.current = setTimeout(() => {
        if (!hasNudged.current) {
          hasNudged.current = true;
          setActive((prev) => (prev + 1) % n);
        }
      }, 1400);
    };

    if (slideEl.getAttribute('data-active') === 'true') {
      triggerNudge();
      return () => {
        if (nudgeTimerRef.current) clearTimeout(nudgeTimerRef.current);
      };
    }

    const observer = new MutationObserver(() => {
      if (slideEl.getAttribute('data-active') === 'true') {
        triggerNudge();
        observer.disconnect();
      }
    });
    observer.observe(slideEl, { attributes: true, attributeFilter: ['data-active'] });

    return () => {
      observer.disconnect();
      if (nudgeTimerRef.current) clearTimeout(nudgeTimerRef.current);
    };
  }, [reduce, n]);

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
      if (nudgeTimerRef.current) clearTimeout(nudgeTimerRef.current);
    };
  }, []);

  // Tab shortcut: rotates arc to the first skill of that category (900ms)
  const handleTabClick = (catName: string) => {
    const targetIdx = allSkills.findIndex((s) => s.category.toUpperCase() === catName.toUpperCase());
    if (targetIdx !== -1) {
      registerClick(targetIdx);
    }
  };

  const small = R < 200;
  const size = small ? 52 : 72;
  const W = R * 2 + (small ? 60 : 160);
  const centerY = R + (small ? 35 : 45);

  // Concentric arc radii & trimmed height to keep ~40px between description and tabs
  const R_inner = small ? R * 0.62 : R * 0.68;
  const centerContentTop = centerY - R_inner + (small ? 14 : 24);
  const H = centerY + (small ? 85 : 70);

  const activeSkill = allSkills[active] || allSkills[0];
  const CenterIcon = skillIconMap[activeSkill?.name] || Database;

  return (
    <div
      ref={arcContainerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          registerClick((active + 1) % n);
        }
        if (e.key === 'ArrowLeft') {
          registerClick((active - 1 + n) % n);
        }
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(dx) > 35) {
          if (dx < 0) {
            registerClick((active + 1) % n);
          } else {
            registerClick((active - 1 + n) % n);
          }
        }
        touchStartX.current = null;
      }}
      tabIndex={0}
      aria-label="Interactive Skills Arc"
      className="outline-none focus:ring-1 focus:ring-[#8B0D1A]/50 rounded-3xl"
      style={{
        position: 'relative',
        margin: '0 auto',
        maxWidth: W,
        userSelect: 'none'
      }}
    >
      <style>{`
        @keyframes arcBob {
          0%, 100% { transform: translateY(-4px); }
          50% { transform: translateY(4px); }
        }
        @keyframes centerFade {
          0% { opacity: 0; transform: translateY(6px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        .arc-orb {
          position: absolute;
          border-radius: 50%;
          cursor: pointer;
          border: 1px solid rgba(224, 58, 78, 0.45);
          padding: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background:
            repeating-conic-gradient(from 20deg, rgba(245, 242, 237, 0.04) 0 30deg, rgba(11, 11, 11, 0.08) 30deg 60deg),
            radial-gradient(circle at 30% 25%, #3a1216 0%, #1a0a0c 55%, #0B0B0B 100%);
          box-shadow: 0 0 18px rgba(139, 13, 26, 0.45), inset 0 0 12px rgba(139, 13, 26, 0.5);
          transition: left 900ms cubic-bezier(0.25, 1, 0.5, 1),
                      top 900ms cubic-bezier(0.25, 1, 0.5, 1),
                      width 400ms ease,
                      height 400ms ease,
                      box-shadow 400ms ease,
                      border-color 300ms ease,
                      opacity 300ms ease;
        }

        /* Hover only lifts and brightens, NO rotation */
        .arc-orb:hover {
          border-color: rgba(224, 58, 78, 0.85);
          box-shadow: 0 0 28px rgba(224, 58, 78, 0.65), inset 0 0 12px rgba(139, 13, 26, 0.6);
        }

        .arc-orb:hover .orb-inner {
          transform: translateY(-4px);
        }

        .arc-orb.active {
          background:
            repeating-conic-gradient(from 20deg, rgba(245, 242, 237, 0.06) 0 30deg, rgba(11, 11, 11, 0.08) 30deg 60deg),
            radial-gradient(circle at 30% 25%, #8B0D1A 0%, #3a0a10 70%, #1a0a0c 100%);
          border-color: rgba(224, 58, 78, 0.85);
          box-shadow: 0 0 40px rgba(224, 58, 78, 0.6), inset 0 0 14px rgba(224, 58, 78, 0.4);
          outline: 1.5px solid rgba(245, 242, 237, 0.7);
          outline-offset: 2px;
        }

        .orb-inner {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 100%;
          animation: arcBob 8s ease-in-out infinite;
          transition: transform 300ms ease;
        }

        .arc-tab {
          border: 1px solid rgba(245, 242, 237, 0.15);
          background: transparent;
          color: rgba(245, 242, 237, 0.75);
          padding: 8px 16px;
          border-radius: 9999px;
          font: 600 12px ui-monospace, monospace;
          letter-spacing: 0.08em;
          cursor: pointer;
          white-space: nowrap;
          transition: all 300ms ease;
        }

        .arc-tab:hover {
          border-color: rgba(224, 58, 78, 0.5);
          color: #F5F2ED;
        }

        .arc-tab.active {
          border-color: #8B0D1A;
          background: rgba(139, 13, 26, 0.22);
          color: #F5F2ED;
          box-shadow: 0 0 16px rgba(139, 13, 26, 0.35);
        }

        @media (prefers-reduced-motion: reduce) {
          .orb-inner { animation: none !important; }
          .arc-orb { transition: none !important; }
        }
      `}</style>

      {/* Radial crimson glow behind the arc */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '50%',
          top: centerY - R * 0.45,
          transform: 'translate(-50%, -50%)',
          width: Math.min(W, 780),
          height: R * 1.1,
          background: 'radial-gradient(ellipse at center, rgba(139, 13, 26, 0.18) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0
        }}
      />

      {/* Arc Canvas */}
      <div style={{ position: 'relative', height: H, width: W }}>
        {/* Concentric Arc Lines */}
        <svg
          width={W}
          height={centerY + 40}
          aria-hidden="true"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1 }}
        >
          {/* Outer Arc Line */}
          <path
            d={`M ${W / 2 - R} ${centerY} A ${R} ${R} 0 0 1 ${W / 2 + R} ${centerY}`}
            fill="none"
            stroke="rgba(245, 242, 237, 0.10)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          {/* Inner Arc Line */}
          <path
            d={`M ${W / 2 - R_inner} ${centerY} A ${R_inner} ${R_inner} 0 0 1 ${W / 2 + R_inner} ${centerY}`}
            fill="none"
            stroke="rgba(245, 242, 237, 0.08)"
            strokeWidth="1"
          />
        </svg>

        {/* All skills on ONE continuous arc */}
        {allSkills.map((skill, i) => {
          // Circular offset: mapped to [-n/2, n/2]
          const rawDiff = ((i - active) % n + n) % n;
          const off = rawDiff > n / 2 ? rawDiff - n : rawDiff;

          // Desktop: 5 nearest orbs on each side (11 visible). Mobile: 2 on each side (5 visible)
          const maxVis = small ? 2 : 5;
          const isVisible = Math.abs(off) <= maxVis;

          // Angle formula: 90deg - off * 15deg (desktop) or 90deg - off * 34deg (mobile)
          const stepAngle = small ? 34 : 15;
          const angleDeg = 90 - off * stepAngle;
          const a = (angleDeg * Math.PI) / 180;

          const x = W / 2 + Math.cos(a) * R;
          const y = centerY - Math.sin(a) * R;

          const isActive = off === 0;
          const sz = isActive ? Math.round(size * 1.3) : size;
          const iconSize = Math.round(sz * 0.55);

          const IconComponent = skillIconMap[skill.name] || Database;

          return (
            <button
              key={skill.name}
              aria-label={`${skill.name} (${skill.category})`}
              className={`arc-orb ${isActive ? 'active' : ''}`}
              onClick={() => registerClick(i)}
              style={{
                left: x - sz / 2,
                top: y - sz / 2,
                width: sz,
                height: sz,
                opacity: isVisible ? 1 : 0,
                pointerEvents: isVisible ? 'auto' : 'none',
                zIndex: isActive ? 20 : 10 - Math.abs(off)
              }}
            >
              <div
                className="orb-inner"
                style={{
                  animationDelay: `${(i % 7) * 0.35}s`
                }}
              >
                <IconComponent
                  size={iconSize}
                  style={{
                    color: '#F5F2ED',
                    filter: isActive ? 'drop-shadow(0 0 6px rgba(245, 242, 237, 0.6))' : 'none'
                  }}
                />
              </div>

              {/* Label underneath orb */}
              <span
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  marginTop: 6,
                  fontStyle: 'normal',
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                  font: small
                    ? '700 9px ui-monospace, monospace'
                    : '700 10px ui-monospace, monospace',
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                  color: isActive ? '#F5F2ED' : 'rgba(245, 242, 237, 0.80)',
                  opacity: Math.abs(off) <= (small ? 2 : 3) ? (isActive ? 1 : 0.8) : 0,
                  visibility: Math.abs(off) <= (small ? 2 : 3) ? 'visible' : 'hidden',
                  pointerEvents: 'none',
                  transition: 'opacity 300ms ease, color 300ms ease'
                }}
              >
                {skill.label}
              </span>
            </button>
          );
        })}

        {/* Centre of the Arc: Large Copy of Active Orb + Skill Details */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: centerContentTop,
            transform: 'translateX(-50%)',
            textAlign: 'center',
            width: Math.min(460, W - 40),
            zIndex: 15,
            pointerEvents: 'none'
          }}
        >
          <div
            key={active}
            style={{
              animation: 'centerFade 400ms ease-out both',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
          >
            {/* Large Active Orb Representation */}
            <div
              style={{
                width: small ? 56 : 94,
                height: small ? 56 : 94,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background:
                  'repeating-conic-gradient(from 20deg, rgba(245, 242, 237, 0.05) 0 30deg, rgba(11, 11, 11, 0.08) 30deg 60deg), radial-gradient(circle at 30% 25%, #8B0D1A 0%, #3a0a10 70%, #1a0a0c 100%)',
                border: '1px solid rgba(224, 58, 78, 0.75)',
                boxShadow: '0 0 32px rgba(224, 58, 78, 0.55), inset 0 0 14px rgba(224, 58, 78, 0.4)',
                marginBottom: small ? 6 : 10
              }}
            >
              <CenterIcon
                size={small ? 30 : 52}
                style={{
                  color: '#F5F2ED',
                  filter: 'drop-shadow(0 0 8px rgba(245, 242, 237, 0.7))'
                }}
              />
            </div>

            {/* Skill Name */}
            <h3
              className="font-display font-black text-2xl sm:text-4xl uppercase tracking-tight text-[#F5F2ED]"
              style={{ margin: 0, lineHeight: 1.1 }}
            >
              {activeSkill?.name}
            </h3>

            {/* Small Crimson Category Tag */}
            <span
              className="font-mono text-xs uppercase tracking-widest font-semibold"
              style={{
                color: '#E03A4E',
                marginTop: 6,
                display: 'inline-block',
                letterSpacing: '0.12em'
              }}
            >
              {activeSkill?.category}
            </span>

            {/* Skill Description */}
            <p
              className="font-sans text-xs sm:text-sm text-[#F5F2ED]/85 leading-relaxed"
              style={{
                marginTop: 6,
                maxWidth: 420
              }}
            >
              {activeSkill?.desc}
            </p>
          </div>
        </div>
      </div>

      {/* Category Tabs below the arc acting as shortcuts */}
      <div
        className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-2 pt-1 px-2 no-scrollbar"
        style={{
          justifyContent: small ? 'flex-start' : 'center',
          marginTop: 10
        }}
      >
        {categories.map((catName) => {
          const isTabActive = activeSkill?.category.toUpperCase() === catName.toUpperCase();
          return (
            <button
              key={catName}
              className={`arc-tab ${isTabActive ? 'active' : ''}`}
              onClick={() => handleTabClick(catName)}
            >
              {catName.toUpperCase()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
