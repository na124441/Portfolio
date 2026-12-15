import React from 'react';
import { cn } from '@/lib/utils';

export interface SectionHeaderProps {
  number?: string;
  title: string;
  italicAccent?: string;
  subtitle?: string;
  tag?: string;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  number,
  title,
  italicAccent,
  subtitle,
  tag,
  className,
}) => {
  const cleanTag = tag ? tag.replace(/\s*\/\/\s*/g, ' — ') : undefined;

  return (
    <header className={cn('mb-12 sm:mb-16', className)}>
      <div className="flex items-center gap-3.5 pb-4 mb-6 border-b border-line">
        {number && (
          <span className="font-serif italic text-lg sm:text-xl leading-none text-accent tabular-nums">
            {number}
          </span>
        )}
        {number && cleanTag && (
          <span className="h-3 w-px bg-line-strong" aria-hidden="true" />
        )}
        {cleanTag && (
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-fg-muted">
            {cleanTag}
          </span>
        )}
      </div>

      <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-[-0.035em] leading-[1.03] text-fg">
        {title}
        {italicAccent && (
          <>
            {' '}
            <span className="font-serif italic font-normal text-gilded tracking-[-0.01em]">
              {italicAccent}
            </span>
          </>
        )}
      </h2>

      {subtitle && (
        <p className="mt-4 text-sm sm:text-base text-fg-soft max-w-2xl font-sans leading-relaxed">
          {subtitle}
        </p>
      )}
    </header>
  );
};
