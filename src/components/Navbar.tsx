import React, { useState, useEffect } from 'react';
import { portfolioConfig } from '../data/portfolioData';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';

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
    if (!mobileMenuOpen) return;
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
        scrolled
          ? 'bg-[#0B0B0B]/90 backdrop-blur-md border-b border-[#F5F2ED]/10 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.8)]'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between gap-4">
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
          className="hidden lg:flex items-center gap-6 xl:gap-7 text-xs font-mono tracking-widest uppercase text-[#F5F2ED]/75"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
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
        <div className="flex items-center gap-3 shrink-0">
          {onOpenAiBuddy && (
            <button
              type="button"
              onClick={onOpenAiBuddy}
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#8B0D1A]/50 bg-[#8B0D1A]/10 text-xs font-mono text-[#F5F2ED] hover:bg-[#8B0D1A]/20 transition-all cursor-pointer whitespace-nowrap"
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
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 text-[#F5F2ED] hover:text-[#E03A4E] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E] rounded-lg cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Full-screen Mobile / Tablet Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[68px] bg-[#0B0B0B]/98 backdrop-blur-xl border-t border-[#F5F2ED]/10 p-6 sm:p-8 flex flex-col justify-between z-50 overflow-y-auto animate-fadeIn">
          <div className="flex flex-col gap-4 pt-2">
            <span className="text-xs font-mono text-[#E03A4E] tracking-widest uppercase">
              Navigation
            </span>
            {navLinks.map((link, idx) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-2xl sm:text-3xl font-display uppercase tracking-wider text-[#F5F2ED] hover:text-[#E03A4E] transition-colors flex items-center justify-between py-2 border-b border-[#F5F2ED]/10"
              >
                <span>{link.label}</span>
                <span className="text-xs font-mono text-[#E03A4E]">0{idx + 1}</span>
              </a>
            ))}
            {onOpenAiBuddy && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAiBuddy();
                }}
                className="mt-2 flex items-center justify-center gap-2 py-3 rounded-lg border border-[#8B0D1A] bg-[#8B0D1A]/15 text-[#F5F2ED] font-mono text-sm tracking-wider uppercase cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#E03A4E]" />
                <span>Chat with AI Buddy</span>
              </button>
            )}
          </div>

          <div className="pt-6 mt-6 border-t border-[#F5F2ED]/10 flex flex-col gap-3">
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
              <a
                href={`mailto:${portfolioConfig.contact.email}`}
                className="hover:text-[#E03A4E]"
              >
                Email
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
