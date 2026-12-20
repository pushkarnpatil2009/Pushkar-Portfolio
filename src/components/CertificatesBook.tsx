import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  ChevronLeft,
  ChevronRight,
  X,
  ExternalLink,
  Eye,
  BookOpen,
  Award,
  Search,
  LayoutGrid,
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
        backgroundColor: 'rgba(0, 0, 0, 0.78)',
        backdropFilter: 'blur(6px)',
      }}
      onClick={onClose}
    >
      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl rounded-2xl bg-[#101010] border border-[#F5F2ED]/10 p-5 sm:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
      >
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
            className="shrink-0 w-9 h-9 rounded-full border border-[#F5F2ED]/15 bg-[#181818] text-[#F5F2ED]/80 hover:text-[#F5F2ED] hover:border-[#8B0D1A] flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="w-full rounded-xl bg-[#0B0B0B] border border-[#F5F2ED]/10 overflow-hidden flex items-center justify-center min-h-[260px] sm:min-h-[380px] p-3 mb-5">
          {hasImage && !imgError ? (
            <img
              src={imageSrc}
              alt={`${cert.title} certificate`}
              onError={() => setImgError(true)}
              className="max-h-[65vh] w-auto max-w-full object-contain rounded"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-center py-12 px-6">
              <Award className="w-10 h-10 text-[#E03A4E] mb-3" />
              <p className="font-display font-bold text-2xl uppercase text-[#F5F2ED]">
                {cert.title}
              </p>
              <p className="font-mono text-xs text-[#F5F2ED]/70 mt-2">
                {cert.issuer} · {cert.date}
              </p>
              <p className="font-mono text-xs text-[#F5F2ED]/50 mt-1">
                {cert.description}
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#F5F2ED]/75">
          <span>{cert.description}</span>
          {cert.verifyUrl && (
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#8B0D1A] hover:bg-[#A8111F] text-[#F5F2ED] uppercase tracking-wider font-semibold"
            >
              <span>Verify Credential</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

// ─── Uniform Grid Card ──────────────────────────────────────────────────────────
const CertificateGridCard: React.FC<{
  cert: Certificate;
  onOpenLightbox: (cert: Certificate) => void;
}> = ({ cert, onOpenLightbox }) => {
  const [imgError, setImgError] = useState(false);
  const imageSrc = cert.image?.trim() || '';
  const hasImage = Boolean(imageSrc) && !imgError;

  return (
    <article className="group rounded-2xl border border-[#F5F2ED]/10 bg-[#111] hover:border-[#8B0D1A] transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-[0_10px_28px_rgba(0,0,0,0.45)]">
      <div>
        {/* Consistent 16:10 Image Preview Box */}
        <button
          type="button"
          onClick={() => onOpenLightbox(cert)}
          aria-label={`Preview ${cert.title}`}
          className="relative w-full aspect-[16/10] bg-[#0B0B0B] border-b border-[#F5F2ED]/10 overflow-hidden flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
        >
          {hasImage ? (
            <img
              src={imageSrc}
              alt={`${cert.title} issued by ${cert.issuer}`}
              loading="lazy"
              width={640}
              height={400}
              onError={() => setImgError(true)}
              className="w-full h-full object-contain p-1.5 group-hover:scale-[1.02] transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex flex-col justify-between p-5 text-left bg-gradient-to-br from-[#19090B] via-[#121212] to-[#0B0B0B]">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#E03A4E]">
                  {cert.issuer}
                </span>
                <Award className="w-4 h-4 text-[#E03A4E]/80" />
              </div>
              <div>
                <p className="font-display font-bold text-xl uppercase tracking-tight text-[#F5F2ED] line-clamp-2 leading-tight">
                  {cert.title}
                </p>
                <p className="font-mono text-[10px] text-[#F5F2ED]/55 mt-1">
                  {cert.date}
                </p>
              </div>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/55 via-transparent to-transparent pointer-events-none" />
          <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0B0B0B]/80 border border-[#F5F2ED]/15 font-mono text-[10px] uppercase tracking-wider text-[#F5F2ED]/90 opacity-0 group-hover:opacity-100 transition-opacity">
            <Eye className="w-3 h-3 text-[#E03A4E]" />
            Zoom
          </span>
        </button>

        {/* Details */}
        <div className="p-5 pb-3">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#E03A4E] truncate">
              {cert.category}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#F5F2ED]/55 shrink-0">
              {cert.date}
            </span>
          </div>

          <h3 className="font-display font-black text-xl sm:text-2xl uppercase tracking-tight text-[#F5F2ED] leading-tight line-clamp-2 mb-1.5">
            {cert.title}
          </h3>

          <p className="font-mono text-xs text-[#F5F2ED]/70 mb-2.5">
            {cert.issuer}
          </p>

          <p className="text-xs text-[#F5F2ED]/70 leading-relaxed line-clamp-2">
            {cert.description}
          </p>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="px-5 pb-5 pt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#F5F2ED]/10 mt-2">
        <button
          type="button"
          onClick={() => onOpenLightbox(cert)}
          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#F5F2ED]/80 hover:text-[#E03A4E] transition-colors cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Preview</span>
        </button>

        {cert.verifyUrl ? (
          <a
            href={cert.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#8B0D1A]/20 border border-[#8B0D1A]/50 hover:bg-[#8B0D1A] text-[#F5F2ED] font-mono text-[10px] uppercase tracking-wider font-semibold transition-colors whitespace-nowrap"
          >
            <span>Verify</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        ) : (
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#F5F2ED]/40">
            Issued Credential
          </span>
        )}
      </div>
    </article>
  );
};

// ─── Paper Page Surfaces (for 3D Book View) ─────────────────────────────────────
interface ImagePageProps {
  cert: Certificate;
  pageNumber: number;
  onOpenLightbox: (cert: Certificate) => void;
  onPrevSpread: () => void;
  tabIndex: number;
}

const CertificateImagePage: React.FC<ImagePageProps> = ({
  cert,
  pageNumber,
  onOpenLightbox,
  onPrevSpread,
  tabIndex,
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
        backgroundImage: 'radial-gradient(rgba(11,11,11,0.03) 1px, transparent 0)',
        backgroundSize: '14px 14px',
        boxShadow: 'inset -14px 0 28px rgba(0,0,0,0.12), inset 8px 0 18px rgba(0,0,0,0.06)',
      }}
    >
      <div className="flex-1 flex items-center justify-center min-h-0">
        <button
          type="button"
          tabIndex={tabIndex}
          onClick={() => onOpenLightbox(cert)}
          aria-label={`View ${cert.title} certificate in full screen`}
          className="group relative w-full max-h-full rounded-lg border border-[#C9A96A] bg-[#F3EBDD] p-1.5 flex items-center justify-center overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.16)] transition-all duration-300 hover:border-[#8B0D1A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B0D1A] cursor-pointer"
        >
          {hasImage && !imgError ? (
            <img
              src={imageSrc}
              alt={`${cert.title} certificate`}
              loading="lazy"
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
                {cert.issuer} · {cert.date}
              </span>
            </div>
          )}
        </button>
      </div>

      <div className="pt-3 flex items-center justify-between text-[#1A1A1A]/65 font-mono text-[11px] uppercase tracking-widest">
        <span>{String(pageNumber).padStart(2, '0')}</span>
        <button
          type="button"
          tabIndex={tabIndex}
          onClick={onPrevSpread}
          aria-label="Previous spread"
          className="hover:text-[#8B0D1A] underline underline-offset-4 cursor-pointer"
        >
          ← Previous Page
        </button>
      </div>
    </div>
  );
};

interface DescriptionPageProps {
  cert: Certificate;
  onOpenLightbox: (cert: Certificate) => void;
  onNextSpread: () => void;
  tabIndex: number;
}

const CertificateDescriptionPage: React.FC<DescriptionPageProps> = ({
  cert,
  onOpenLightbox,
  onNextSpread,
  tabIndex,
}) => {
  return (
    <div
      className="relative w-full h-full flex flex-col justify-between p-5 sm:p-8 select-none overflow-hidden"
      style={{
        backgroundColor: '#F3EBDD',
        backgroundImage: 'radial-gradient(rgba(11,11,11,0.03) 1px, transparent 0)',
        backgroundSize: '14px 14px',
        boxShadow: 'inset 14px 0 28px rgba(0,0,0,0.12), inset -8px 0 18px rgba(0,0,0,0.06)',
      }}
    >
      <div className="flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#8B0D1A] font-semibold">
            {cert.category}
          </span>
          <button
            type="button"
            tabIndex={tabIndex}
            onClick={onNextSpread}
            aria-label="Next spread"
            className="font-mono text-[11px] uppercase tracking-wider text-[#1A1A1A]/70 hover:text-[#8B0D1A] underline underline-offset-4 cursor-pointer"
          >
            Next Page →
          </button>
        </div>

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

      <div className="pt-4 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          tabIndex={tabIndex}
          onClick={() => onOpenLightbox(cert)}
          aria-label={`View ${cert.title} certificate`}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#8B0D1A] text-[#F5F2ED] font-mono text-[11px] uppercase tracking-wider font-semibold hover:bg-[#A8111F] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B0D1A]"
        >
          <Eye className="w-3.5 h-3.5" />
          VIEW CERTIFICATE
        </button>

        {cert.verifyUrl && (
          <a
            tabIndex={tabIndex}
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
  const allCerts = portfolioConfig.certificates;

  const [viewMode, setViewMode] = useState<'grid' | 'book'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showAllGrid, setShowAllGrid] = useState(false);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(allCerts.map((c) => c.category)))],
    [allCerts]
  );

  const filteredCerts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allCerts.filter((cert) => {
      const catMatch = selectedCategory === 'All' || cert.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        cert.title.toLowerCase().includes(q) ||
        cert.issuer.toLowerCase().includes(q) ||
        cert.date.toLowerCase().includes(q) ||
        cert.category.toLowerCase().includes(q) ||
        cert.description.toLowerCase().includes(q) ||
        cert.covers.some((item) => item.toLowerCase().includes(q)) ||
        Boolean(cert.verifyUrl && cert.verifyUrl.toLowerCase().includes(q))
      );
    });
  }, [allCerts, searchQuery, selectedCategory]);

  const visibleGridCerts =
    showAllGrid || searchQuery.trim() !== '' || selectedCategory !== 'All'
      ? filteredCerts
      : filteredCerts.slice(0, 6);

  // Book view uses all certificates
  const n = allCerts.length;
  const [turnedLeaves, setTurnedLeaves] = useState(0);
  const [lightboxCert, setLightboxCert] = useState<Certificate | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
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

  const openBook = useCallback(() => {
    setTurnedLeaves(1);
    setMobilePage(1);
  }, []);

  const closeBook = useCallback(() => {
    setTurnedLeaves(0);
    setMobilePage(0);
  }, []);

  const nextSpread = useCallback(() => {
    setTurnedLeaves((prev) => Math.min(prev + 1, n + 1));
  }, [n]);

  const prevSpread = useCallback(() => {
    setTurnedLeaves((prev) => Math.max(prev - 1, 0));
  }, []);

  const nextMobilePage = useCallback(() => {
    setMobilePage((prev) => Math.min(prev + 1, n * 2 + 1));
  }, [n]);

  const prevMobilePage = useCallback(() => {
    setMobilePage((prev) => Math.max(prev - 1, 0));
  }, []);

  useEffect(() => {
    if (viewMode !== 'book') return;
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxCert) return;
      const activeTag = document.activeElement?.tagName;
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;

      if (e.key === 'ArrowRight' && turnedLeaves > 0 && turnedLeaves < n + 1) {
        nextSpread();
      } else if (e.key === 'ArrowLeft' && turnedLeaves > 0) {
        prevSpread();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [viewMode, lightboxCert, turnedLeaves, n, nextSpread, prevSpread]);

  const activeCertIndex =
    turnedLeaves >= 1 && turnedLeaves <= n ? turnedLeaves - 1 : -1;
  const liveAnnouncement =
    turnedLeaves === 0
      ? 'Certificates book closed'
      : turnedLeaves === n + 1
      ? 'End of certificates book'
      : `Viewing certificate ${turnedLeaves} of ${n}: ${allCerts[activeCertIndex]?.title}`;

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
      className="slide-section relative z-20 w-full py-10 lg:!h-auto lg:!overflow-visible lg:py-12 px-6 sm:px-8 lg:px-12 bg-transparent"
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
        <SectionHeader
          label="05. CERTIFICATES"
          title="CERTIFICATES"
          caption={`${allCerts.length} VERIFIED CREDENTIALS, COURSES & WORKSHOPS`}
        />

        {/* Toolbar: View Switcher + Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
          {/* Segmented View Toggle */}
          <div className="inline-flex items-center p-1 rounded-full border border-[#F5F2ED]/15 bg-[#111] self-start">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full font-mono text-xs uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                viewMode === 'grid'
                  ? 'bg-[#8B0D1A] text-[#F5F2ED] font-semibold'
                  : 'text-[#F5F2ED]/65 hover:text-[#F5F2ED]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Catalog View</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('book')}
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full font-mono text-xs uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                viewMode === 'book'
                  ? 'bg-[#8B0D1A] text-[#F5F2ED] font-semibold'
                  : 'text-[#F5F2ED]/65 hover:text-[#F5F2ED]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>3D Book View</span>
            </button>
          </div>

          {/* Search Bar (Catalog View) */}
          {viewMode === 'grid' && (
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-[#F5F2ED]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search certificates by title, issuer, or category"
                placeholder="Search certificates or issuers..."
                className="w-full rounded-full bg-[#111] border border-[#F5F2ED]/15 pl-10 pr-4 py-2 text-sm sm:text-xs font-mono text-[#F5F2ED] placeholder:text-[#F5F2ED]/40 focus:outline-none focus:border-[#8B0D1A]"
              />
            </div>
          )}
        </div>

        {/* Category Filter Tabs (Catalog View) */}
        {viewMode === 'grid' && (
          <>
            <div className="flex flex-wrap items-center gap-2 mb-6">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      setShowAllGrid(false);
                    }}
                    className={`px-3.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider border transition-all cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'border-[#8B0D1A] bg-[#8B0D1A]/20 text-[#F5F2ED] font-semibold'
                        : 'border-[#F5F2ED]/15 text-[#F5F2ED]/65 hover:border-[#8B0D1A]/60 hover:text-[#F5F2ED]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
              <span className="ml-auto font-mono text-[11px] uppercase tracking-wider text-[#F5F2ED]/50">
                Showing {visibleGridCerts.length} of {filteredCerts.length}
              </span>
            </div>

            {filteredCerts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#F5F2ED]/15 bg-[#111] p-10 text-center">
                <p className="font-display font-bold text-2xl uppercase text-[#F5F2ED] mb-2">
                  No Matching Certificates
                </p>
                <p className="text-sm text-[#F5F2ED]/65 mb-4">
                  Try adjusting your search query or switching back to all categories.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }}
                  className="px-5 py-2 rounded-full bg-[#8B0D1A] hover:bg-[#A8111F] text-[#F5F2ED] font-mono text-xs uppercase tracking-wider cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {visibleGridCerts.map((cert) => (
                    <CertificateGridCard
                      key={cert.id}
                      cert={cert}
                      onOpenLightbox={setLightboxCert}
                    />
                  ))}
                </div>

                {filteredCerts.length > 6 && searchQuery.trim() === '' && selectedCategory === 'All' && (
                  <div className="mt-8 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setShowAllGrid((prev) => !prev)}
                      className="px-7 py-3 rounded-full border border-[#F5F2ED]/20 hover:border-[#8B0D1A] bg-[#111] hover:bg-[#8B0D1A]/15 text-[#F5F2ED] font-mono text-xs uppercase tracking-widest transition-all cursor-pointer whitespace-nowrap"
                    >
                      {showAllGrid
                        ? 'Show Top 6 Certificates'
                        : `View All ${filteredCerts.length} Certificates`}
                    </button>
                  </div>
                )}
              </>
            )}
          </>
        )}

        {/* ── 3D BOOK VIEW (Desktop + Mobile) ── */}
        {viewMode === 'book' && (
          <>
            <div className="sr-only" aria-live="polite">
              {liveAnnouncement}
            </div>

            {/* Desktop Book */}
            <div className="hidden md:flex flex-col items-center relative">
              <div className="w-full flex justify-center">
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
                  <div
                    className="relative w-full h-full"
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: turnedLeaves === 0 ? 'translateX(-25%)' : 'translateX(0%)',
                      transition: reducedMotion ? 'none' : 'transform 900ms cubic-bezier(.645,.045,.355,1)',
                    }}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute top-0 right-0 w-1/2 h-full rounded-r-xl border border-[#C9A96A]/25"
                      style={{
                        zIndex: 0,
                        background: 'linear-gradient(145deg, #A8111F 0%, #8B0D1A 45%, #5E0912 100%)',
                        boxShadow: '0 40px 80px rgba(0,0,0,0.7), 0 30px 120px rgba(139,13,26,0.45)',
                      }}
                    />

                    {/* Leaf 0 */}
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
                          <button
                            type="button"
                            onClick={openBook}
                            aria-label="Open book"
                            className="absolute inset-0 w-full h-full rounded-r-xl flex flex-col items-center justify-center p-10 text-center cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E] overflow-hidden"
                            style={{
                              backfaceVisibility: 'hidden',
                              background: 'linear-gradient(145deg, #A8111F 0%, #8B0D1A 45%, #5E0912 100%)',
                              animation: !isTurned && !reducedMotion ? 'certGoldPulse 3.5s ease-in-out infinite' : 'none',
                            }}
                          >
                            <span className="relative z-10 font-mono text-xs uppercase tracking-[0.25em] text-[#F5F2ED]/80 mb-4">
                              {portfolioConfig.personal.name}
                            </span>
                            <div className="relative z-10 w-14 h-[1px] bg-[#C9A96A]/70 mb-5" />
                            <h3 className="relative z-10 font-display font-black text-4xl lg:text-5xl uppercase tracking-tight text-[#D8BC7E]">
                              CERTIFICATES
                            </h3>
                            <div className="relative z-10 w-14 h-[1px] bg-[#C9A96A]/70 mt-5 mb-7" />
                            <span className="relative z-10 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#F5F2ED]/75 group-hover:text-[#F5F2ED]">
                              <BookOpen className="w-3.5 h-3.5" />
                              CLICK TO OPEN
                            </span>
                          </button>

                          <div
                            className="absolute inset-0 w-full h-full rounded-l-xl overflow-hidden border border-[#1A1A1A]/15"
                            style={{
                              backfaceVisibility: 'hidden',
                              transform: 'rotateY(180deg)',
                            }}
                          >
                            {allCerts[0] && (
                              <CertificateImagePage
                                cert={allCerts[0]}
                                pageNumber={1}
                                onOpenLightbox={setLightboxCert}
                                onPrevSpread={prevSpread}
                                tabIndex={isTurned ? 0 : -1}
                              />
                            )}
                          </div>
                        </div>
                      );
                    })()}

                    {/* Leaves 1..n */}
                    {allCerts.map((cert, idx) => {
                      const leafIndex = idx + 1;
                      const isTurned = turnedLeaves > leafIndex;
                      const isFrontVisible = !isTurned && turnedLeaves === leafIndex;
                      const zIndex = isTurned ? leafIndex + 1 : n + 2 - leafIndex;
                      const nextCert = allCerts[idx + 1];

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
                          <div
                            className="absolute inset-0 w-full h-full rounded-r-xl overflow-hidden border border-[#1A1A1A]/15"
                            style={{ backfaceVisibility: 'hidden' }}
                          >
                            <CertificateDescriptionPage
                              cert={cert}
                              onOpenLightbox={setLightboxCert}
                              onNextSpread={nextSpread}
                              tabIndex={isFrontVisible ? 0 : -1}
                            />
                          </div>

                          <div
                            className="absolute inset-0 w-full h-full rounded-l-xl overflow-hidden border border-[#F5F2ED]/10"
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
                                onPrevSpread={prevSpread}
                                tabIndex={isTurned ? 0 : -1}
                              />
                            ) : (
                              <div className="w-full h-full bg-[#101010] flex flex-col items-center justify-center p-10 text-center">
                                <div className="w-12 h-[2px] bg-[#8B0D1A] mb-5" />
                                <p className="font-display font-black text-3xl uppercase tracking-tight text-[#F5F2ED]">
                                  ALL {n} CERTIFICATES VIEWED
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
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4 relative z-10">
                <button
                  type="button"
                  onClick={prevSpread}
                  disabled={turnedLeaves === 0}
                  aria-label="Previous page"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#C9A96A]/50 bg-[#141414]/85 text-[#F5F2ED] font-mono text-xs uppercase tracking-wider hover:border-[#8B0D1A] disabled:opacity-35 disabled:cursor-not-allowed transition-all cursor-pointer"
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
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#C9A96A]/50 bg-[#141414]/85 text-[#F5F2ED] font-mono text-xs uppercase tracking-wider hover:border-[#8B0D1A] disabled:opacity-35 disabled:cursor-not-allowed transition-all cursor-pointer"
                >
                  {turnedLeaves === 0 ? 'Open' : 'Next'}
                  <ChevronRight className="w-4 h-4" />
                </button>

                {turnedLeaves > 0 && (
                  <button
                    type="button"
                    onClick={closeBook}
                    className="px-3.5 py-2 rounded-lg border border-[#C9A96A]/50 bg-[#141414]/85 text-[#F5F2ED] font-mono text-xs uppercase tracking-wider hover:border-[#8B0D1A] transition-all cursor-pointer"
                  >
                    Close book
                  </button>
                )}
              </div>
            </div>

            {/* Mobile Book */}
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
                    className="w-full min-h-[440px] bg-[#101010] flex flex-col items-center justify-center p-8 text-center relative cursor-pointer"
                  >
                    <div aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-3 bg-[#8B0D1A]" />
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
                  <div className="w-full min-h-[440px] bg-[#101010] flex flex-col items-center justify-center p-8 text-center">
                    <div className="w-12 h-[2px] bg-[#8B0D1A] mb-5" />
                    <p className="font-display font-black text-2xl uppercase tracking-tight text-[#F5F2ED]">
                      ALL {n} CERTIFICATES VIEWED
                    </p>
                    <div className="w-12 h-[2px] bg-[#8B0D1A] mt-5" />
                  </div>
                ) : mobileIsImage ? (
                  <div className="w-full min-h-[440px]">
                    <CertificateImagePage
                      cert={allCerts[mobileCertIndex]}
                      pageNumber={mobileCertIndex + 1}
                      onOpenLightbox={setLightboxCert}
                      onPrevSpread={prevMobilePage}
                      tabIndex={0}
                    />
                  </div>
                ) : (
                  <div className="w-full min-h-[440px]">
                    <CertificateDescriptionPage
                      cert={allCerts[mobileCertIndex]}
                      onOpenLightbox={setLightboxCert}
                      onNextSpread={nextMobilePage}
                      tabIndex={0}
                    />
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={prevMobilePage}
                  disabled={mobilePage === 0}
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
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg border border-[#F5F2ED]/15 bg-[#111] text-[#F5F2ED] font-mono text-xs uppercase tracking-wider disabled:opacity-35"
                >
                  {mobilePage === 0 ? 'Open' : 'Next'}
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {lightboxCert && (
        <CertificateLightbox cert={lightboxCert} onClose={() => setLightboxCert(null)} />
      )}
    </section>
  );
};
