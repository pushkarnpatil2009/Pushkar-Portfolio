import React, { useState, useEffect, useRef } from 'react';
import {
  Mail,
  Briefcase,
  Code2,
  Download,
  ArrowRight,
  FileText,
  ExternalLink,
} from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { portfolioConfig } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { useSlideReveal } from '../hooks/useSlideReveal';
import { ResumeModal } from './ResumeModal';

export const ContactSection: React.FC = () => {
  const { contact } = portfolioConfig;
  const [reducedMotion, setReducedMotion] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const revealActive = useSlideReveal(sectionRef);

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
  const [composeHref, setComposeHref] = useState('');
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
    setComposeHref('');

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
      const url = `${gmailBaseUrl}&su=${mailSubject}&body=${mailBody}`;
      setComposeHref(url);
      setStatus({
        type: 'info',
        text: 'Draft ready — click Open Email Draft below or use your default mail app.',
      });
    }
  };

  return (
    <>
      <section
        id="contact"
        ref={sectionRef}
        data-slide=""
        data-active={revealActive}
        className="slide-section relative z-20 w-full py-12 lg:!h-auto lg:!overflow-visible lg:py-16 px-6 sm:px-8 lg:px-12 bg-transparent"
      >
        <div className="max-w-7xl mx-auto w-full">
          <SectionHeader
            label="07. CONTACT"
            title="LET'S WORK TOGETHER"
            caption="OPEN TO INTERNSHIPS & COLLABORATIVE PROJECTS"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Left Column */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p
                  data-reveal=""
                  style={{ '--i': 4 } as React.CSSProperties}
                  className="font-sans text-sm sm:text-base text-[#F5F2ED]/85 leading-relaxed mb-6"
                >
                  I&apos;m actively looking to contribute to practical AI, machine learning, and web software projects or internships. Reach out directly anytime.
                </p>

                <div
                  data-reveal=""
                  style={{ '--i': 6 } as React.CSSProperties}
                  className="inline-flex items-center gap-2.5 mb-7 px-3.5 py-2 rounded-full border border-[#F5F2ED]/10 bg-[#111]"
                >
                  <span
                    className={`w-2 h-2 rounded-full bg-[#E03A4E] ${
                      reducedMotion ? '' : 'animate-pulse'
                    }`}
                  />
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[#F5F2ED]/90">
                    OPEN TO INTERNSHIPS
                  </span>
                </div>

                <div className="space-y-3 mb-7">
                  {contact.socials.map((item, sIdx) => {
                    const isEmail = item.label.toLowerCase() === 'email';
                    const href = isEmail ? `mailto:${contact.email}` : item.href;
                    return (
                      <div
                        key={item.label}
                        data-reveal=""
                        style={{ '--i': 7 + sIdx } as React.CSSProperties}
                        className="group flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#111] border border-[#F5F2ED]/10 hover:border-[#8B0D1A] transition-all duration-300"
                      >
                        <a
                          href={href}
                          target={isEmail ? undefined : '_blank'}
                          rel={isEmail ? undefined : 'noopener noreferrer'}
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
                            className="shrink-0 px-2.5 py-1 rounded-md border border-[#F5F2ED]/15 hover:border-[#8B0D1A] font-mono text-[10px] uppercase tracking-widest text-[#F5F2ED]/80 hover:text-[#F5F2ED] transition-colors cursor-pointer"
                          >
                            {copied ? 'COPIED' : 'COPY'}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Resume Summary / PDF */}
              <div className="flex flex-wrap items-center gap-3">
                {contact.resumeUrl ? (
                  <a
                    href={contact.resumeUrl}
                    download
                    aria-label="Download Resume PDF"
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-[#8B0D1A] hover:bg-[#A8111F] text-[#F5F2ED] font-mono text-xs uppercase tracking-widest font-semibold transition-colors whitespace-nowrap"
                  >
                    <Download className="w-4 h-4" />
                    DOWNLOAD RESUME
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl border border-[#F5F2ED]/20 hover:border-[#8B0D1A] bg-[#111] hover:bg-[#8B0D1A]/15 text-[#F5F2ED] font-mono text-xs uppercase tracking-widest font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <FileText className="w-4 h-4 text-[#E03A4E]" />
                    VIEW / PRINT RESUME
                  </button>
                )}
              </div>
            </div>

            {/* Right Column (Form) */}
            <div className="lg:col-span-7">
              <form
                data-reveal=""
                style={{ '--i': 5 } as React.CSSProperties}
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl bg-[#111] border border-[#F5F2ED]/10 p-7 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              >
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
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
                      className="w-full rounded-xl bg-[#0B0B0B] border border-[#F5F2ED]/10 px-4 py-3 text-base sm:text-sm text-[#F5F2ED] placeholder:text-[#F5F2ED]/30 focus:outline-none focus:border-[#8B0D1A]"
                    />
                    {errors.name && (
                      <p className="mt-1.5 font-mono text-[11px] text-[#E03A4E]">{errors.name}</p>
                    )}
                  </div>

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
                      className="w-full rounded-xl bg-[#0B0B0B] border border-[#F5F2ED]/10 px-4 py-3 text-base sm:text-sm text-[#F5F2ED] placeholder:text-[#F5F2ED]/30 focus:outline-none focus:border-[#8B0D1A]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 font-mono text-[11px] text-[#E03A4E]">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="mb-5">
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
                    className="w-full rounded-xl bg-[#0B0B0B] border border-[#F5F2ED]/10 px-4 py-3 text-sm text-[#F5F2ED] placeholder:text-[#F5F2ED]/30 focus:outline-none focus:border-[#8B0D1A]"
                  />
                </div>

                <div className="mb-6">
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
                    className="w-full rounded-xl bg-[#0B0B0B] border border-[#F5F2ED]/10 px-4 py-3 text-sm text-[#F5F2ED] placeholder:text-[#F5F2ED]/30 focus:outline-none focus:border-[#8B0D1A] resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1.5 font-mono text-[11px] text-[#E03A4E]">{errors.message}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#8B0D1A] hover:bg-[#A8111F] disabled:opacity-50 text-[#F5F2ED] font-mono text-xs uppercase tracking-widest font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{sending ? 'SENDING...' : 'PREPARE MESSAGE'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {composeHref && (
                    <a
                      href={composeHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#8B0D1A] text-[#F5F2ED] hover:bg-[#8B0D1A]/20 font-mono text-xs uppercase tracking-wider whitespace-nowrap"
                    >
                      <span>Open Gmail Draft</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                {status && (
                  <div aria-live="polite" className="mt-4">
                    <p
                      className={`font-mono text-xs ${
                        status.type === 'error' ? 'text-[#E03A4E]' : 'text-[#F5F2ED]/85'
                      }`}
                    >
                      {status.text}
                    </p>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {resumeOpen && <ResumeModal onClose={() => setResumeOpen(false)} />}
    </>
  );
};
