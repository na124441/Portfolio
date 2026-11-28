import React from 'react';
import { cn } from '@/lib/utils';

export interface SectionHeaderProps {
  number?: string;
  title: string;
  subtitle?: string;
  tag?: string;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  number,
  title,
  subtitle,
  tag,
  className,
}) => {
  return (
    <header className={cn('mb-10 sm:mb-14', className)}>
      <div className="flex items-center gap-3 mb-4">
        {number && (
          <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-accent px-2 py-0.5 border border-accent-line bg-accent-soft tabular-nums">
            {number}
          </span>
        )}
        {tag && (
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
            {tag}
          </span>
        )}
        <div className="h-px flex-1 bg-line" aria-hidden="true" />
      </div>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-[-0.03em] leading-[1.08] text-fg">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3.5 text-sm sm:text-base text-fg-soft max-w-2xl font-sans leading-relaxed">
          {subtitle}
        </p>
      )}
    </header>
  );
};
