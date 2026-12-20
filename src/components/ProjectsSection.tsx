import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { portfolioConfig, Project } from '../data/portfolioData';
import {
  ArrowUpRight,
  ExternalLink,
  X,
  ShieldAlert,
  Sparkles,
  Layers,
  Bell,
  Cpu,
  ChevronLeft,
  ChevronRight,
  Compass,
  CheckCircle2,
} from 'lucide-react';
import { useSlideReveal } from '../hooks/useSlideReveal';

const GithubIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

const ProjectWireframePreview: React.FC<{ project: Project }> = ({ project }) => (
  <div className="w-full h-full flex flex-col justify-between p-5 sm:p-6 bg-gradient-to-br from-[#19090B] via-[#101010] to-[#0B0B0B] relative overflow-hidden">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-20"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(245,242,237,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,242,237,0.08) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
      }}
    />
    <div className="relative z-10 flex items-center justify-between border-b border-[#F5F2ED]/10 pb-3">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-[#E03A4E]" />
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#E03A4E]">
          {project.category}
        </span>
      </div>
      <span className="font-mono text-[10px] uppercase tracking-widest text-[#F5F2ED]/50">
        {project.number} · PWA WORKSPACE
      </span>
    </div>

    <div className="relative z-10 grid grid-cols-3 gap-2.5 my-3">
      <div className="rounded-lg border border-[#8B0D1A]/35 bg-[#150A0C]/80 p-2.5">
        <Sparkles className="w-3.5 h-3.5 text-[#E03A4E] mb-1.5" />
        <span className="font-mono text-[9px] uppercase tracking-wider text-[#F5F2ED]/85 block">
          AI Workflows
        </span>
      </div>
      <div className="rounded-lg border border-[#F5F2ED]/10 bg-[#141414]/80 p-2.5">
        <Layers className="w-3.5 h-3.5 text-[#E03A4E] mb-1.5" />
        <span className="font-mono text-[9px] uppercase tracking-wider text-[#F5F2ED]/85 block">
          Installable PWA
        </span>
      </div>
      <div className="rounded-lg border border-[#F5F2ED]/10 bg-[#141414]/80 p-2.5">
        <Bell className="w-3.5 h-3.5 text-[#E03A4E] mb-1.5" />
        <span className="font-mono text-[9px] uppercase tracking-wider text-[#F5F2ED]/85 block">
          Web Notify
        </span>
      </div>
    </div>

    <div className="relative z-10">
      <p className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#F5F2ED] leading-none">
        {project.title}
      </p>
      <p className="font-mono text-[11px] text-[#F5F2ED]/65 mt-1.5 line-clamp-1">
        {project.tagline}
      </p>
    </div>
  </div>
);

interface ProjectModalProps {
  project: Project;
  brokenImage: boolean;
  onMarkBroken: (id: string) => void;
  onClose: () => void;
}

const ProjectDetailModal: React.FC<ProjectModalProps> = ({
  project,
  brokenImage,
  onMarkBroken,
  onClose,
}) => {
  const steps = project.walkthrough ?? [];
  const [stepIdx, setStepIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<'walkthrough' | 'preview'>(
    steps.length > 0 ? 'walkthrough' : 'preview'
  );
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setStepIdx(0);
    setActiveTab(steps.length > 0 ? 'walkthrough' : 'preview');
  }, [project.id, steps.length]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (steps.length > 0 && activeTab === 'walkthrough') {
        if (e.key === 'ArrowRight') {
          setStepIdx((prev) => Math.min(prev + 1, steps.length - 1));
          return;
        }
        if (e.key === 'ArrowLeft') {
          setStepIdx((prev) => Math.max(prev - 1, 0));
          return;
        }
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'button:not(:disabled), [href], [tabindex]:not([tabindex="-1"])'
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
  }, [onClose, steps.length, activeTab]);

  const activeStep = steps[stepIdx];

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} interactive details`}
      className="fixed inset-0 z-[1050] flex items-start justify-center overflow-y-auto p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className="relative w-full max-w-4xl my-auto rounded-2xl border border-[#8B0D1A]/50 bg-[#111] p-5 sm:p-7 shadow-[0_25px_60px_rgba(0,0,0,0.9)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-[#1C1C1C] hover:bg-[#8B0D1A] text-[#F5F2ED] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
          aria-label="Close project modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-wrap items-center justify-between gap-3 pr-12 mb-3">
          <div className="flex items-center gap-3">
            <span className="font-display font-black text-3xl text-[#E03A4E]">
              {project.number}
            </span>
            <span className="font-mono text-xs uppercase tracking-widest text-[#E03A4E]">
              {project.type}
            </span>
          </div>

          {steps.length > 0 && (
            <div className="inline-flex items-center p-1 rounded-full border border-[#F5F2ED]/15 bg-[#0B0B0B]">
              <button
                type="button"
                onClick={() => setActiveTab('walkthrough')}
                className={`px-3.5 py-1 rounded-full font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                  activeTab === 'walkthrough'
                    ? 'bg-[#8B0D1A] text-[#F5F2ED] font-semibold'
                    : 'text-[#F5F2ED]/65 hover:text-[#F5F2ED]'
                }`}
              >
                Module Tour ({steps.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('preview')}
                className={`px-3.5 py-1 rounded-full font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                  activeTab === 'preview'
                    ? 'bg-[#8B0D1A] text-[#F5F2ED] font-semibold'
                    : 'text-[#F5F2ED]/65 hover:text-[#F5F2ED]'
                }`}
              >
                Full Screenshot
              </button>
            </div>
          )}
        </div>

        <h3 className="font-display font-black text-3xl sm:text-4xl text-[#F5F2ED] uppercase tracking-tight mb-1.5">
          {project.title}
        </h3>
        <p className="text-sm text-[#F5F2ED]/75 mb-5 leading-relaxed">{project.tagline}</p>

        {/* Interactive Walkthrough Explorer */}
        {steps.length > 0 && activeTab === 'walkthrough' && activeStep ? (
          <div className="mb-6 rounded-2xl border border-[#8B0D1A]/35 bg-[#0B0B0B] overflow-hidden">
            {/* Top Workspace Chrome */}
            <div className="px-4 py-2.5 border-b border-[#F5F2ED]/10 bg-[#151515] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#8B0D1A]" />
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#F5F2ED]/85">
                  Interactive Walkthrough · {activeStep.module}
                </span>
              </div>
              <span className="font-mono text-[11px] text-[#E03A4E] uppercase tracking-widest">
                {String(stepIdx + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Sidebar Module Switcher */}
              <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-[#F5F2ED]/10 p-3 space-y-1.5 bg-[#0E0E0E]">
                <span className="px-2.5 py-1 block font-mono text-[10px] uppercase tracking-widest text-[#F5F2ED]/45">
                  Workspace Modules
                </span>
                {steps.map((step, idx) => {
                  const isActive = idx === stepIdx;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setStepIdx(idx)}
                      className={`w-full text-left px-3 py-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                        isActive
                          ? 'bg-[#8B0D1A]/20 border-[#8B0D1A] text-[#F5F2ED]'
                          : 'bg-transparent border-transparent hover:border-[#F5F2ED]/10 text-[#F5F2ED]/65 hover:text-[#F5F2ED]'
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#E03A4E] block">
                          0{idx + 1} · {step.category}
                        </span>
                        <span className="text-xs font-semibold block truncate">
                          {step.module}
                        </span>
                      </div>
                      <ChevronRight
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isActive ? 'text-[#E03A4E]' : 'text-[#F5F2ED]/30'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Active Module Stage */}
              <div className="md:col-span-8 p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Compass className="w-4 h-4 text-[#E03A4E]" />
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[#E03A4E]">
                      {activeStep.category}
                    </span>
                  </div>

                  <h4 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-[#F5F2ED] mb-2.5">
                    {activeStep.title}
                  </h4>

                  <p className="text-sm text-[#F5F2ED]/85 leading-relaxed mb-5">
                    {activeStep.description}
                  </p>

                  {/* Module Highlights */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-5">
                    {activeStep.highlights.map((h) => (
                      <div
                        key={h}
                        className="rounded-xl border border-[#F5F2ED]/10 bg-[#141414] px-3 py-2.5 flex items-center gap-2"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#E03A4E] shrink-0" />
                        <span className="font-mono text-[11px] text-[#F5F2ED]/90 leading-snug">
                          {h}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Workflow Path */}
                  <div className="rounded-xl border border-[#8B0D1A]/30 bg-[#160A0C]/70 px-4 py-3 mb-5">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#E03A4E] block mb-1">
                      Workflow Flow
                    </span>
                    <p className="font-mono text-xs text-[#F5F2ED]/85">{activeStep.workflow}</p>
                  </div>
                </div>

                {/* Step Controls */}
                <div className="flex items-center justify-between pt-3 border-t border-[#F5F2ED]/10">
                  <button
                    type="button"
                    onClick={() => setStepIdx((i) => Math.max(i - 1, 0))}
                    disabled={stepIdx === 0}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[#F5F2ED]/15 bg-[#151515] font-mono text-xs uppercase tracking-wider text-[#F5F2ED] hover:border-[#8B0D1A] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    Prev Module
                  </button>

                  <div className="flex items-center gap-1.5">
                    {steps.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setStepIdx(idx)}
                        aria-label={`Jump to ${s.module}`}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          idx === stepIdx ? 'w-5 bg-[#E03A4E]' : 'w-1.5 bg-[#F5F2ED]/25'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setStepIdx((i) => Math.min(i + 1, steps.length - 1))}
                    disabled={stepIdx === steps.length - 1}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[#F5F2ED]/15 bg-[#151515] font-mono text-xs uppercase tracking-wider text-[#F5F2ED] hover:border-[#8B0D1A] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                  >
                    Next Module
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="relative rounded-xl overflow-hidden border border-[#F5F2ED]/10 mb-6 aspect-video bg-[#0B0B0B]">
            {project.image && !brokenImage ? (
              <img
                src={project.image}
                alt={project.title}
                onError={() => onMarkBroken(project.id)}
                className="w-full h-full object-contain"
              />
            ) : (
              <ProjectWireframePreview project={project} />
            )}
          </div>
        )}

        {project.architectureBreakdown && (
          <div className="mb-6 p-5 rounded-xl border border-[#8B0D1A]/40 bg-[#1A0A0D]/50">
            <div className="flex items-center gap-2 text-sm font-mono uppercase tracking-wider text-[#E03A4E] font-bold mb-4">
              <ShieldAlert className="w-4 h-4 text-[#E03A4E]" />
              <span>Architecture &amp; Reliability Breakdown</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
              <div className="p-3 rounded-lg bg-[#0B0B0B]/60 border border-[#F5F2ED]/10">
                <span className="text-[10px] font-mono text-[#E03A4E] uppercase tracking-wider block mb-1">
                  Role Architecture
                </span>
                <ul className="text-xs text-[#F5F2ED]/80 space-y-1">
                  {project.architectureBreakdown.roles.map((r, i) => (
                    <li key={i}>• {r}</li>
                  ))}
                </ul>
              </div>
              <div className="p-3 rounded-lg bg-[#0B0B0B]/60 border border-[#F5F2ED]/10 sm:col-span-2">
                <span className="text-[10px] font-mono text-[#E03A4E] uppercase tracking-wider block mb-1">
                  LLM Retry &amp; Deterministic Fallback
                </span>
                <p className="text-xs text-[#F5F2ED]/80 leading-relaxed">
                  {project.architectureBreakdown.llmLogic}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="mb-5">
          <h4 className="font-mono text-xs uppercase tracking-widest text-[#F5F2ED]/55 mb-2.5">
            Key Features
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {project.bullets.map((b, i) => (
              <div
                key={i}
                className="flex items-start gap-2 rounded-xl border border-[#F5F2ED]/10 bg-[#0B0B0B]/70 p-3 text-xs text-[#F5F2ED]/85 leading-relaxed"
              >
                <span className="text-[#E03A4E] font-bold">•</span>
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#F5F2ED]/10">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full border border-[#F5F2ED]/15 text-[#F5F2ED]/75 bg-[#0B0B0B]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#F5F2ED]/25 hover:border-[#8B0D1A] text-[#F5F2ED] text-xs font-mono uppercase tracking-wider hover:bg-[#8B0D1A]/10 transition-all"
              >
                <GithubIcon className="w-4 h-4" />
                <span>View on GitHub</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#8B0D1A] hover:bg-[#A8111F] text-[#F5F2ED] text-xs font-mono uppercase tracking-wider font-semibold transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Launch Live Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const markImageBroken = (id: string) => {
    setBrokenImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  const { projects, upcomingProject } = portfolioConfig;
  const featuredProject = projects[0];
  const extraProjects = projects.slice(1);

  const slide1Ref = useRef<HTMLElement>(null);
  const active1 = useSlideReveal(slide1Ref);

  return (
    <>
      <section
        id="work"
        ref={slide1Ref}
        data-slide=""
        data-active={active1}
        className="slide-section relative z-10 w-full py-10 lg:!h-auto lg:!overflow-visible lg:py-12 px-6 sm:px-8 lg:px-12 bg-transparent"
      >
        <div className="max-w-7xl mx-auto w-full">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 pb-4 border-b border-[#F5F2ED]/10">
            <div>
              <span
                data-reveal=""
                style={{ '--i': 0 } as React.CSSProperties}
                className="font-mono text-xs uppercase tracking-widest text-[#E03A4E] font-semibold block mb-1.5"
              >
                01. SELECTED WORKS
              </span>
              <h2
                data-reveal=""
                style={{ '--i': 1 } as React.CSSProperties}
                className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight uppercase text-[#F5F2ED] leading-none"
              >
                PROJECTS
              </h2>
            </div>
            <p
              data-reveal=""
              style={{ '--i': 2 } as React.CSSProperties}
              className="font-mono text-xs text-[#F5F2ED]/55 max-w-sm sm:text-right uppercase tracking-wider mt-3 sm:mt-0"
            >
              AI-powered workspaces &amp; active builds
            </p>
          </div>

          {/* 1. Featured Flagship Card: Pushkar Career OS */}
          {featuredProject && (
            <div data-reveal="" style={{ '--i': 3 } as React.CSSProperties} className="mb-6">
              <article
                onClick={() => setSelectedProject(featuredProject)}
                className="group relative rounded-2xl border border-[#F5F2ED]/10 bg-[#121212]/85 hover:border-[#8B0D1A] transition-all duration-300 hover:-translate-y-1 p-5 sm:p-6 cursor-pointer overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_40px_rgba(139,13,26,0.22)]"
              >
                {/* Top Bar */}
                <div className="flex items-center justify-between mb-5 pb-3.5 border-b border-[#F5F2ED]/10">
                  <div className="flex items-center gap-3">
                    <span className="font-display font-black text-3xl sm:text-4xl text-[#E03A4E]">
                      {featuredProject.number}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-[#8B0D1A]/20 text-[#E03A4E] border border-[#8B0D1A]/40 whitespace-nowrap">
                      FEATURED PROJECT
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#F5F2ED]/65 group-hover:text-[#F5F2ED] transition-colors">
                    <span className="hidden sm:inline uppercase tracking-wider">Module Tour</span>
                    <ArrowUpRight className="w-5 h-5 text-[#E03A4E] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                  </div>
                </div>

                {/* Content & Preview Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
                  {/* Left Details (7 cols) */}
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#F5F2ED] uppercase tracking-tight mb-1.5">
                        {featuredProject.title}
                      </h3>
                      <p className="font-mono text-xs uppercase tracking-widest text-[#E03A4E] mb-3.5">
                        {featuredProject.type}
                      </p>
                      <p className="text-sm sm:text-base text-[#F5F2ED]/80 leading-relaxed mb-4">
                        {featuredProject.summary}
                      </p>

                      {/* Key Features */}
                      <div className="flex flex-col gap-2 mb-5">
                        {featuredProject.bullets.map((bullet, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F5F2ED]/75 leading-relaxed"
                          >
                            <span className="text-[#E03A4E] font-bold mt-0.5">•</span>
                            <span>{bullet}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Technologies & Links */}
                    <div>
                      <div className="flex flex-wrap gap-2 mb-5">
                        {featuredProject.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full border border-[#F5F2ED]/15 text-[#F5F2ED]/80 bg-[#0B0B0B]/60"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div
                        className="flex flex-wrap items-center gap-3 pt-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedProject(featuredProject)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#8B0D1A] hover:bg-[#A8111F] text-[#F5F2ED] text-xs font-mono uppercase tracking-wider font-semibold transition-all shadow-[0_4px_20px_rgba(139,13,26,0.35)] whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
                        >
                          <Compass className="w-4 h-4" />
                          <span>Interactive Walkthrough</span>
                        </button>

                        {featuredProject.githubUrl && (
                          <a
                            href={featuredProject.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#F5F2ED]/20 hover:border-[#8B0D1A] text-[#F5F2ED] text-xs font-mono uppercase tracking-wider hover:bg-[#8B0D1A]/15 transition-all whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E]"
                          >
                            <GithubIcon className="w-4 h-4" />
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Preview (5 cols) */}
                  <div className="lg:col-span-5 relative rounded-xl overflow-hidden border border-[#F5F2ED]/10 group-hover:border-[#8B0D1A]/50 transition-colors shadow-2xl bg-[#0B0B0B] aspect-video">
                    {featuredProject.image && !brokenImages[featuredProject.id] ? (
                      <picture>
                        {featuredProject.imageWebp && (
                          <source srcSet={featuredProject.imageWebp} type="image/webp" />
                        )}
                        <img
                          src={featuredProject.image}
                          alt={`${featuredProject.title} preview`}
                          width={1280}
                          height={720}
                          onError={() => markImageBroken(featuredProject.id)}
                          className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-500"
                          loading="lazy"
                        />
                      </picture>
                    ) : (
                      <ProjectWireframePreview project={featuredProject} />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/50 via-transparent to-transparent pointer-events-none" />
                  </div>
                </div>
              </article>
            </div>
          )}

          {/* Extra future projects */}
          {extraProjects.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {extraProjects.map((project, pIdx) => (
                <div
                  key={project.id}
                  data-reveal=""
                  style={{ '--i': pIdx + 4 } as React.CSSProperties}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  className="group relative rounded-2xl border border-[#F5F2ED]/10 bg-[#121212]/80 hover:border-[#8B0D1A] transition-all duration-300 hover:-translate-y-1 p-5 sm:p-6 flex flex-col justify-between cursor-pointer overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#F5F2ED]/10">
                      <span className="font-display font-black text-2xl sm:text-3xl text-[#E03A4E]">
                        {project.number}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#E03A4E]" />
                    </div>
                    <h3 className="font-display font-bold text-2xl text-[#F5F2ED] uppercase tracking-tight mb-1">
                      {project.title}
                    </h3>
                    <p className="font-mono text-xs uppercase tracking-widest text-[#E03A4E] mb-3">
                      {project.type}
                    </p>
                    <p className="text-xs sm:text-sm text-[#F5F2ED]/75 leading-relaxed mb-4">
                      {project.summary}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5" onClick={(e) => e.stopPropagation()}>
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#F5F2ED]/20 hover:border-[#8B0D1A] text-[#F5F2ED] text-xs font-mono uppercase tracking-wider"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 2. Dedicated Placeholder Card: Coming Soon — Currently Building */}
          <div data-reveal="" style={{ '--i': 4 } as React.CSSProperties}>
            <div className="group relative rounded-2xl border border-dashed border-[#8B0D1A]/45 bg-[#111]/80 hover:border-[#E03A4E]/70 transition-all duration-300 p-5 sm:p-6 overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.45)]">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3.5 border-b border-[#F5F2ED]/10">
                <div className="flex items-center gap-3">
                  <span className="font-display font-black text-3xl sm:text-4xl text-[#8B0D1A]">
                    {upcomingProject.number}
                  </span>
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-[#8B0D1A]/20 text-[#E03A4E] border border-[#8B0D1A]/45 whitespace-nowrap">
                    <span className="w-2 h-2 rounded-full bg-[#E03A4E] animate-pulse" />
                    {upcomingProject.badge}
                  </span>
                </div>

                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#F5F2ED]/70">
                  <Cpu className="w-3.5 h-3.5 text-[#E03A4E]" />
                  <span>{upcomingProject.statusLabel}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7">
                  <h3 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#F5F2ED] uppercase tracking-tight mb-2">
                    {upcomingProject.title}
                  </h3>
                  <p className="font-mono text-xs uppercase tracking-widest text-[#E03A4E] mb-3">
                    {upcomingProject.subtitle}
                  </p>
                  <p className="text-sm sm:text-base text-[#F5F2ED]/80 leading-relaxed mb-4">
                    {upcomingProject.message}
                  </p>

                  <div className="max-w-md">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#F5F2ED]/50 mb-1.5">
                      <span>Build Pipeline Active</span>
                      <span className="text-[#E03A4E]">Stay Tuned</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#1C1C1C] overflow-hidden border border-[#F5F2ED]/10">
                      <div className="h-full w-2/5 rounded-full bg-gradient-to-r from-[#8B0D1A] via-[#E03A4E] to-[#8B0D1A] animate-pulse" />
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 relative rounded-xl overflow-hidden border border-[#F5F2ED]/10 bg-[#0B0B0B] aspect-[16/9] flex items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-65 blur-[10px] scale-110"
                    style={{
                      background:
                        'radial-gradient(circle at 30% 35%, rgba(224,58,78,0.45) 0%, transparent 50%), radial-gradient(circle at 75% 70%, rgba(139,13,26,0.5) 0%, transparent 52%), repeating-linear-gradient(135deg, rgba(245,242,237,0.06) 0px, rgba(245,242,237,0.06) 1px, transparent 1px, transparent 22px)',
                    }}
                  />
                  <div className="relative z-10 px-5 py-3 rounded-xl border border-[#F5F2ED]/15 bg-[#0B0B0B]/75 backdrop-blur-md text-center">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E03A4E] block">
                      {upcomingProject.badge}
                    </span>
                    <span className="font-display font-bold text-xl uppercase tracking-tight text-[#F5F2ED]">
                      In Active Development
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          brokenImage={Boolean(brokenImages[selectedProject.id])}
          onMarkBroken={markImageBroken}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
};
