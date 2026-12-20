import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
  useId,
} from 'react';
import { createPortal } from 'react-dom';
import { portfolioConfig, JourneyEntry } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { useSlideReveal } from '../hooks/useSlideReveal';

// ─── Modal ─────────────────────────────────────────────────────────────────────

interface ModalProps {
  entries: JourneyEntry[];
  activeIndex: number;
  onChangeIndex: (i: number) => void;
  onClose: () => void;
}

const JourneyModal: React.FC<ModalProps> = ({
  entries,
  activeIndex,
  onChangeIndex,
  onClose,
}) => {
  const entry = entries[activeIndex];
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  // lock body scroll
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // focus trap + Esc
  useEffect(() => {
    closeButtonRef.current?.focus();

    const handle = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab') {
        const panel = panelRef.current;
        if (!panel) return;
        const focusable = panel.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last?.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first?.focus();
          }
        }
      }
    };
    document.addEventListener('keydown', handle);
    return () => document.removeEventListener('keydown', handle);
  }, [onClose]);

  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex < entries.length - 1;

  return createPortal(
    <div
      className="fixed inset-0 z-[1000] flex items-start justify-center px-4 pt-8 pb-8 overflow-y-auto"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div
        ref={panelRef}
        className="relative w-full bg-[#101010] border border-[#F5F2ED]/10 rounded-2xl p-8 flex flex-col gap-6 my-auto"
        style={{ maxWidth: 'min(640px, calc(100vw - 32px))', minHeight: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          ref={closeButtonRef}
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full border border-[#F5F2ED]/15 text-[#F5F2ED]/60 hover:border-[#8B0D1A] hover:text-[#F5F2ED] transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        {/* Year pill */}
        <div>
          <span className="inline-block font-mono text-[11px] uppercase tracking-widest text-[#F5F2ED] bg-[#8B0D1A] px-3 py-1 rounded-full">
            {entry.year}
          </span>
        </div>

        {/* Title */}
        <h2
          id={titleId}
          className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight text-[#F5F2ED] leading-tight"
        >
          {entry.title}
        </h2>

        {/* Institution */}
        {entry.institution && (
          <p className="font-mono text-sm text-[#F5F2ED]/70 -mt-4">
            {entry.institution}
            {entry.board ? ` · ${entry.board}` : ''}
          </p>
        )}
        {!entry.institution && entry.board && (
          <p className="font-mono text-sm text-[#F5F2ED]/70 -mt-4">{entry.board}</p>
        )}

        {/* Tag badge */}
        {entry.tag && (
          <span className="inline-block w-fit font-mono text-[11px] uppercase tracking-widest border border-[#8B0D1A] text-[#E03A4E] px-3 py-1 rounded-full -mt-2">
            {entry.tag}
          </span>
        )}

        {/* Summary */}
        <p className="text-sm sm:text-[15px] text-[#F5F2ED]/85 leading-relaxed">
          {entry.summary}
        </p>

        {/* Score */}
        {entry.score && (
          <div className="p-5 rounded-xl bg-[#0B0B0B] border border-[#F5F2ED]/10 flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widest text-[#E03A4E]">
              {entry.scoreLabel ?? 'Score'}
            </span>
            <span className="font-display font-black text-3xl text-[#F5F2ED] leading-none">
              {entry.score}
            </span>
          </div>
        )}

        {/* Facts */}
        <div className="flex flex-col gap-3 border-t border-[#F5F2ED]/10 pt-5">
          {entry.facts.map((fact, i) => (
            <div key={i} className="flex items-start gap-4">
              <span className="font-mono text-[11px] text-[#8B0D1A] font-semibold pt-px flex-shrink-0">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="text-sm text-[#F5F2ED]/80 leading-relaxed">{fact}</span>
            </div>
          ))}
        </div>

        {/* Prev / Next */}
        <div className="flex items-center justify-between pt-2 border-t border-[#F5F2ED]/10">
          <button
            onClick={() => hasPrev && onChangeIndex(activeIndex - 1)}
            disabled={!hasPrev}
            className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F5F2ED]/60 hover:text-[#F5F2ED] disabled:opacity-25 disabled:cursor-not-allowed transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Prev
          </button>
          <span className="font-mono text-[11px] text-[#F5F2ED]/40 uppercase tracking-widest">
            {activeIndex + 1} / {entries.length}
          </span>
          <button
            onClick={() => hasNext && onChangeIndex(activeIndex + 1)}
            disabled={!hasNext}
            className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F5F2ED]/60 hover:text-[#F5F2ED] disabled:opacity-25 disabled:cursor-not-allowed transition-colors"
          >
            Next
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

// ─── Wavy SVG path helper ──────────────────────────────────────────────────────

/**
 * Build a smooth SVG path through 5 evenly-spaced nodes along a horizontal
 * band with a gentle sinusoidal wave.
 */
function buildWavePath(
  width: number,
  height: number,
  nodeCount: number
): { pathD: string; nodePoints: { x: number; y: number }[] } {
  const padding = 72; // space from left/right edges
  const step = (width - padding * 2) / (nodeCount - 1);
  const midY = height / 2;
  const amp = height * 0.22; // wave amplitude

  const nodePoints: { x: number; y: number }[] = Array.from(
    { length: nodeCount },
    (_, i) => ({
      x: padding + i * step,
      y: midY + (i % 2 === 0 ? -amp : amp),
    })
  );

  // Catmull-Rom → cubic bezier for smooth curve
  const pts = nodePoints;
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
  }

  return { pathD: d, nodePoints };
}

// ─── Main Section ──────────────────────────────────────────────────────────────

export const JourneySection: React.FC = () => {
  const entries = portfolioConfig.journey as JourneyEntry[];
  const [reducedMotion, setReducedMotion] = useState(false);

  // Timeline state
  const [activeNode, setActiveNode] = useState(0);
  const [userClicked, setUserClicked] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState(0);

  // Scroll reveal
  const sectionRef = useRef<HTMLElement>(null);
  const revealActive = useSlideReveal(sectionRef);
  const [sectionVisible, setSectionVisible] = useState(false);

  // SVG / path
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [svgSize, setSvgSize] = useState({ width: 900, height: 180 });
  const [pathLength, setPathLength] = useState(0);
  const [pathDrawn, setPathDrawn] = useState(false);
  const [nodesVisible, setNodesVisible] = useState<boolean[]>(
    Array(entries.length).fill(false)
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
  }, []);

  // Measure SVG container
  const measureSvg = useCallback(() => {
    if (!svgRef.current) return;
    const { width } = svgRef.current.getBoundingClientRect();
    if (width > 0) {
      setSvgSize({ width, height: 180 });
    }
  }, []);

  useEffect(() => {
    measureSvg();
    const ro = new ResizeObserver(measureSvg);
    if (svgRef.current) ro.observe(svgRef.current);
    return () => ro.disconnect();
  }, [measureSvg]);

  // Intersection observer for section reveal
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSectionVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Measure path length once SVG size is known
  useEffect(() => {
    if (pathRef.current) {
      const len = pathRef.current.getTotalLength();
      setPathLength(len);
    }
  }, [svgSize]);

  // Trigger draw animation when section visible
  useEffect(() => {
    if (!sectionVisible || pathDrawn) return;

    if (reducedMotion) {
      setPathDrawn(true);
      setNodesVisible(Array(entries.length).fill(true));
      return;
    }

    // Draw path over 1.6s
    const drawDuration = 1600;
    const start = performance.now();
    const animate = (now: number) => {
      const t = Math.min((now - start) / drawDuration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      if (pathRef.current && pathLength > 0) {
        pathRef.current.style.strokeDashoffset = String(pathLength * (1 - ease));
      }
      if (t < 1) {
        requestAnimationFrame(animate);
      } else {
        setPathDrawn(true);
      }
    };
    if (pathLength > 0) requestAnimationFrame(animate);
  }, [sectionVisible, pathLength, pathDrawn, reducedMotion, entries.length]);

  // Pop nodes in after path draw
  useEffect(() => {
    if (!pathDrawn) return;
    entries.forEach((_, i) => {
      setTimeout(() => {
        setNodesVisible((prev) => {
          const next = [...prev];
          next[i] = true;
          return next;
        });
      }, reducedMotion ? 0 : i * 120);
    });
  }, [pathDrawn, entries.length, reducedMotion]); // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-advance every 4s until user clicks
  useEffect(() => {
    if (userClicked || reducedMotion) return;
    const id = setInterval(() => {
      setActiveNode((prev) => (prev + 1) % entries.length);
    }, 4000);
    return () => clearInterval(id);
  }, [userClicked, reducedMotion, entries.length]);

  const handleNodeClick = (i: number) => {
    setUserClicked(true);
    setActiveNode(i);
    setModalIndex(i);
    setModalOpen(true);
  };

  const { pathD, nodePoints } = buildWavePath(svgSize.width, svgSize.height, entries.length);

  // Dot position along path at active node fraction
  const getDotPosition = () => {
    if (!pathRef.current || !pathDrawn) return null;
    try {
      const t = entries.length === 1 ? 0 : activeNode / (entries.length - 1);
      const len = pathRef.current.getTotalLength();
      return pathRef.current.getPointAtLength(t * len);
    } catch {
      return null;
    }
  };
  const dotPos = getDotPosition();

  // ─── Render ─────────────────────────────────────────────────────────────────

  return (
    <>
      <section
        id="education"
        ref={sectionRef}
        data-slide=""
        data-active={revealActive}
        className="slide-section relative z-20 w-full py-10 lg:!h-auto lg:!overflow-visible lg:py-12 px-6 sm:px-8 lg:px-12 bg-transparent"
      >
        <div className="max-w-7xl mx-auto w-full">

          {/* Section Header */}
          <SectionHeader
            label="03. EDUCATION"
            title="EDUCATION"
            caption="ACADEMIC TIMELINE · CLASS X TO B.TECH AI & DATA SCIENCE"
          />

          {/* ── DESKTOP / TABLET: Wavy SVG Timeline (≥ 768px) ── */}
          <div className="hidden md:block">
            <div
              className="relative w-full transition-all duration-700"
              style={{
                opacity: sectionVisible ? 1 : 0,
                transform: sectionVisible ? 'translateY(0)' : 'translateY(32px)',
                transitionDelay: '0.15s',
                ...(reducedMotion ? { opacity: 1, transform: 'none' } : {}),
              }}
            >
              {/* SVG track */}
              <svg
                ref={svgRef}
                width="100%"
                height={svgSize.height}
                viewBox={`0 0 ${svgSize.width} ${svgSize.height}`}
                preserveAspectRatio="none"
                aria-hidden="true"
                className="overflow-visible"
              >
                {/* Static faint background path */}
                <path
                  d={pathD}
                  fill="none"
                  stroke="rgba(245,242,237,0.07)"
                  strokeWidth="2"
                />
                {/* Animated draw path */}
                <path
                  ref={pathRef}
                  d={pathD}
                  fill="none"
                  stroke="rgba(139,13,26,0.6)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  style={{
                    strokeDasharray: pathLength > 0 ? pathLength : undefined,
                    strokeDashoffset: (!reducedMotion && !pathDrawn && pathLength > 0) ? pathLength : 0,
                    transition: reducedMotion ? 'none' : undefined,
                  }}
                />

                {/* Glowing dot at active node */}
                {dotPos && pathDrawn && (
                  <g>
                    <circle
                      cx={dotPos.x}
                      cy={dotPos.y}
                      r={6}
                      fill="#8B0D1A"
                      style={{
                        filter: 'drop-shadow(0 0 8px rgba(139,13,26,0.9))',
                        transition: reducedMotion ? 'none' : 'cx 0.5s ease, cy 0.5s ease',
                      }}
                    />
                  </g>
                )}

                {/* Nodes */}
                {nodePoints.map((pt, i) => {
                  const isActive = activeNode === i;
                  const visible = nodesVisible[i];
                  return (
                    <g
                      key={i}
                      style={{
                        opacity: visible ? 1 : 0,
                        transform: visible ? 'scale(1)' : 'scale(0.4)',
                        transformOrigin: `${pt.x}px ${pt.y}px`,
                        transition: reducedMotion ? 'none' : 'opacity 0.3s ease, transform 0.3s ease',
                      }}
                    >
                      {/* Glow ring on active */}
                      {isActive && (
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={44}
                          fill="rgba(139,13,26,0.15)"
                          style={{ filter: 'blur(6px)' }}
                        />
                      )}
                      {/* Node circle */}
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isActive ? 38 : 32}
                        fill={isActive ? '#8B0D1A' : 'rgba(16,16,16,0.95)'}
                        stroke={isActive ? '#8B0D1A' : 'rgba(245,242,237,0.20)'}
                        strokeWidth={isActive ? 0 : 1.5}
                        style={{
                          cursor: 'pointer',
                          transition: reducedMotion ? 'none' : 'r 0.3s ease, fill 0.3s ease',
                          filter: isActive ? 'drop-shadow(0 0 16px rgba(139,13,26,0.7))' : 'none',
                        }}
                        onClick={() => handleNodeClick(i)}
                      />
                      {/* Year label inside node */}
                      <text
                        x={pt.x}
                        y={pt.y + 1}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill={isActive ? '#F5F2ED' : 'rgba(245,242,237,0.7)'}
                        fontSize={entries[i].year.length > 4 ? 8.5 : 11}
                        fontFamily="monospace"
                        fontWeight="700"
                        style={{ pointerEvents: 'none', userSelect: 'none', letterSpacing: '0.04em' }}
                        onClick={() => handleNodeClick(i)}
                      >
                        {entries[i].year.includes('–') ? (
                          (() => {
                            const [startYear, endPart] = entries[i].year.split('–').map((s) => s.trim());
                            return (
                              <>
                                <tspan x={pt.x} dy="-5">{`${startYear} –`}</tspan>
                                <tspan x={pt.x} dy="11">{endPart}</tspan>
                              </>
                            );
                          })()
                        ) : (
                          entries[i].year
                        )}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Labels below nodes */}
              <div
                className="relative mt-4"
                style={{ height: 56 }}
              >
                {nodePoints.map((pt, i) => {
                  const visible = nodesVisible[i];
                  const isActive = activeNode === i;
                  return (
                    <button
                      key={i}
                      onClick={() => handleNodeClick(i)}
                      className="absolute -translate-x-1/2 text-center"
                      style={{
                        left: `${(pt.x / svgSize.width) * 100}%`,
                        top: 0,
                        opacity: visible ? 1 : 0,
                        transition: reducedMotion ? 'none' : 'opacity 0.3s ease',
                        transitionDelay: reducedMotion ? '0s' : `${i * 0.08 + 0.15}s`,
                        width: 140,
                      }}
                    >
                      <span
                        className="block font-mono text-[11px] uppercase tracking-wider leading-tight"
                        style={{ color: isActive ? '#F5F2ED' : 'rgba(245,242,237,0.55)' }}
                      >
                        {entries[i].title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active entry preview card */}
            <div
              className="mt-8 rounded-2xl border border-[#F5F2ED]/10 bg-[#111] p-6 sm:p-7 flex flex-col sm:flex-row items-start gap-6 transition-all duration-500"
              style={{
                opacity: sectionVisible ? 1 : 0,
                transform: sectionVisible ? 'translateY(0)' : 'translateY(20px)',
                transitionDelay: '0.35s',
                ...(reducedMotion ? { opacity: 1, transform: 'none' } : {}),
              }}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-3">
                  <span className="inline-block font-mono text-[11px] uppercase tracking-widest text-[#F5F2ED] bg-[#8B0D1A] px-3 py-1 rounded-full">
                    {entries[activeNode].year}
                  </span>
                  {entries[activeNode].tag && (
                    <span className="inline-block font-mono text-[11px] uppercase tracking-widest border border-[#8B0D1A] text-[#E03A4E] px-3 py-1 rounded-full">
                      {entries[activeNode].tag}
                    </span>
                  )}
                </div>
                <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#F5F2ED] leading-tight mb-2">
                  {entries[activeNode].title}
                </h3>
                {entries[activeNode].institution && (
                  <p className="font-mono text-xs text-[#F5F2ED]/60 mb-3">
                    {entries[activeNode].institution}
                    {entries[activeNode].board ? ` · ${entries[activeNode].board}` : ''}
                  </p>
                )}
                {!entries[activeNode].institution && entries[activeNode].board && (
                  <p className="font-mono text-xs text-[#F5F2ED]/60 mb-3">
                    {entries[activeNode].board}
                  </p>
                )}
                <p className="text-sm text-[#F5F2ED]/80 leading-relaxed">
                  {entries[activeNode].summary}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:items-end">
                {entries[activeNode].score && (
                  <div className="text-right">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#E03A4E] block mb-1">
                      {entries[activeNode].scoreLabel ?? 'Score'}
                    </span>
                    <span className="font-display font-black text-3xl text-[#F5F2ED]">
                      {entries[activeNode].score}
                    </span>
                  </div>
                )}
                <button
                  onClick={() => {
                    setModalIndex(activeNode);
                    setModalOpen(true);
                  }}
                  className="font-mono text-xs uppercase tracking-widest text-[#F5F2ED]/70 border border-[#F5F2ED]/20 hover:border-[#8B0D1A] hover:text-[#F5F2ED] px-4 py-2 rounded-full transition-colors"
                >
                  View Details →
                </button>
              </div>
            </div>
          </div>

          {/* ── MOBILE: Vertical timeline (< 768px) ── */}
          <div className="md:hidden flex flex-col">
            <div className="relative pl-10">
              {/* Vertical line */}
              <div
                className="absolute left-4 top-3 bottom-3 w-px"
                style={{ background: 'rgba(139,13,26,0.35)' }}
              />

              {entries.map((entry, i) => {
                const isActive = activeNode === i;
                return (
                  <div
                    key={i}
                    className="relative mb-8 last:mb-0 transition-all duration-700"
                    style={{
                      opacity: sectionVisible ? 1 : 0,
                      transform: sectionVisible ? 'translateX(0)' : 'translateX(-16px)',
                      transitionDelay: reducedMotion ? '0s' : `${i * 0.1}s`,
                      ...(reducedMotion ? { opacity: 1, transform: 'none' } : {}),
                    }}
                  >
                    {/* Node circle on the line */}
                    <button
                      onClick={() => handleNodeClick(i)}
                      aria-label={`Open ${entry.title}`}
                      className="absolute -left-10 top-0 w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#8B0D1A]"
                      style={{
                        background: isActive ? '#8B0D1A' : '#101010',
                        borderColor: isActive ? '#8B0D1A' : 'rgba(245,242,237,0.2)',
                        boxShadow: isActive ? '0 0 16px rgba(139,13,26,0.6)' : 'none',
                      }}
                    >
                      <span
                        className="font-mono text-[9px] font-bold uppercase leading-none"
                        style={{ color: isActive ? '#F5F2ED' : 'rgba(245,242,237,0.6)' }}
                      >
                        {entry.year.slice(0, 4)}
                      </span>
                    </button>

                    {/* Card */}
                    <div
                      className="rounded-xl border bg-[#111] p-5 cursor-pointer transition-all duration-300 hover:-translate-y-0.5"
                      style={{
                        borderColor: isActive ? '#8B0D1A' : 'rgba(245,242,237,0.10)',
                      }}
                      onClick={() => handleNodeClick(i)}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-mono text-[11px] uppercase tracking-widest text-[#F5F2ED] bg-[#8B0D1A] px-2.5 py-0.5 rounded-full">
                          {entry.year}
                        </span>
                        {entry.tag && (
                          <span className="font-mono text-[10px] uppercase tracking-wider border border-[#8B0D1A] text-[#E03A4E] px-2.5 py-0.5 rounded-full">
                            {entry.tag}
                          </span>
                        )}
                      </div>
                      <h3 className="font-display font-black text-xl uppercase tracking-tight text-[#F5F2ED] leading-tight mb-1">
                        {entry.title}
                      </h3>
                      {entry.institution && (
                        <p className="font-mono text-[11px] text-[#F5F2ED]/60 mb-2">
                          {entry.institution}
                          {entry.board ? ` · ${entry.board}` : ''}
                        </p>
                      )}
                      {!entry.institution && entry.board && (
                        <p className="font-mono text-[11px] text-[#F5F2ED]/60 mb-2">
                          {entry.board}
                        </p>
                      )}
                      <p className="text-xs text-[#F5F2ED]/70 leading-relaxed line-clamp-2">
                        {entry.summary}
                      </p>
                      {entry.score && (
                        <div className="mt-3 flex items-center justify-between">
                          <span className="font-mono text-[10px] uppercase tracking-widest text-[#E03A4E]">
                            {entry.scoreLabel ?? 'Score'}
                          </span>
                          <span className="font-display font-black text-xl text-[#F5F2ED]">
                            {entry.score}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* Modal portal */}
      {modalOpen && (
        <JourneyModal
          entries={entries}
          activeIndex={modalIndex}
          onChangeIndex={(i) => {
            setModalIndex(i);
            setActiveNode(i);
          }}
          onClose={() => setModalOpen(false)}
        />
      )}
    </>
  );
};
