import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { EducationSkills } from './components/EducationSkills';
import { JourneySection } from './components/JourneySection';
import { ExperienceSection } from './components/ExperienceSection';
import { CertificatesBook } from './components/CertificatesBook';
import { ContactSection } from './components/ContactSection';
import { ClosingSection } from './components/ClosingSection';
import { AiBuddy } from './components/AiBuddy';
import { BackgroundFX } from './components/BackgroundFX';
import { CustomCursor } from './components/CustomCursor';
import { portfolioConfig } from './data/portfolioData';

const SLIDES = [
  { id: 'hero', label: 'Hero' },
  { id: 'work', label: 'Projects 1' },
  ...(portfolioConfig.projects.length > 1 ? [{ id: 'work-2', label: 'Projects 2' }] : []),
  ...(portfolioConfig.projects.length > 3 ? [{ id: 'work-3', label: 'Projects 3' }] : []),
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'experience', label: 'Experience' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
  { id: 'closing', label: 'Closing' },
];

export const App: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState('hero');

  // Track active slide with IntersectionObserver (threshold 0.6)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            setActiveSlide(entry.target.id);
          }
        }
      },
      { threshold: 0.6 }
    );

    for (const slide of SLIDES) {
      const el = document.getElementById(slide.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  // Keyboard navigation: PageDown, PageUp, ArrowDown, ArrowUp
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (document.body.style.overflow === 'hidden') return;

      const idx = SLIDES.findIndex((s) => s.id === activeSlide);
      let nextIdx = -1;

      if (e.key === 'PageDown' || e.key === 'ArrowDown') {
        nextIdx = Math.min((idx === -1 ? 0 : idx) + 1, SLIDES.length - 1);
      } else if (e.key === 'PageUp' || e.key === 'ArrowUp') {
        nextIdx = Math.max((idx === -1 ? 0 : idx) - 1, 0);
      }

      if (nextIdx !== -1 && nextIdx !== idx) {
        e.preventDefault();
        const target = document.getElementById(SLIDES[nextIdx].id);
        target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSlide]);

  const scrollToSlide = (id: string) => {
    const target = document.getElementById(id);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="relative min-h-screen bg-[#0B0B0B] text-[#F5F2ED] selection:bg-[#8B0D1A] selection:text-[#F5F2ED]">
      <CustomCursor />
      <BackgroundFX />
      <Navbar />

      {/* Right-edge Vertical Dot Indicator (Desktop 1024px+) */}
      <nav
        aria-label="Slide navigation"
        className="hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-3"
      >
        {SLIDES.map((slide) => {
          const isActive = activeSlide === slide.id;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => scrollToSlide(slide.id)}
              aria-label={`Go to ${slide.label} section`}
              aria-current={isActive ? 'true' : undefined}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E] ${
                isActive
                  ? 'bg-[#8B0D1A] scale-125 shadow-[0_0_10px_rgba(139,13,26,0.8)]'
                  : 'bg-[#F5F2ED]/25 hover:bg-[#F5F2ED]/60'
              }`}
            />
          );
        })}
      </nav>

      <main>
        <Hero />
        <ProjectsSection />
        <EducationSkills />
        <JourneySection />
        <ExperienceSection />
        <CertificatesBook />
        <ContactSection />
        <ClosingSection />
      </main>
      <AiBuddy />
    </div>
  );
};

export default App;
