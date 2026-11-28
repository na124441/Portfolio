import React from 'react';
import { cn } from '@/lib/utils';

export interface MetricCardProps {
  label: string;
  value: string;
  subtext?: string;
  highlight?: boolean;
  className?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  subtext,
  highlight = false,
  className,
}) => {
  return (
    <div
      className={cn(
        'p-5 transition-colors duration-200 bg-bg-2 border relative overflow-hidden group',
        highlight
          ? 'border-accent-line hover:border-accent'
          : 'border-line hover:border-line-strong',
        className
      )}
    >
      {highlight && (
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-accent" aria-hidden="true" />
      )}
      <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-fg-muted mb-2.5 flex items-center justify-between gap-2">
        <span>{label}</span>
        {highlight && (
          <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
        )}
      </div>
      <div
        className={cn(
          'font-mono text-2xl sm:text-3xl font-bold tracking-tight tabular-nums',
          highlight ? 'text-accent' : 'text-fg'
        )}
      >
        {value}
      </div>
      {subtext && (
        <div className="text-[11px] text-fg-soft font-mono mt-2.5 flex items-center gap-1.5">
          <span className="w-1 h-1 bg-accent/60 inline-block shrink-0" aria-hidden="true" />
          <span>{subtext}</span>
        </div>
      )}
    </div>
  );
};
