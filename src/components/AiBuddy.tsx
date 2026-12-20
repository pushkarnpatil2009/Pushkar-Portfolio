import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { MessageCircle, X, Send, Trash2 } from 'lucide-react';
import { getBuddyReply } from '../lib/buddy';
import { portfolioConfig } from '../data/portfolioData';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
}

interface AiBuddyProps {
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const SUGGESTION_CHIPS = portfolioConfig.aiBuddyKnowledge.suggestedQuestions;

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  sender: 'bot',
  text: "Hi! I'm Pushkar's AI Buddy. Ask me anything about Pushkar Career OS, his education scores, skills, 27 certificates, or internship readiness.",
};

// Safely renders line breaks, bullets, URLs, and emails as interactive React links without HTML injection
const renderRichText = (text: string): React.ReactNode => {
  const tokenRegex = /(https?:\/\/[^\s)]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
  const lines = text.split('\n');

  return (
    <div className="space-y-1.5">
      {lines.map((line, lineIdx) => {
        if (!line.trim()) return null;
        const parts = line.split(tokenRegex);
        return (
          <p key={lineIdx} className="leading-relaxed">
            {parts.map((part, partIdx) => {
              if (/^https?:\/\//.test(part)) {
                return (
                  <a
                    key={partIdx}
                    href={part}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E03A4E] hover:text-[#F5F2ED] underline underline-offset-2 break-all"
                  >
                    {part.replace(/^https?:\/\//, '')}
                  </a>
                );
              }
              if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(part)) {
                return (
                  <a
                    key={partIdx}
                    href={`mailto:${part}`}
                    className="text-[#E03A4E] hover:text-[#F5F2ED] underline underline-offset-2"
                  >
                    {part}
                  </a>
                );
              }
              return <React.Fragment key={partIdx}>{part}</React.Fragment>;
            })}
          </p>
        );
      })}
    </div>
  );
};

export const AiBuddy: React.FC<AiBuddyProps> = ({ isOpen, onOpenChange }) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = isOpen ?? internalOpen;
  const setOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    const resolved = typeof next === 'function' ? next(open) : next;
    if (isOpen === undefined) {
      setInternalOpen(resolved);
    }
    onOpenChange?.(resolved);
  };

  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isOpen === undefined) setInternalOpen(false);
        onOpenChange?.(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, isOpen, onOpenChange]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  const sendQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || typing) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    let replyText = '';
    const useLlm = import.meta.env.VITE_BUDDY_LLM === 'true';

    if (useLlm) {
      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question: trimmed }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data?.reply) replyText = data.reply;
        }
      } catch {
        // Fallback to local buddy
      }
    }

    if (!replyText) {
      await new Promise((r) => setTimeout(r, reducedMotion ? 0 : 420));
      replyText = getBuddyReply(trimmed);
    }

    const botMsg: ChatMessage = {
      id: `b-${Date.now()}`,
      sender: 'bot',
      text: replyText,
    };
    setMessages((prev) => [...prev, botMsg]);
    setTyping(false);
  };

  return createPortal(
    <>
      <style>{`
        @keyframes buddyRingSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes buddyMsgIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Floating Button + Circular "ASK HERE" Ring */}
      <div className="fixed bottom-5 right-5 z-[900] w-12 h-12 flex items-center justify-center">
        {!open && (
          <svg
            aria-hidden="true"
            viewBox="0 0 104 104"
            className="pointer-events-none absolute w-[104px] h-[104px]"
            style={{
              animation: reducedMotion ? 'none' : 'buddyRingSpin 14s linear infinite',
            }}
          >
            <defs>
              <path
                id="buddy-ring-path"
                d="M 52, 52 m -34, 0 a 34,34 0 1,1 68,0 a 34,34 0 1,1 -68,0"
              />
            </defs>
            <text
              fill="#F5F2ED"
              fillOpacity="0.85"
              fontSize="11"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
              letterSpacing="0.18em"
            >
              <textPath href="#buddy-ring-path" startOffset="0%">
                ASK HERE <tspan fill="#E03A4E">•</tspan> ASK HERE <tspan fill="#E03A4E">•</tspan>{' '}
              </textPath>
            </text>
          </svg>
        )}

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label="Ask Pushkar's AI Buddy"
          className="relative w-12 h-12 rounded-full bg-[#8B0D1A] hover:bg-[#A8111F] text-[#F5F2ED] flex items-center justify-center shadow-[0_0_24px_rgba(139,13,26,0.65)] transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A4E] cursor-pointer"
        >
          {open ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
        </button>
      </div>

      {/* Chat Panel */}
      {open && (
        <div
          role="dialog"
          aria-label="Pushkar's AI Buddy"
          onWheel={(e) => e.stopPropagation()}
          className="fixed bottom-20 right-3 sm:right-5 z-[900] w-[calc(100vw-24px)] sm:w-[390px] max-h-[75dvh] rounded-2xl bg-[#101010] border border-[#F5F2ED]/15 shadow-[0_24px_60px_rgba(0,0,0,0.88)] flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="px-4 py-3 border-b border-[#F5F2ED]/10 flex items-center justify-between bg-[#141414]">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#E03A4E]" />
              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-[#F5F2ED] font-semibold">
                  Pushkar&apos;s AI Buddy
                </h3>
                <span className="font-mono text-[10px] text-[#F5F2ED]/50 uppercase tracking-wider">
                  Verified Portfolio Assistant
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setMessages([INITIAL_MESSAGE])}
                aria-label="Clear chat"
                className="px-2 py-1 rounded text-[10px] font-mono uppercase tracking-wider text-[#F5F2ED]/60 hover:text-[#F5F2ED] flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3 h-3" />
                Clear
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI Buddy"
                className="w-7 h-7 rounded-full flex items-center justify-center text-[#F5F2ED]/70 hover:text-[#F5F2ED] hover:bg-[#F5F2ED]/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            aria-live="polite"
            className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[220px]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                style={{
                  animation: reducedMotion ? 'none' : 'buddyMsgIn 220ms ease-out both',
                }}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed break-words ${
                    msg.sender === 'user'
                      ? 'bg-[#8B0D1A] text-[#F5F2ED]'
                      : 'bg-[#1A1A1A] text-[#F5F2ED]/90 border border-[#F5F2ED]/10'
                  }`}
                >
                  {msg.sender === 'bot' ? renderRichText(msg.text) : msg.text}
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex justify-start">
                <div className="bg-[#1A1A1A] border border-[#F5F2ED]/10 rounded-xl px-4 py-2.5 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F5F2ED]/60 animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F5F2ED]/60 animate-bounce [animation-delay:150ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F5F2ED]/60 animate-bounce [animation-delay:300ms]" />
                </div>
              </div>
            )}
          </div>

          {/* Quick Questions */}
          <div className="px-3 py-2 border-t border-[#F5F2ED]/10 flex flex-wrap gap-1.5 bg-[#0D0D0D]">
            {SUGGESTION_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => sendQuestion(chip)}
                className="font-mono text-[10px] px-2.5 py-1 rounded-full border border-[#F5F2ED]/15 text-[#F5F2ED]/80 hover:border-[#8B0D1A] hover:text-[#F5F2ED] hover:bg-[#8B0D1A]/15 transition-colors cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuestion(input);
            }}
            className="p-3 border-t border-[#F5F2ED]/10 flex items-center gap-2 bg-[#141414]"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Career OS, education, skills..."
              maxLength={500}
              className="flex-1 rounded-lg bg-[#0B0B0B] border border-[#F5F2ED]/10 px-3 py-2 text-base sm:text-xs text-[#F5F2ED] placeholder:text-[#F5F2ED]/35 focus:outline-none focus:border-[#8B0D1A]"
            />
            <button
              type="submit"
              disabled={!input.trim() || typing}
              aria-label="Send question"
              className="px-3 py-2 rounded-lg bg-[#8B0D1A] hover:bg-[#A8111F] disabled:opacity-40 text-[#F5F2ED] font-mono text-[11px] uppercase tracking-wider flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              SEND
              <Send className="w-3 h-3" />
            </button>
          </form>
        </div>
      )}
    </>,
    document.body
  );
};
