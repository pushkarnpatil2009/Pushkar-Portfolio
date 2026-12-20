import React, { useState, useEffect, useRef } from 'react';
import {
  Mail,
  Briefcase,
  Code2,
  Download,
  ArrowRight,
} from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { portfolioConfig } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { useSlideReveal } from '../hooks/useSlideReveal';

export const ContactSection: React.FC = () => {
  const { contact } = portfolioConfig;
  const [, setSectionVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const revealActive = useSlideReveal(sectionRef);

  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<{
    type: 'success' | 'error' | 'info';
    text: string;
  } | null>(null);

  const gmailBaseUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    contact.email
  )}`;

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard?.writeText(contact.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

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
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const getSocialIcon = (label: string) => {
    switch (label.toLowerCase()) {
      case 'email':
        return <Mail className="w-4 h-4" />;
      case 'linkedin':
        return <Briefcase className="w-4 h-4" />;
      case 'github':
        return <SiGithub className="w-4 h-4" />;
      default:
        return <Code2 className="w-4 h-4" />;
    }
  };

  const validate = () => {
    const nextErrors: { name?: string; email?: string; message?: string } = {};
    if (!name.trim()) {
      nextErrors.name = 'Name is required.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    // Honeypot check
    if (honeypot.trim()) {
      return;
    }

    if (!validate()) {
      return;
    }

    if (contact.formspreeId) {
      setSending(true);
      try {
        const res = await fetch(
          `https://formspree.io/f/${contact.formspreeId}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              name: name.trim(),
              email: email.trim(),
              subject: subject.trim() || 'Portfolio Inquiry',
              message: message.trim(),
            }),
          }
        );

        if (res.ok) {
          setStatus({
            type: 'success',
            text: 'Thanks, your message is on its way.',
          });
          setName('');
          setEmail('');
          setSubject('');
          setMessage('');
          setErrors({});
        } else {
          setStatus({
            type: 'error',
            text: `Something went wrong. Please email me directly at ${contact.email}.`,
          });
        }
      } catch {
        setStatus({
          type: 'error',
          text: `Unable to send right now. Please email me directly at ${contact.email}.`,
        });
      } finally {
        setSending(false);
      }
    } else {
      const mailSubject = encodeURIComponent(
        subject.trim() || `Portfolio Inquiry from ${name.trim()}`
      );
      const mailBody = encodeURIComponent(
        `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
      );
      const composeUrl = `${gmailBaseUrl}&su=${mailSubject}&body=${mailBody}`;
      const win = window.open(composeUrl, '_blank', 'noopener,noreferrer');
      if (win) {
        setStatus({
          type: 'info',
          text: 'Opening Gmail...',
        });
      } else {
        setStatus({
          type: 'error',
          text: `Please email me at ${contact.email}`,
        });
      }
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      data-slide=""
      data-active={revealActive}
      className="slide-section relative z-20 w-full pt-20 pb-8 px-6 sm:px-8 lg:px-12 bg-transparent"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <SectionHeader
          label="06. CONTACT"
          title="LET'S WORK TOGETHER"
          caption="Open to internships & entry-level roles"
        />

        {/* 12-Column Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left: 5 Columns */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p
                data-reveal=""
                style={{ '--i': 4 } as React.CSSProperties}
                className="font-sans text-sm sm:text-base text-[#F5F2ED]/85 leading-relaxed mb-6"
              >
                I&apos;m open to internships and entry-level roles. Tell me
                about your project or opportunity and I&apos;ll get back to you.
              </p>

              {/* Status Line */}
              <div
                data-reveal=""
                style={{ '--i': 6 } as React.CSSProperties}
                className="inline-flex items-center gap-2.5 mb-8 px-3.5 py-2 rounded-full border border-[#F5F2ED]/10 bg-[#111]"
              >
                <span className="relative flex h-2.5 w-2.5">
                  {!reducedMotion && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8B0D1A] opacity-75" />
                  )}
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#8B0D1A]" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#F5F2ED]/90">
                  AVAILABLE FOR INTERNSHIPS
                </span>
              </div>

              {/* Contact Rows */}
              <div className="space-y-3 mb-8">
                {contact.socials.map((item, sIdx) => {
                  const isEmail = item.label.toLowerCase() === 'email';
                  const href = isEmail ? gmailBaseUrl : item.href;
                  return (
                    <div
                      key={item.label}
                      data-reveal=""
                      style={{ '--i': 7 + sIdx } as React.CSSProperties}
                      className="group flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#111] border border-[#F5F2ED]/10 hover:border-[#8B0D1A] transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${item.label}: ${item.value}`}
                        className="flex items-center gap-4 min-w-0 flex-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E] rounded-lg"
                      >
                        <span className="w-10 h-10 rounded-full border border-[#F5F2ED]/15 group-hover:border-[#8B0D1A] flex items-center justify-center text-[#F5F2ED]/80 group-hover:text-[#E03A4E] transition-colors shrink-0">
                          {getSocialIcon(item.label)}
                        </span>
                        <div className="min-w-0">
                          <span className="font-mono text-[10px] uppercase tracking-widest text-[#E03A4E] block">
                            {item.label}
                          </span>
                          <span className="font-mono text-xs sm:text-sm text-[#F5F2ED]/90 truncate block">
                            {item.value}
                          </span>
                        </div>
                      </a>
                      {isEmail && (
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          aria-label="Copy email address"
                          className="shrink-0 px-2.5 py-1 rounded-md border border-[#F5F2ED]/15 hover:border-[#8B0D1A] font-mono text-[10px] uppercase tracking-widest text-[#F5F2ED]/80 hover:text-[#F5F2ED] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
                        >
                          {copied ? 'COPIED' : 'COPY'}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Download & View Resume Buttons */}
            {contact.resumeUrl && (
              <div data-reveal="" style={{ '--i': 11 } as React.CSSProperties} className="flex flex-wrap items-center gap-3">
                <a
                  href={contact.resumeUrl}
                  download
                  aria-label="Download Resume PDF"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#8B0D1A] hover:bg-[#A8111F] text-[#F5F2ED] font-mono text-xs uppercase tracking-widest font-semibold transition-colors shadow-[0_8px_24px_rgba(139,13,26,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
                >
                  <Download className="w-4 h-4" />
                  DOWNLOAD RESUME
                </a>
                <a
                  href={contact.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Resume PDF in new tab"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-[#F5F2ED]/15 hover:border-[#8B0D1A] bg-[#111] text-[#F5F2ED] font-mono text-xs uppercase tracking-widest font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
                >
                  VIEW RESUME
                </a>
              </div>
            )}
          </div>

          {/* Right: 7 Columns (Contact Form Card) */}
          <div className="lg:col-span-7">
            <form
              data-reveal=""
              style={{ '--i': 5 } as React.CSSProperties}
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl bg-[#111] border border-[#F5F2ED]/10 p-7 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            >
              {/* Hidden Honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-company-website">Website</label>
                <input
                  id="contact-company-website"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div data-reveal="" style={{ '--i': 7 } as React.CSSProperties} className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-widest text-[#F5F2ED]/75 mb-2"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl bg-[#0B0B0B] border border-[#F5F2ED]/10 px-4 py-3 text-base sm:text-sm text-[#F5F2ED] placeholder:text-[#F5F2ED]/30 focus:outline-none focus:border-[#8B0D1A] focus:shadow-[0_0_14px_rgba(139,13,26,0.3)] transition-all"
                  />
                  {errors.name && (
                    <p className="mt-1.5 font-mono text-[11px] text-[#E03A4E]">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-widest text-[#F5F2ED]/75 mb-2"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl bg-[#0B0B0B] border border-[#F5F2ED]/10 px-4 py-3 text-base sm:text-sm text-[#F5F2ED] placeholder:text-[#F5F2ED]/30 focus:outline-none focus:border-[#8B0D1A] focus:shadow-[0_0_14px_rgba(139,13,26,0.3)] transition-all"
                  />
                  {errors.email && (
                    <p className="mt-1.5 font-mono text-[11px] text-[#E03A4E]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Subject (Optional) */}
              <div data-reveal="" style={{ '--i': 8 } as React.CSSProperties} className="mb-5">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[11px] uppercase tracking-widest text-[#F5F2ED]/75 mb-2"
                >
                  Subject (Optional)
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship / Project / Opportunity"
                  className="w-full rounded-xl bg-[#0B0B0B] border border-[#F5F2ED]/10 px-4 py-3 text-sm text-[#F5F2ED] placeholder:text-[#F5F2ED]/30 focus:outline-none focus:border-[#8B0D1A] focus:shadow-[0_0_14px_rgba(139,13,26,0.3)] transition-all"
                />
              </div>

              {/* Message */}
              <div data-reveal="" style={{ '--i': 9 } as React.CSSProperties} className="mb-6">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-widest text-[#F5F2ED]/75 mb-2"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full rounded-xl bg-[#0B0B0B] border border-[#F5F2ED]/10 px-4 py-3 text-sm text-[#F5F2ED] placeholder:text-[#F5F2ED]/30 focus:outline-none focus:border-[#8B0D1A] focus:shadow-[0_0_14px_rgba(139,13,26,0.3)] transition-all resize-y"
                />
                {errors.message && (
                  <p className="mt-1.5 font-mono text-[11px] text-[#E03A4E]">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit + Status */}
              <div data-reveal="" style={{ '--i': 10 } as React.CSSProperties} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={sending}
                  aria-label="Send message"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#8B0D1A] hover:bg-[#A8111F] disabled:opacity-50 disabled:cursor-not-allowed text-[#F5F2ED] font-mono text-xs uppercase tracking-widest font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E] cursor-pointer"
                >
                  {sending ? 'SENDING...' : 'SEND MESSAGE'}
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div aria-live="polite" className="min-h-[20px]">
                  {status && (
                    <p
                      className={`font-mono text-xs ${
                        status.type === 'error'
                          ? 'text-[#E03A4E]'
                          : 'text-[#F5F2ED]/85'
                      }`}
                    >
                      {status.text}
                    </p>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
};
