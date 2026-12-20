import React from 'react';

interface SectionHeaderProps {
  label: string;
  title: string;
  caption: string;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  label,
  title,
  caption,
  className = '',
}) => {
  return (
    <div className={`mb-8 ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4">
        <div>
          <span
            data-reveal=""
            style={{ '--i': 0 } as React.CSSProperties}
            className="font-mono text-xs uppercase tracking-widest text-[#E03A4E] font-semibold block mb-2"
          >
            {label}
          </span>
          <h2
            data-reveal=""
            style={{ '--i': 1 } as React.CSSProperties}
            className="font-display font-black text-5xl sm:text-6xl lg:text-7xl tracking-tight uppercase text-[#F5F2ED] leading-none"
          >
            {title}
          </h2>
        </div>
        <p
          data-reveal=""
          style={{ '--i': 2 } as React.CSSProperties}
          className="font-mono text-xs text-[#F5F2ED]/50 sm:text-right mt-4 sm:mt-0 uppercase tracking-wider sm:whitespace-nowrap"
        >
          {caption}
        </p>
      </div>
      <div
        data-reveal-line=""
        className="w-full h-px bg-[#F5F2ED]/10"
      />
    </div>
  );
};
