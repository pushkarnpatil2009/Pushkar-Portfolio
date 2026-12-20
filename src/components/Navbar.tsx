import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { portfolioConfig } from '../data/portfolioData';
import { Menu, X, ArrowUpRight, Sparkles, Download } from 'lucide-react';
import { downloadResumePdf } from '../lib/resumePdf';

interface NavbarProps {
  onOpenAiBuddy?: () => void;
}

const SECTION_IDS = [
  'hero',
  'work',
  'experience',
  'education',
  'skills',
  'certificates',
  'highlights',
  'contact',
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenAiBuddy }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.25) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { threshold: [0.25, 0.5] }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        menuBtnRef.current?.focus();
      }
      return;
    }
    wasOpenRef.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleEsc);
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Projects', href: '#work', id: 'work' },
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Education', href: '#education', id: 'education' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Certificates', href: '#certificates', id: 'certificates' },
    { label: 'Highlights', href: '#highlights', id: 'highlights' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      setMobileMenuOpen(false);
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#0B0B0B]/92 backdrop-blur-md border-b border-[#F5F2ED]/10 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.8)]'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        {/* Left: Brand */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className="flex flex-col group text-left tracking-wider shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E] rounded"
          aria-label="Pushkar Patil - Home"
        >
          <span className="text-[10px] sm:text-[11px] font-mono font-medium text-[#E03A4E] group-hover:text-[#F5F2ED] transition-colors flex items-center gap-1.5 whitespace-nowrap">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#E03A4E]" />
            {portfolioConfig.personal.metaHeadline}
          </span>
          <span className="text-sm font-semibold tracking-widest text-[#F5F2ED] uppercase opacity-95 whitespace-nowrap">
            PUSHKAR PATIL
          </span>
        </a>

        {/* Center: Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6 text-xs font-mono tracking-widest uppercase text-[#F5F2ED]/75"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`transition-colors hover:text-[#F5F2ED] relative py-1 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E] rounded ${
                  isActive ? 'text-[#F5F2ED] font-semibold' : ''
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#E03A4E]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {onOpenAiBuddy && (
            <button
              type="button"
              onClick={onOpenAiBuddy}
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#8B0D1A]/50 bg-[#8B0D1A]/10 text-xs font-mono text-[#F5F2ED] hover:bg-[#8B0D1A]/20 transition-all cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
              aria-label="Open AI Buddy"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E03A4E]" />
              <span>Ask AI Buddy</span>
            </button>
          )}

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono font-medium tracking-wider uppercase text-[#F5F2ED] border border-[#F5F2ED]/20 hover:border-[#8B0D1A] hover:bg-[#8B0D1A]/10 rounded-full transition-all group whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
          >
            <span>{portfolioConfig.personal.statusBadge}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#E03A4E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 text-[#F5F2ED] hover:text-[#E03A4E] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E] rounded-lg cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Full-screen Mobile / Tablet Drawer (portaled so header backdrop-blur doesn't trap fixed positioning) */}
      {mobileMenuOpen &&
        createPortal(
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            onClick={(e) => {
              if (e.target === e.currentTarget) setMobileMenuOpen(false);
            }}
            className="lg:hidden fixed inset-0 top-[62px] bg-[#0B0B0B]/98 backdrop-blur-xl border-t border-[#F5F2ED]/10 p-5 sm:p-8 flex flex-col justify-between z-[950] overflow-y-auto animate-fadeIn"
          >
            <div className="flex flex-col gap-2 pt-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-mono text-[#E03A4E] tracking-widest uppercase">
                  Navigation
                </span>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#F5F2ED]/50">
                  Active: {activeSection}
                </span>
              </div>

              {navLinks.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`text-xl sm:text-2xl font-display uppercase tracking-wider transition-colors flex items-center justify-between px-3 py-2.5 rounded-xl border ${
                      isActive
                        ? 'border-[#8B0D1A] bg-[#8B0D1A]/15 text-[#F5F2ED]'
                        : 'border-transparent border-b-[#F5F2ED]/10 rounded-none text-[#F5F2ED]/85 hover:text-[#E03A4E]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#E03A4E]" />}
                      <span>{link.label}</span>
                    </span>
                    <span className="text-xs font-mono text-[#E03A4E]">0{idx + 1}</span>
                  </a>
                );
              })}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    downloadResumePdf();
                  }}
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#8B0D1A] hover:bg-[#A8111F] text-[#F5F2ED] font-mono text-xs tracking-wider uppercase font-semibold cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume PDF</span>
                </button>

                {onOpenAiBuddy && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenAiBuddy();
                    }}
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-[#8B0D1A] bg-[#8B0D1A]/15 text-[#F5F2ED] font-mono text-xs tracking-wider uppercase cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-[#E03A4E]" />
                    <span>Chat with AI Buddy</span>
                  </button>
                )}
              </div>
            </div>

            <div className="pt-5 mt-5 border-t border-[#F5F2ED]/10 flex flex-col gap-3">
              <span className="text-xs font-mono text-[#F5F2ED]/50 uppercase">Connect Directly</span>
              <div className="flex flex-wrap gap-5 text-sm font-mono text-[#F5F2ED]">
                {portfolioConfig.urls.github && (
                  <a
                    href={portfolioConfig.urls.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#E03A4E]"
                  >
                    GitHub
                  </a>
                )}
                {portfolioConfig.urls.linkedin && (
                  <a
                    href={portfolioConfig.urls.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#E03A4E]"
                  >
                    LinkedIn
                  </a>
                )}
                {portfolioConfig.urls.instagram && (
                  <a
                    href={portfolioConfig.urls.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#E03A4E]"
                  >
                    Instagram
                  </a>
                )}
                <a
                  href={`mailto:${portfolioConfig.contact.email}`}
                  className="hover:text-[#E03A4E]"
                >
                  Email
                </a>
              </div>
            </div>
          </div>,
          document.body
        )}
    </header>
  );
};
