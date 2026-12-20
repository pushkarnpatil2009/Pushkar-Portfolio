import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import {
  ChevronLeft,
  ChevronRight,
  X,
  ExternalLink,
  Eye,
  BookOpen,
  Award,
} from 'lucide-react';
import { portfolioConfig, Certificate } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { useSlideReveal } from '../hooks/useSlideReveal';

// ─── Lightbox Portal ────────────────────────────────────────────────────────────
interface LightboxProps {
  cert: Certificate;
  onClose: () => void;
}

const CertificateLightbox: React.FC<LightboxProps> = ({ cert, onClose }) => {
  const [imgError, setImgError] = useState(false);
  const imageSrc = cert.image?.trim() || '';
  const hasImage = Boolean(imageSrc);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setImgError(false);
  }, [imageSrc]);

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
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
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

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${cert.title} certificate preview`}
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
        className="relative w-full max-w-4xl rounded-2xl bg-[#101010] border border-[#F5F2ED]/10 p-5 sm:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-[#F5F2ED]/10">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#E03A4E] font-semibold block mb-1">
              {cert.category}
            </span>
            <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#F5F2ED] leading-tight">
              {cert.title}
            </h3>
            <p className="font-mono text-xs text-[#F5F2ED]/65 mt-1">
              {cert.issuer} · {cert.date}
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="shrink-0 w-9 h-9 rounded-full border border-[#F5F2ED]/15 bg-[#181818] text-[#F5F2ED]/80 hover:text-[#F5F2ED] hover:border-[#8B0D1A] flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Certificate Image */}
        <div className="w-full rounded-xl bg-[#0B0B0B] border border-[#F5F2ED]/10 overflow-hidden flex items-center justify-center min-h-[260px] sm:min-h-[400px] p-3">
          {hasImage && !imgError ? (
            <img
              src={imageSrc}
              alt={`${cert.title} certificate`}
              onError={() => setImgError(true)}
              className="max-h-[70vh] w-auto max-w-full object-contain rounded"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-center py-14 px-6">
              <Award className="w-10 h-10 text-[#8B0D1A] mb-3" />
              <p className="font-display font-bold text-xl uppercase text-[#F5F2ED]">
                {cert.title}
              </p>
              <p className="font-mono text-xs text-[#F5F2ED]/60 mt-1">
                Certificate image coming soon
              </p>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

// ─── Paper Page Surfaces ────────────────────────────────────────────────────────
interface ImagePageProps {
  cert: Certificate;
  pageNumber: number;
  onOpenLightbox: (cert: Certificate) => void;
}

const CertificateImagePage: React.FC<ImagePageProps> = ({
  cert,
  pageNumber,
  onOpenLightbox,
}) => {
  const [imgError, setImgError] = useState(false);
  const imageSrc = cert.image?.trim() || '';
  const hasImage = Boolean(imageSrc);

  useEffect(() => {
    setImgError(false);
  }, [imageSrc]);

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between p-4 select-none overflow-hidden"
      style={{
        backgroundColor: '#F3EBDD',
        backgroundImage:
          'radial-gradient(rgba(11,11,11,0.03) 1px, transparent 0)',
        backgroundSize: '14px 14px',
        boxShadow:
          'inset -14px 0 28px rgba(0,0,0,0.12), inset 8px 0 18px rgba(0,0,0,0.06)',
      }}
    >
      <div className="flex-1 flex items-center justify-center min-h-0">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenLightbox(cert);
          }}
          aria-label={`View ${cert.title} certificate in full screen`}
          className="group relative w-full max-h-full rounded-lg border border-[#C9A96A] bg-[#F3EBDD] p-1.5 flex items-center justify-center overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.16)] transition-all duration-300 hover:border-[#8B0D1A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B0D1A]"
        >
          {hasImage && !imgError ? (
            <img
              src={imageSrc}
              alt={`${cert.title} certificate`}
              onError={() => setImgError(true)}
              className="w-full h-auto max-h-full object-contain rounded block"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-center px-4 py-8">
              <Award className="w-8 h-8 text-[#8B0D1A] mb-2" />
              <span className="font-display font-bold text-lg uppercase text-[#1A1A1A]">
                {cert.title}
              </span>
              <span className="font-mono text-[11px] text-[#1A1A1A]/60 mt-1">
                Certificate image coming soon
              </span>
            </div>
          )}
        </button>
      </div>

      <div className="pt-3 flex items-center justify-between text-[#1A1A1A]/55 font-mono text-[11px] uppercase tracking-widest">
        <span>{String(pageNumber).padStart(2, '0')}</span>
        <span>Click image to zoom</span>
      </div>
    </div>
  );
};

interface DescriptionPageProps {
  cert: Certificate;
  onOpenLightbox: (cert: Certificate) => void;
}

const CertificateDescriptionPage: React.FC<DescriptionPageProps> = ({
  cert,
  onOpenLightbox,
}) => {
  return (
    <div
      className="relative w-full h-full flex flex-col justify-between p-5 sm:p-8 select-none overflow-hidden"
      style={{
        backgroundColor: '#F3EBDD',
        backgroundImage:
          'radial-gradient(rgba(11,11,11,0.03) 1px, transparent 0)',
        backgroundSize: '14px 14px',
        boxShadow:
          'inset 14px 0 28px rgba(0,0,0,0.12), inset -8px 0 18px rgba(0,0,0,0.06)',
      }}
    >
      <div className="flex flex-col">
        <span className="font-mono text-[11px] uppercase tracking-widest text-[#8B0D1A] font-semibold mb-2">
          {cert.category}
        </span>

        <h3 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight text-[#8B0D1A] leading-[1.05]">
          {cert.title}
        </h3>

        <p className="font-mono text-xs text-[#1A1A1A]/70 mt-2">
          {cert.issuer} · {cert.date}
        </p>

        <div className="w-16 h-[2px] bg-[#8B0D1A]/70 my-4" />

        <p className="font-sans text-xs sm:text-sm text-[#1A1A1A]/90 leading-relaxed line-clamp-5">
          {cert.description}
        </p>

        {cert.covers.length > 0 && (
          <div className="mt-5">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#1A1A1A]/60 block mb-2">
              WHAT IT COVERS
            </span>
            <div className="flex flex-wrap gap-1.5">
              {cert.covers.map((item) => (
                <span
                  key={item}
                  className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-[#1A1A1A]/20 text-[#1A1A1A]/85"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div
        className="pt-4 flex flex-wrap items-center gap-2.5"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onOpenLightbox(cert)}
          aria-label={`View ${cert.title} certificate`}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#8B0D1A] text-[#F5F2ED] font-mono text-[11px] uppercase tracking-wider font-semibold hover:bg-[#A8111F] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B0D1A]"
        >
          <Eye className="w-3.5 h-3.5" />
          VIEW CERTIFICATE
        </button>

        {cert.verifyUrl && (
          <a
            href={cert.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#1A1A1A]/25 text-[#1A1A1A] font-mono text-[11px] uppercase tracking-wider font-semibold hover:border-[#8B0D1A] hover:text-[#8B0D1A] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B0D1A]"
          >
            VERIFY
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </div>
  );
};

// ─── Main Component ─────────────────────────────────────────────────────────────
export const CertificatesBook: React.FC = () => {
  const certs = portfolioConfig.certificates;
  const n = certs.length;

  // turnedLeaves:
  // 0 = closed (front cover visible)
  // 1..n = spread k (certificate k-1 image on left, description on right)
  // n + 1 = end page
  const [turnedLeaves, setTurnedLeaves] = useState(0);
  const [hasTurnedOnce, setHasTurnedOnce] = useState(false);
  const [lightboxCert, setLightboxCert] = useState<Certificate | null>(null);
  const [, setSectionVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Mobile single-page state: 0 = closed, 1..(2*n) = pages, 2*n+1 = end
  const [mobilePage, setMobilePage] = useState(0);
  const touchStartX = useRef<number | null>(null);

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
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSectionVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const openBook = useCallback(() => {
    setTurnedLeaves(1);
    setMobilePage(1);
  }, []);

  const closeBook = useCallback(() => {
    setTurnedLeaves(0);
    setMobilePage(0);
  }, []);

  const nextSpread = useCallback(() => {
    setHasTurnedOnce(true);
    setTurnedLeaves((prev) => Math.min(prev + 1, n + 1));
  }, [n]);

  const prevSpread = useCallback(() => {
    setHasTurnedOnce(true);
    setTurnedLeaves((prev) => Math.max(prev - 1, 0));
  }, []);

  const nextMobilePage = useCallback(() => {
    setHasTurnedOnce(true);
    setMobilePage((prev) => Math.min(prev + 1, n * 2 + 1));
  }, [n]);

  const prevMobilePage = useCallback(() => {
    setHasTurnedOnce(true);
    setMobilePage((prev) => Math.max(prev - 1, 0));
  }, []);

  // Keyboard navigation when book is open and lightbox is closed
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxCert) return;
      const activeTag = document.activeElement?.tagName;
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;

      if (e.key === 'ArrowRight') {
        if (turnedLeaves > 0 && turnedLeaves < n + 1) {
          nextSpread();
        }
      } else if (e.key === 'ArrowLeft') {
        if (turnedLeaves > 0) {
          prevSpread();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxCert, turnedLeaves, n, nextSpread, prevSpread]);

  // Live announcement text
  const activeCertIndex =
    turnedLeaves >= 1 && turnedLeaves <= n ? turnedLeaves - 1 : -1;
  const liveAnnouncement =
    turnedLeaves === 0
      ? 'Certificates book closed'
      : turnedLeaves === n + 1
      ? 'End of certificates book'
      : `Viewing certificate ${turnedLeaves} of ${n}: ${certs[activeCertIndex]?.title}`;

  const mobileCertIndex =
    mobilePage >= 1 && mobilePage <= n * 2 ? Math.floor((mobilePage - 1) / 2) : -1;
  const mobileIsImage = mobilePage >= 1 && mobilePage % 2 === 1;

  const flipTransition = reducedMotion
    ? 'none'
    : 'transform 900ms cubic-bezier(.645,.045,.355,1)';

  return (
    <section
      id="certificates"
      ref={sectionRef}
      data-slide=""
      data-active={revealActive}
      className="slide-section relative z-20 w-full py-6 px-6 sm:px-8 lg:px-12 bg-transparent"
    >
      <style>{`
        @keyframes certBookFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes certGoldPulse {
          0%, 100% { box-shadow: 0 40px 80px rgba(0,0,0,0.7), 0 30px 120px rgba(139,13,26,0.45), 0 0 0 1px rgba(201,169,106,0.25); }
          50% { box-shadow: 0 40px 80px rgba(0,0,0,0.7), 0 30px 120px rgba(139,13,26,0.45), 0 0 24px 1px rgba(201,169,106,0.45); }
        }
      `}</style>
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <SectionHeader
          label="05. CERTIFICATES"
          title="CERTIFICATES"
          caption="CERTIFICATIONS, COURSES, ACHIEVEMENTS & COMMUNITY SERVICE"
        />

        {/* Screen-reader live region */}
        <div className="sr-only" aria-live="polite">
          {liveAnnouncement}
        </div>

        {/* ── DESKTOP / TABLET 3D HARDCOVER BOOK (≥ 768px) ── */}
        <div className="hidden md:flex flex-col items-center relative">
          {/* Background Spotlight & Lighter Halo */}
          <div data-reveal="" style={{ '--i': 4 } as React.CSSProperties} className="pointer-events-none absolute inset-0">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1100px] max-w-[100vw] h-[640px]"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 55%, rgba(168,17,31,0.28) 0%, rgba(139,13,26,0.12) 35%, transparent 70%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full blur-3xl"
              style={{ background: 'rgba(245,242,237,0.04)' }}
            />
          </div>

          <div data-reveal="" style={{ '--i': 6 } as React.CSSProperties} className="w-full flex justify-center">
          <div
            className="relative w-full max-w-[1100px] h-[480px] lg:h-[520px] flex items-center justify-center"
            style={{
              perspective: '2000px',
              animation:
                turnedLeaves === 0 && !reducedMotion
                  ? 'certBookFloat 6s ease-in-out infinite'
                  : 'none',
            }}
          >
            {/* Table Reflection Line & Shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-5 left-1/2 -translate-x-1/2 w-[82%] h-px bg-[#F5F2ED]/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 w-[74%] h-12 rounded-full blur-2xl"
              style={{ background: 'rgba(0,0,0,0.7)' }}
            />

            {/* Book Container: slides from -25% (cover centred) to 0% (spread centred) */}
            <div
              className="relative w-full h-full"
              style={{
                transformStyle: 'preserve-3d',
                transform:
                  turnedLeaves === 0 ? 'translateX(-25%)' : 'translateX(0%)',
                transition: reducedMotion
                  ? 'none'
                  : 'transform 900ms cubic-bezier(.645,.045,.355,1)',
              }}
            >
              {/* Stacked Paper Edges when open */}
              {turnedLeaves > 0 && (
                <>
                  <div
                    aria-hidden="true"
                    className="absolute top-2 bottom-2 -left-[6px] w-[6px] rounded-l-sm"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(to right, #E8E2D6 0px, #E8E2D6 2px, #CFC7B6 2px, #CFC7B6 4px)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute top-2 bottom-2 -right-[6px] w-[6px] rounded-r-sm"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(to right, #E8E2D6 0px, #E8E2D6 2px, #CFC7B6 2px, #CFC7B6 4px)',
                    }}
                  />
                </>
              )}

              {/* Back Cover (static base on the right half) */}
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 w-1/2 h-full rounded-r-xl border border-[#C9A96A]/25"
                style={{
                  zIndex: 0,
                  background:
                    'linear-gradient(145deg, #A8111F 0%, #8B0D1A 45%, #5E0912 100%)',
                  boxShadow:
                    '0 40px 80px rgba(0,0,0,0.7), 0 30px 120px rgba(139,13,26,0.45)',
                }}
              />

              {/* Leaf 0: Front Cover (front) + Certificate 1 Image (back) */}
              {(() => {
                const isTurned = turnedLeaves > 0;
                const zIndex = isTurned ? 1 : n + 2;
                return (
                  <div
                    className="absolute top-0 right-0 w-1/2 h-full"
                    style={{
                      transformOrigin: 'left center',
                      transformStyle: 'preserve-3d',
                      transform: isTurned ? 'rotateY(-180deg)' : 'rotateY(0deg)',
                      transition: flipTransition,
                      zIndex,
                    }}
                  >
                    {/* Front: Crimson Leather Hardcover */}
                    <button
                      type="button"
                      onClick={openBook}
                      aria-label="Open book"
                      className="absolute inset-0 w-full h-full rounded-r-xl flex flex-col items-center justify-center p-10 text-center cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E] overflow-hidden"
                      style={{
                        backfaceVisibility: 'hidden',
                        background:
                          'linear-gradient(145deg, #A8111F 0%, #8B0D1A 45%, #5E0912 100%)',
                        boxShadow:
                          'inset 0 1px 0 rgba(255,255,255,0.18), 0 40px 80px rgba(0,0,0,0.7), 0 30px 120px rgba(139,13,26,0.45)',
                        animation:
                          !isTurned && !reducedMotion
                            ? 'certGoldPulse 3.5s ease-in-out infinite'
                            : 'none',
                      }}
                    >
                      {/* Subtle Leather Grain Noise Overlay */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-[0.12]"
                        style={{
                          backgroundImage:
                            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
                        }}
                      />

                      {/* Spine Strip with 3 Raised Gold Bands */}
                      <div
                        aria-hidden="true"
                        className="absolute left-0 top-0 bottom-0 w-5 rounded-l-sm flex flex-col justify-between py-12"
                        style={{
                          background:
                            'linear-gradient(90deg, #7A0F1B 0%, #A8111F 45%, #8B0D1A 100%)',
                          borderLeft: '1px solid rgba(216,188,126,0.6)',
                          boxShadow:
                            'inset 2px 0 0 rgba(255,255,255,0.22), inset -6px 0 10px rgba(0,0,0,0.35), -4px 0 18px rgba(216,188,126,0.18)',
                        }}
                      >
                        <span className="w-full h-[2px] bg-[#D8BC7E]/90" />
                        <span className="w-full h-[2px] bg-[#D8BC7E]/90" />
                        <span className="w-full h-[2px] bg-[#D8BC7E]/90" />
                      </div>

                      {/* Double-line Gold Frame Inset 18px with Corner Ornaments */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-[18px] left-[28px] border border-[#C9A96A]/55 rounded-sm"
                      >
                        <div className="absolute inset-[4px] border border-[#C9A96A]/30" />
                        <span className="absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2 border-[#C9A96A]" />
                        <span className="absolute -top-1 -right-1 w-2 h-2 border-t-2 border-r-2 border-[#C9A96A]" />
                        <span className="absolute -bottom-1 -left-1 w-2 h-2 border-b-2 border-l-2 border-[#C9A96A]" />
                        <span className="absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 border-[#C9A96A]" />
                      </div>

                      <span className="relative z-10 font-mono text-xs uppercase tracking-[0.25em] text-[#F5F2ED]/80 mb-4">
                        {portfolioConfig.personal.name}
                      </span>
                      <div className="relative z-10 w-14 h-[1px] bg-[#C9A96A]/70 mb-5" />
                      <h3
                        className="relative z-10 font-display font-black text-4xl lg:text-5xl uppercase tracking-tight text-[#D8BC7E]"
                        style={{ textShadow: '0 1px 0 rgba(0,0,0,0.5)' }}
                      >
                        CERTIFICATES
                      </h3>
                      <div className="relative z-10 w-14 h-[1px] bg-[#C9A96A]/70 mt-5 mb-7" />
                      <span className="relative z-10 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#F5F2ED]/70 group-hover:text-[#F5F2ED] group-hover:translate-x-0.5 transition-all">
                        <BookOpen className="w-3.5 h-3.5" />
                        CLICK TO OPEN
                      </span>
                    </button>

                    {/* Back: Certificate 1 Image */}
                    <div
                      onClick={prevSpread}
                      role="button"
                      tabIndex={isTurned ? 0 : -1}
                      aria-label="Previous page"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          prevSpread();
                        }
                      }}
                      className="absolute inset-0 w-full h-full rounded-l-xl overflow-hidden cursor-pointer border border-[#1A1A1A]/15"
                      style={{
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)',
                      }}
                    >
                      {certs[0] && (
                        <CertificateImagePage
                          cert={certs[0]}
                          pageNumber={1}
                          onOpenLightbox={setLightboxCert}
                        />
                      )}
                    </div>
                  </div>
                );
              })()}

              {/* Leaves 1..n */}
              {certs.map((cert, idx) => {
                const leafIndex = idx + 1; // 1..n
                const isTurned = turnedLeaves > leafIndex;
                const zIndex = isTurned ? leafIndex + 1 : n + 2 - leafIndex;
                const nextCert = certs[idx + 1];

                return (
                  <div
                    key={cert.id}
                    className="absolute top-0 right-0 w-1/2 h-full"
                    style={{
                      transformOrigin: 'left center',
                      transformStyle: 'preserve-3d',
                      transform: isTurned ? 'rotateY(-180deg)' : 'rotateY(0deg)',
                      transition: flipTransition,
                      zIndex,
                    }}
                  >
                    {/* Front: Description of certificate idx */}
                    <div
                      onClick={nextSpread}
                      role="button"
                      tabIndex={!isTurned && turnedLeaves === leafIndex ? 0 : -1}
                      aria-label="Next page"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          nextSpread();
                        }
                      }}
                      className="absolute inset-0 w-full h-full rounded-r-xl overflow-hidden cursor-pointer border border-[#1A1A1A]/15"
                      style={{ backfaceVisibility: 'hidden' }}
                    >
                      <CertificateDescriptionPage
                        cert={cert}
                        onOpenLightbox={setLightboxCert}
                      />
                    </div>

                    {/* Back: Image of certificate idx+1, OR End Page if last */}
                    <div
                      onClick={prevSpread}
                      role="button"
                      tabIndex={isTurned ? 0 : -1}
                      aria-label="Previous page"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          prevSpread();
                        }
                      }}
                      className="absolute inset-0 w-full h-full rounded-l-xl overflow-hidden cursor-pointer border border-[#F5F2ED]/10"
                      style={{
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)',
                      }}
                    >
                      {nextCert ? (
                        <CertificateImagePage
                          cert={nextCert}
                          pageNumber={idx + 2}
                          onOpenLightbox={setLightboxCert}
                        />
                      ) : (
                        <div className="w-full h-full bg-[#101010] flex flex-col items-center justify-center p-10 text-center select-none">
                          <div className="w-12 h-[2px] bg-[#8B0D1A] mb-5" />
                          <p className="font-display font-black text-3xl uppercase tracking-tight text-[#F5F2ED]">
                            THANK YOU FOR READING
                          </p>
                          <div className="w-12 h-[2px] bg-[#8B0D1A] mt-5" />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Controls Bar below the book */}
          </div>
          <div data-reveal="" style={{ '--i': 8 } as React.CSSProperties} className="mt-7 flex flex-wrap items-center justify-center gap-4 relative z-10">
            <button
              type="button"
              onClick={prevSpread}
              disabled={turnedLeaves === 0}
              aria-label="Previous page"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#C9A96A]/50 bg-[#141414]/85 text-[#F5F2ED] font-mono text-xs uppercase tracking-wider hover:border-[#8B0D1A] hover:shadow-[0_0_14px_rgba(139,13,26,0.45)] disabled:opacity-35 disabled:cursor-not-allowed transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
            >
              <ChevronLeft className="w-4 h-4" />
              Prev
            </button>

            <span className="font-mono text-xs uppercase tracking-widest text-[#F5F2ED]/80 min-w-[72px] text-center">
              {turnedLeaves === 0
                ? `00 / ${String(n).padStart(2, '0')}`
                : turnedLeaves > n
                ? 'END'
                : `${String(turnedLeaves).padStart(2, '0')} / ${String(n).padStart(2, '0')}`}
            </span>

            <button
              type="button"
              onClick={turnedLeaves === 0 ? openBook : nextSpread}
              disabled={turnedLeaves > n}
              aria-label={turnedLeaves === 0 ? 'Open book' : 'Next page'}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#C9A96A]/50 bg-[#141414]/85 text-[#F5F2ED] font-mono text-xs uppercase tracking-wider hover:border-[#8B0D1A] hover:shadow-[0_0_14px_rgba(139,13,26,0.45)] disabled:opacity-35 disabled:cursor-not-allowed transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
            >
              {turnedLeaves === 0 ? 'Open' : 'Next'}
              <ChevronRight className="w-4 h-4" />
            </button>

            {turnedLeaves > 0 && (
              <button
                type="button"
                onClick={closeBook}
                aria-label="Close book"
                className="px-3.5 py-2 rounded-lg border border-[#C9A96A]/50 bg-[#141414]/85 text-[#F5F2ED] font-mono text-xs uppercase tracking-wider hover:border-[#8B0D1A] hover:shadow-[0_0_14px_rgba(139,13,26,0.45)] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
              >
                Close book
              </button>
            )}
          </div>

          {/* Hint that fades after first turn */}
          <div data-reveal="" style={{ '--i': 9 } as React.CSSProperties}>
          <p
            className={`mt-3 font-mono text-[11px] uppercase tracking-widest text-[#F5F2ED]/45 transition-opacity duration-500 ${
              hasTurnedOnce ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
          >
            CLICK THE PAGE TO TURN
          </p>
          </div>
        </div>

        {/* ── MOBILE: SINGLE PAGE AT A TIME (< 768px) ── */}
        <div
          className="md:hidden flex flex-col items-center"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            touchStartX.current = null;
            if (dx < -40) nextMobilePage();
            if (dx > 40) prevMobilePage();
          }}
        >
          <div className="relative w-full max-w-[420px] min-h-[440px] rounded-xl overflow-hidden border border-[#F5F2ED]/10 shadow-[0_18px_45px_rgba(139,13,26,0.22)]">
            {mobilePage === 0 ? (
              <button
                type="button"
                onClick={openBook}
                aria-label="Open book"
                className="w-full min-h-[440px] bg-[#101010] flex flex-col items-center justify-center p-8 text-center relative"
              >
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-0 bottom-0 w-3 bg-[#8B0D1A]"
                />
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#F5F2ED]/65 mb-4">
                  {portfolioConfig.personal.name}
                </span>
                <div className="w-12 h-[2px] bg-[#8B0D1A] mb-5" />
                <h3 className="font-display font-black text-4xl uppercase tracking-tight text-[#F5F2ED]">
                  CERTIFICATES
                </h3>
                <div className="w-12 h-[2px] bg-[#8B0D1A] mt-5 mb-7" />
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#E03A4E]">
                  <BookOpen className="w-3.5 h-3.5" />
                  CLICK TO OPEN
                </span>
              </button>
            ) : mobilePage > n * 2 ? (
              <div
                onClick={prevMobilePage}
                className="w-full min-h-[440px] bg-[#101010] flex flex-col items-center justify-center p-8 text-center cursor-pointer"
              >
                <div className="w-12 h-[2px] bg-[#8B0D1A] mb-5" />
                <p className="font-display font-black text-2xl uppercase tracking-tight text-[#F5F2ED]">
                  THANK YOU FOR READING
                </p>
                <div className="w-12 h-[2px] bg-[#8B0D1A] mt-5" />
              </div>
            ) : mobileIsImage ? (
              <div className="w-full min-h-[440px]">
                <CertificateImagePage
                  cert={certs[mobileCertIndex]}
                  pageNumber={mobileCertIndex + 1}
                  onOpenLightbox={setLightboxCert}
                />
              </div>
            ) : (
              <div className="w-full min-h-[440px]">
                <CertificateDescriptionPage
                  cert={certs[mobileCertIndex]}
                  onOpenLightbox={setLightboxCert}
                />
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={prevMobilePage}
              disabled={mobilePage === 0}
              aria-label="Previous page"
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg border border-[#F5F2ED]/15 bg-[#111] text-[#F5F2ED] font-mono text-xs uppercase tracking-wider disabled:opacity-35"
            >
              <ChevronLeft className="w-4 h-4" />
              Prev
            </button>

            <span className="font-mono text-xs uppercase tracking-widest text-[#F5F2ED]/80 min-w-[68px] text-center">
              {mobilePage === 0
                ? `00 / ${String(n).padStart(2, '0')}`
                : mobilePage > n * 2
                ? 'END'
                : `${String(mobileCertIndex + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`}
            </span>

            <button
              type="button"
              onClick={mobilePage === 0 ? openBook : nextMobilePage}
              disabled={mobilePage > n * 2}
              aria-label={mobilePage === 0 ? 'Open book' : 'Next page'}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg border border-[#F5F2ED]/15 bg-[#111] text-[#F5F2ED] font-mono text-xs uppercase tracking-wider disabled:opacity-35"
            >
              {mobilePage === 0 ? 'Open' : 'Next'}
              <ChevronRight className="w-4 h-4" />
            </button>

            {mobilePage > 0 && (
              <button
                type="button"
                onClick={closeBook}
                aria-label="Close book"
                className="px-3 py-2 rounded-lg border border-[#8B0D1A]/60 text-[#E03A4E] font-mono text-xs uppercase tracking-wider"
              >
                Close book
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Lightbox Portal */}
      {lightboxCert && (
        <CertificateLightbox
          cert={lightboxCert}
          onClose={() => setLightboxCert(null)}
        />
      )}
    </section>
  );
};
