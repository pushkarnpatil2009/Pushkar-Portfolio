import React, { useEffect, useRef, useState } from 'react';
import { Mail, Code2, ArrowUp } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { portfolioConfig } from '../data/portfolioData';
import { useSlideReveal } from '../hooks/useSlideReveal';
import thankYouBanner from '../assets/images/thank_you_banner_1797770412443.jpg';

export const ClosingSection: React.FC = () => {
  const { closing, contact, urls } = portfolioConfig;
  const sectionRef = useRef<HTMLElement>(null);
  const revealActive = useSlideReveal(sectionRef);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    contact.email
  )}`;

  const iconLinks = [
    {
      label: 'GitHub',
      href: urls.github,
      icon: <SiGithub className="w-5 h-5" />,
    },
    {
      label: 'LinkedIn',
      href: urls.linkedin,
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      ),
    },
    {
      label: 'LeetCode',
      href: urls.leetcode,
      icon: <Code2 className="w-5 h-5" />,
    },
    {
      label: 'Instagram',
      href: closing.instagram,
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      ),
    },
    {
      label: 'Email',
      href: contact.email ? gmailUrl : '',
      icon: <Mail className="w-5 h-5" />,
    },
  ].filter((item) => Boolean(item.href));

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <section
      id="closing"
      ref={sectionRef}
      data-slide=""
      data-active={revealActive}
      className="slide-section relative z-20 w-full px-6 sm:px-8 lg:px-12 py-12 lg:!h-auto lg:!overflow-visible bg-transparent overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full flex flex-col items-center justify-between min-h-[70dvh] relative">
        {/* Soft Crimson Radial Glow behind the name */}
        <div
          data-reveal=""
          style={{
            '--i': 0,
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(139, 13, 26, 0.35) 0%, rgba(139, 13, 26, 0.12) 45%, transparent 72%)',
          } as React.CSSProperties}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] max-w-[100vw] h-[420px]"
        />

        <div aria-hidden="true" className="h-4" />

        {/* Centre Block */}
        <div className="relative z-10 flex flex-col items-center text-center w-full my-auto">
          {/* Ghost + Main Name */}
          <div className="relative flex items-center justify-center w-full">
            <span
              data-reveal=""
              style={{ '--i': 0 } as React.CSSProperties}
              aria-hidden="true"
              className="pointer-events-none select-none absolute font-display font-black uppercase tracking-tight text-[#8B0D1A]/20 leading-[0.9]"
              style-font="true"
            >
              <span
                className="block md:inline"
                style={{ fontSize: 'clamp(3rem, 8.6vw, 8.2rem)' }}
              >
                PUSHKAR{' '}
              </span>
              <span
                className="block md:inline"
                style={{ fontSize: 'clamp(3rem, 8.6vw, 8.2rem)' }}
              >
                PATIL
              </span>
            </span>

            <h2
              data-reveal=""
              style={{
                '--i': 1,
                fontSize: 'clamp(2.75rem, 8vw, 7.5rem)',
              } as React.CSSProperties}
              className="relative font-display font-black uppercase tracking-tight text-[#F5F2ED] leading-[0.92]"
            >
              <span className="block md:inline">PUSHKAR </span>
              <span className="block md:inline">PATIL</span>
            </h2>
          </div>

          {/* Short Crimson Gradient Underline */}
          <div
            data-reveal-line=""
            className="mt-5 mb-8 w-[120px] h-[2px] rounded-full"
            style={{
              background: 'linear-gradient(90deg, #8B0D1A 0%, #E03A4E 100%)',
            }}
          />

          {/* Circular Icon Buttons */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-8">
            {iconLinks.map((item, idx) => (
              <div
                key={item.label}
                data-reveal=""
                style={{ '--i': 3 + idx } as React.CSSProperties}
                className="relative group"
              >
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-[#F5F2ED]/15 bg-[#111]/80 text-[#F5F2ED] flex items-center justify-center transition-all duration-300 hover:border-[#8B0D1A] hover:-translate-y-1 hover:shadow-[0_0_18px_rgba(139,13,26,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
                >
                  {item.icon}
                </a>
                <span
                  role="tooltip"
                  className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-[#141414] border border-[#F5F2ED]/15 font-mono text-[10px] uppercase tracking-wider text-[#F5F2ED] whitespace-nowrap"
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* Headline in Italic Serif */}
          <p
            data-reveal=""
            style={{ '--i': 7 } as React.CSSProperties}
            className="font-serif italic text-[20px] sm:text-[22px] text-[#F5F2ED]/90 mb-3 max-w-xl"
          >
            &ldquo;{closing.headline}&rdquo;
          </p>

          {/* Subline */}
          <p
            data-reveal=""
            style={{ '--i': 8 } as React.CSSProperties}
            className="font-mono text-xs uppercase tracking-widest text-[#F5F2ED]/60"
          >
            {closing.subline}
          </p>

          {/* Closing Thank You Visual */}
          <figure
            data-reveal=""
            style={{ '--i': 9 } as React.CSSProperties}
            className="mt-8 mb-6 w-full max-w-xl mx-auto rounded-2xl overflow-hidden border border-[#F5F2ED]/10 bg-[#0B0B0B] shadow-[0_20px_50px_rgba(139,13,26,0.22)]"
          >
            <img
              src={thankYouBanner}
              alt="Thank you for visiting Pushkar Patil's portfolio"
              width={1280}
              height={720}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-auto aspect-video object-cover block"
            />
          </figure>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div
          data-reveal=""
          style={{ '--i': 9 } as React.CSSProperties}
          className="w-full pt-8 pb-4 pr-14 sm:pr-16 border-t border-[#F5F2ED]/10 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs text-[#F5F2ED]/50"
        >
          <span>
            &copy; {currentYear} {closing.name}. All rights reserved.
          </span>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 uppercase tracking-widest text-[#F5F2ED]/65 hover:text-[#F5F2ED] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E] cursor-pointer"
          >
            BACK TO TOP
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
