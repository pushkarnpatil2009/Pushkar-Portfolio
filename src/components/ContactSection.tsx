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
import { validateContactSubmission } from '../lib/contactValidation';
import { downloadResumePdf } from '../lib/resumePdf';

export const ContactSection: React.FC = () => {
  const { contact } = portfolioConfig;
  const [reducedMotion, setReducedMotion] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const formStartedAtRef = useRef<number>(Date.now());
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
      case 'instagram':
        return (
          <svg
            className="w-4 h-4"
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
      default:
        return <Code2 className="w-4 h-4" />;
    }
  };

  const buildGmailDraftHref = (
    senderName: string,
    senderEmail: string,
    subj: string,
    msg: string
  ) => {
    const mailSubject = encodeURIComponent(
      subj.trim() || `Portfolio Inquiry from ${senderName.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\n\n${msg.trim()}`
    );
    return `${gmailBaseUrl}&su=${mailSubject}&body=${mailBody}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    setComposeHref('');

    const validation = validateContactSubmission({
      name,
      email,
      subject,
      message,
      website: honeypot,
    });

    if (validation.isSpam) {
      return;
    }

    if (!validation.ok || !validation.data) {
      setErrors({
        name: validation.errors.name,
        email: validation.errors.email,
        message: validation.errors.message,
      });
      return;
    }

    setErrors({});
    const clean = validation.data;
    const draftUrl = buildGmailDraftHref(clean.name, clean.email, clean.subject, clean.message);

    setSending(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: clean.name,
          email: clean.email,
          subject: clean.subject,
          message: clean.message,
          website: honeypot,
          formStartedAt: formStartedAtRef.current,
        }),
      });

      const data = await res.json().catch(() => null);

      if (res.ok && data?.ok) {
        setStatus({
          type: 'success',
          text:
            data.message ||
            'Your message has been received. Pushkar will reply to your email soon.',
        });
        if (data.deliveredVia === 'inbox') {
          setComposeHref(draftUrl);
        }
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        formStartedAtRef.current = Date.now();
      } else if (res.status === 429) {
        const retryHeader = res.headers.get('Retry-After');
        const waitSec =
          typeof data?.retryAfterSec === 'number'
            ? data.retryAfterSec
            : retryHeader
              ? Number.parseInt(retryHeader, 10)
              : null;
        setComposeHref(draftUrl);
        setStatus({
          type: 'error',
          text:
            data?.error ||
            (waitSec && Number.isFinite(waitSec)
              ? `Too many requests right now. Please wait ${waitSec}s or use the Gmail draft link.`
              : `Too many requests right now. Please wait a moment or email ${contact.email}.`),
        });
      } else {
        setComposeHref(draftUrl);
        setStatus({
          type: 'error',
          text:
            data?.error ||
            `Could not submit automatically right now. Open a pre-filled Gmail draft or email ${contact.email}.`,
        });
      }
    } catch {
      setComposeHref(draftUrl);
      setStatus({
        type: 'error',
        text: `Unable to reach the server right now. Open a pre-filled Gmail draft or email ${contact.email}.`,
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <section
        id="contact"
        ref={sectionRef}
        data-slide=""
        data-active={revealActive}
        className="slide-section relative z-20 w-full py-10 lg:!h-auto lg:!overflow-visible lg:py-12 px-6 sm:px-8 lg:px-12 bg-transparent"
      >
        <div className="max-w-7xl mx-auto w-full">
          <SectionHeader
            label="07. CONTACT"
            title="LET'S WORK TOGETHER"
            caption="OPEN TO INTERNSHIPS & COLLABORATIVE PROJECTS"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Left Column */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p
                  data-reveal=""
                  style={{ '--i': 4 } as React.CSSProperties}
                  className="font-sans text-sm sm:text-base text-[#F5F2ED]/85 leading-relaxed mb-5"
                >
                  I&apos;m actively looking to contribute to practical AI, machine learning, and web software projects or internships. Reach out directly anytime.
                </p>

                <div
                  data-reveal=""
                  style={{ '--i': 6 } as React.CSSProperties}
                  className="inline-flex items-center gap-2.5 mb-6 px-3.5 py-2 rounded-full border border-[#F5F2ED]/10 bg-[#111]"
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

                <div className="space-y-3 mb-6">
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

              {/* Resume Summary / One-Click PDF */}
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
                  <>
                    <button
                      type="button"
                      onClick={() => downloadResumePdf()}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#8B0D1A] hover:bg-[#A8111F] text-[#F5F2ED] font-mono text-xs uppercase tracking-widest font-semibold transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
                    >
                      <Download className="w-4 h-4" />
                      <span>DOWNLOAD RESUME PDF</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setResumeOpen(true)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-[#F5F2ED]/20 hover:border-[#8B0D1A] bg-[#111] hover:bg-[#8B0D1A]/15 text-[#F5F2ED] font-mono text-xs uppercase tracking-widest font-semibold transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
                    >
                      <FileText className="w-4 h-4 text-[#E03A4E]" />
                      <span>PREVIEW RESUME</span>
                    </button>
                  </>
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
                    <span>{sending ? 'SENDING...' : 'SEND MESSAGE'}</span>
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
