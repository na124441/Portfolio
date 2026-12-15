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
        'pt-4 pb-3 border-t transition-colors duration-200 relative group',
        highlight ? 'border-accent' : 'border-line hover:border-line-strong',
        className
      )}
    >
      <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-fg-muted mb-2 flex items-center justify-between gap-2">
        <span>{label}</span>
        {highlight && (
          <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
        )}
      </div>
      <div
        className={cn(
          'font-display text-2xl sm:text-3xl font-bold tracking-tight tabular-nums',
          highlight ? 'text-accent' : 'text-fg'
        )}
      >
        {value}
      </div>
      {subtext && (
        <div className="text-[11px] text-fg-soft font-sans mt-1.5 leading-snug">
          {subtext}
        </div>
      )}
    </div>
  );
};
