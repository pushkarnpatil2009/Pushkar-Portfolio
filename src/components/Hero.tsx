import React, { useState, useEffect, useRef } from 'react';
import { portfolioConfig, EditorialPillar } from '../data/portfolioData';
import { useSlideReveal } from '../hooks/useSlideReveal';
import { MapPin, ArrowDown, FileText, Download, PlusCircle } from 'lucide-react';
import { ResumeModal } from './ResumeModal';
import { downloadResumePdf } from '../lib/resumePdf';

// ---------- Typewriter role hook ----------
function useTypewriter(roles: string[], reducedMotion: boolean) {
  const [display, setDisplay] = useState(roles[0] ?? '');
  const [showCaret, setShowCaret] = useState(true);
  const rolesKey = roles.join('|');

  useEffect(() => {
    const firstRole = roles[0] ?? '';
    setDisplay(firstRole);
    if (reducedMotion || roles.length <= 1) {
      return;
    }

    let roleIdx = 0;
    let charIdx = firstRole.length;
    let deleting = false;
    let pausing = true;
    let timeoutId: ReturnType<typeof setTimeout>;

    const TYPE_SPEED = 62;
    const DELETE_SPEED = 36;
    const PAUSE_AFTER = 1750;
    const PAUSE_BEFORE = 280;

    const tick = () => {
      const current = roles[roleIdx] ?? roles[0] ?? '';

      if (pausing) {
        pausing = false;
        deleting = true;
        timeoutId = setTimeout(tick, PAUSE_BEFORE);
        return;
      }

      if (!deleting) {
        charIdx = Math.min(charIdx + 1, current.length);
        setDisplay(current.slice(0, charIdx));
        if (charIdx >= current.length) {
          pausing = true;
          timeoutId = setTimeout(tick, PAUSE_AFTER);
        } else {
          timeoutId = setTimeout(tick, TYPE_SPEED);
        }
      } else {
        charIdx = Math.max(charIdx - 1, 0);
        setDisplay(current.slice(0, charIdx));
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          timeoutId = setTimeout(tick, TYPE_SPEED);
        } else {
          timeoutId = setTimeout(tick, DELETE_SPEED);
        }
      }
    };

    timeoutId = setTimeout(tick, PAUSE_AFTER);
    return () => clearTimeout(timeoutId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion, rolesKey]);

  useEffect(() => {
    if (reducedMotion) return;
    const id = setInterval(() => setShowCaret((v) => !v), 530);
    return () => clearInterval(id);
  }, [reducedMotion]);

  return { display, showCaret };
}

const GithubIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

const LinkedinIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

interface RotatingBulletProps {
  pillar: EditorialPillar;
  staggerMs: number;
  isPaused: boolean;
  reducedMotion: boolean;
}

const RotatingBullet: React.FC<RotatingBulletProps> = ({
  pillar,
  staggerMs,
  isPaused,
  reducedMotion,
}) => {
  const [index, setIndex] = useState(0);
  const [animState, setAnimState] = useState<'visible' | 'exiting' | 'entering'>('visible');
  const descriptions = pillar.descriptions;

  useEffect(() => {
    if (reducedMotion) return;

    let intervalId: ReturnType<typeof setInterval>;

    const initialTimer = setTimeout(() => {
      intervalId = setInterval(() => {
        if (!isPaused) {
          setAnimState('exiting');

          setTimeout(() => {
            setIndex((prev) => (prev + 1) % descriptions.length);
            setAnimState('entering');

            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                setAnimState('visible');
              });
            });
          }, 280);
        }
      }, 5000);
    }, staggerMs);

    return () => {
      clearTimeout(initialTimer);
      if (intervalId) clearInterval(intervalId);
    };
  }, [descriptions.length, isPaused, reducedMotion, staggerMs]);

  const getTextStyle = () => {
    if (reducedMotion) {
      return 'opacity-65 translate-y-0';
    }
    switch (animState) {
      case 'exiting':
        return 'opacity-0 -translate-y-2 transition-all duration-300 ease-in';
      case 'entering':
        return 'opacity-0 translate-y-2';
      case 'visible':
      default:
        return 'opacity-65 translate-y-0 transition-all duration-300 ease-out';
    }
  };

  return (
    <div className="group flex flex-col text-left">
      <div className="flex items-start gap-2 mb-1">
        <span className="text-[#8B0D1A] font-bold text-base leading-none mt-0.5">+</span>
        <span className="text-xs font-semibold uppercase tracking-wider text-[#F5F2ED] group-hover:text-[#E03A4E] transition-colors">
          {pillar.title}
        </span>
      </div>

      <div className="min-h-[38px] pl-4 relative overflow-hidden flex items-start">
        <p className={`text-[11px] text-[#F5F2ED] leading-snug transform will-change-transform ${getTextStyle()}`}>
          {descriptions[reducedMotion ? 0 : index]}
        </p>
      </div>
    </div>
  );
};

export const Hero: React.FC = () => {
  const [isBulletsHovered, setIsBulletsHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const { display: roleDisplay, showCaret } = useTypewriter(
    portfolioConfig.personal.typewriterRoles,
    reducedMotion
  );

  const heroRef = useRef<HTMLElement>(null);
  const revealActive = useSlideReveal(heroRef);

  return (
    <>
      <section
        id="hero"
        ref={heroRef}
        data-slide=""
        data-active={revealActive}
        className="slide-section relative min-h-[100dvh] w-full flex flex-col justify-between pt-20 pb-6 px-6 sm:px-8 lg:px-12 overflow-hidden bg-[#0B0B0B]"
      >
        {/* 1. GIANT BACKGROUND DISPLAY TEXT: "PUSHKAR" */}
        <div
          className="absolute inset-0 flex items-end justify-center pointer-events-none select-none z-0 overflow-hidden pb-[6vh] sm:pb-[8vh]"
          aria-hidden="true"
        >
          <span
            className="hidden md:block font-display font-black tracking-tighter text-[25vw] leading-[0.78] uppercase"
            style={{
              letterSpacing: '-0.03em',
              transform: 'scaleY(1.42)',
              transformOrigin: 'center bottom',
              background:
                'linear-gradient(to bottom, rgba(162, 18, 30, 0.88) 0%, rgba(139, 13, 26, 0.72) 55%, rgba(139, 13, 26, 0.06) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            PUSHKAR
          </span>
          <div
            className="md:hidden flex flex-col items-center justify-center font-display font-black tracking-tighter text-[32vw] leading-[0.8] uppercase -translate-y-8"
            style={{
              transform: 'scaleY(1.3)',
              background:
                'linear-gradient(to bottom, rgba(162, 18, 30, 0.85) 0%, rgba(139, 13, 26, 0.50) 50%, rgba(139, 13, 26, 0.08) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            <span>PUSH</span>
            <span>KAR</span>
          </div>
        </div>

        {/* Soft dark gradient behind left text column to guarantee contrast */}
        <div
          className="absolute inset-y-0 left-0 w-[56%] pointer-events-none z-10"
          style={{
            background:
              'linear-gradient(to right, rgba(11, 11, 11, 0.92) 0%, rgba(11, 11, 11, 0.6) 50%, transparent 100%)',
          }}
          aria-hidden="true"
        />

        {/* 2. MAIN HERO CONTENT GRID */}
        <div className="relative z-10 max-w-7xl mx-auto w-full flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-end">
          {/* LEFT COLUMN: Name, Pitch, Role & CTAs */}
          <div className="lg:col-span-5 flex flex-col justify-center self-center text-left order-2 lg:order-1 pt-4 lg:pt-0 pb-4 lg:pb-8 z-20">
            <div data-reveal="" style={{ '--i': 1 } as React.CSSProperties} className="mb-1">
              <span className="font-script text-3xl sm:text-4xl lg:text-5xl text-[#8B0D1A] tracking-wide inline-block">
                Hello, I&apos;m
              </span>
            </div>

            <h1
              data-reveal=""
              style={{ '--i': 2 } as React.CSSProperties}
              className="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-[6.25rem] tracking-tight uppercase text-[#F5F2ED] leading-[0.88] mb-3"
            >
              PUSHKAR
              <span className="block text-[#F5F2ED]/92">PATIL</span>
            </h1>

            {/* Typewriter Role Line — min-h prevents clipping or layout shift */}
            <div
              className="min-h-[2rem] flex items-center gap-2.5 mb-5"
              aria-label={`Role: ${roleDisplay || portfolioConfig.personal.fixedRole}`}
            >
              <span className="w-2 h-2 rounded-full bg-[#E03A4E] shrink-0 shadow-[0_0_8px_#E03A4E]" />
              <span className="font-mono text-xs sm:text-sm md:text-base text-[#E03A4E] tracking-wider uppercase font-bold leading-snug">
                {roleDisplay}
                <span
                  aria-hidden="true"
                  className="inline-block w-[2px] h-[1.05em] align-middle ml-[2px] bg-[#E03A4E]"
                  style={{ opacity: showCaret ? 1 : 0 }}
                />
              </span>
            </div>

            {/* Strategic Pitch */}
            <p className="text-sm sm:text-base text-[#F5F2ED]/85 font-normal leading-relaxed max-w-md mb-5">
              {portfolioConfig.personal.pitch}
            </p>

            {/* Location */}
            <div className="flex items-center gap-2 text-xs font-mono text-[#F5F2ED]/70 mb-7 uppercase tracking-widest">
              <MapPin className="w-3.5 h-3.5 text-[#E03A4E]" />
              <span>PUNE, INDIA</span>
            </div>

            {/* Prominent Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 mb-6">
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('work')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#8B0D1A] hover:bg-[#A8111F] text-[#F5F2ED] text-xs font-mono tracking-widest uppercase font-semibold transition-all duration-300 shadow-[0_4px_25px_rgba(139,13,26,0.35)] hover:shadow-[0_6px_30px_rgba(139,13,26,0.55)] hover:-translate-y-0.5 cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
              >
                View Projects
              </a>

              {portfolioConfig.contact.resumeUrl ? (
                <a
                  href={portfolioConfig.contact.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#F5F2ED]/25 hover:border-[#8B0D1A] text-[#F5F2ED] text-xs font-mono tracking-widest uppercase transition-all duration-300 hover:bg-[#8B0D1A]/10 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
                >
                  <FileText className="w-3.5 h-3.5 text-[#E03A4E]" />
                  <span>Resume</span>
                </a>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#F5F2ED]/25 hover:border-[#8B0D1A] text-[#F5F2ED] text-xs font-mono tracking-widest uppercase transition-all duration-300 hover:bg-[#8B0D1A]/10 whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#E03A4E]" />
                    <span>Resume</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadResumePdf()}
                    aria-label="Download Resume PDF"
                    title="Download Pushkar_Patil_Resume.pdf"
                    className="inline-flex items-center gap-2 px-4 py-3.5 rounded-full border border-[#F5F2ED]/25 hover:border-[#8B0D1A] text-[#F5F2ED] text-xs font-mono tracking-widest uppercase transition-all duration-300 hover:bg-[#8B0D1A]/10 whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
                  >
                    <Download className="w-3.5 h-3.5 text-[#E03A4E]" />
                    <span>PDF</span>
                  </button>
                </>
              )}
            </div>

            {/* Visible GitHub & LinkedIn Links */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {portfolioConfig.urls.github && (
                <a
                  href={portfolioConfig.urls.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#F5F2ED]/15 hover:border-[#8B0D1A] text-[#F5F2ED]/80 hover:text-[#F5F2ED] hover:bg-[#8B0D1A]/10 transition-all text-[11px] font-mono uppercase tracking-wider whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              )}
              {portfolioConfig.urls.linkedin && (
                <a
                  href={portfolioConfig.urls.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#F5F2ED]/15 hover:border-[#8B0D1A] text-[#F5F2ED]/80 hover:text-[#F5F2ED] hover:bg-[#8B0D1A]/10 transition-all text-[11px] font-mono uppercase tracking-wider whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              )}
              {portfolioConfig.urls.instagram && (
                <a
                  href={portfolioConfig.urls.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#F5F2ED]/15 hover:border-[#8B0D1A] text-[#F5F2ED]/80 hover:text-[#F5F2ED] hover:bg-[#8B0D1A]/10 transition-all text-[11px] font-mono uppercase tracking-wider whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
                  aria-label="Instagram Profile"
                >
                  <InstagramIcon className="w-4 h-4" />
                  <span>Instagram</span>
                </a>
              )}
            </div>
          </div>

          {/* CENTER: Cutout Portrait */}
          <div className="lg:col-span-4 relative flex items-end justify-center order-1 lg:order-2 select-none z-15 pointer-events-none h-full overflow-visible">
            <div className="relative flex items-end justify-center w-full h-full">
              <div
                className="absolute bottom-[36%] left-1/2 -translate-x-1/2 w-[520px] h-[520px] rounded-full pointer-events-none -z-10"
                style={{
                  background:
                    'radial-gradient(circle, rgba(168, 17, 31, 0.42) 0%, rgba(139, 13, 26, 0.14) 44%, transparent 72%)',
                }}
              />

              <div className="relative overflow-visible flex items-end justify-center">
                <img
                  src={portfolioConfig.personal.photo.src}
                  alt={portfolioConfig.personal.photo.alt}
                  width={1021}
                  height={1200}
                  className="w-auto h-[38vh] sm:h-[58vh] lg:h-[74vh] max-w-none object-contain object-bottom mx-auto"
                  style={{
                    filter:
                      'grayscale(1) contrast(1.16) brightness(1.02) drop-shadow(0 0 18px rgba(168, 17, 31, 0.25)) drop-shadow(0 22px 34px rgba(0, 0, 0, 0.9))',
                  }}
                  loading="eager"
                  fetchPriority="high"
                />

                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/70 to-transparent pointer-events-none" />
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Editorial Pillars */}
          <div
            className="lg:col-span-3 hidden lg:flex flex-col justify-center self-center order-3 pl-4 pb-6 z-20"
            onMouseEnter={() => setIsBulletsHovered(true)}
            onMouseLeave={() => setIsBulletsHovered(false)}
          >
            <div
              data-reveal=""
              style={{ '--i': 9 } as React.CSSProperties}
              className="p-4 rounded-xl border border-[#F5F2ED]/10 bg-[#121212]/75 backdrop-blur-sm mb-6"
            >
              <div className="flex items-center gap-2 text-[#E03A4E] mb-2">
                <PlusCircle className="w-4 h-4" />
                <span className="text-[10px] font-mono tracking-widest uppercase">Philosophy</span>
              </div>
              <p className="text-xs text-[#F5F2ED]/90 font-medium leading-relaxed">
                &ldquo;Learn by building. Improve by experimenting.&rdquo;
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {portfolioConfig.editorialPillars.map((pillar, i) => (
                <div key={pillar.title} data-reveal="" style={{ '--i': 10 + i } as React.CSSProperties}>
                  <RotatingBullet
                    pillar={pillar}
                    staggerMs={i * 1500}
                    isPaused={isBulletsHovered}
                    reducedMotion={reducedMotion}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3. HERO BOTTOM BAR */}
        <div className="relative z-20 max-w-7xl mx-auto w-full pt-4 pr-16 lg:pr-24 flex items-center justify-between border-t border-[#F5F2ED]/10 text-xs font-mono text-[#F5F2ED]/55">
          <div className="flex items-center gap-6">
            <span>Zeal College of Engineering &amp; Research, Pune · B.Tech AI &amp; DS</span>
            <span className="hidden sm:inline text-[#8B0D1A]">•</span>
            <span className="hidden sm:inline">AI, Machine Learning &amp; Web Development</span>
          </div>

          <a
            href="#work"
            className="flex items-center gap-2 text-[#F5F2ED]/75 hover:text-[#E03A4E] transition-colors cursor-pointer group shrink-0 whitespace-nowrap"
          >
            <span className="uppercase tracking-widest text-[11px]">Explore Projects</span>
            <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-1 transition-transform text-[#E03A4E]" />
          </a>
        </div>
      </section>

      {resumeOpen && <ResumeModal onClose={() => setResumeOpen(false)} />}
    </>
  );
};
