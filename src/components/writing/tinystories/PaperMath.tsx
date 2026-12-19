'use client';

import React, { useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { cn } from '@/lib/utils';

export interface PaperMathProps {
  math: string;
  label?: string;
  title?: string;
  caption?: string;
  inline?: boolean;
  className?: string;
}

export function PaperMath({
  math,
  label,
  title,
  caption,
  inline = false,
  className,
}: PaperMathProps) {
  const renderedHtml = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: !inline,
        throwOnError: false,
      });
    } catch {
      return math;
    }
  }, [math, inline]);

  if (inline) {
    return (
      <span
        className={cn(
          'inline-block align-middle text-fg [&_.katex]:text-[0.95em]',
          className
        )}
        dangerouslySetInnerHTML={{ __html: renderedHtml }}
      />
    );
  }

  return (
    <div
      className={cn(
        'my-6 border border-line bg-bg-2/80 p-4 sm:p-5 corner-brackets min-w-0 max-w-full overflow-hidden',
        className
      )}
    >
      {(title || label) && (
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-3 border-b border-line font-mono text-[10px] uppercase tracking-[0.18em]">
          <span className="text-accent flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-accent inline-block" aria-hidden="true" />
            {title ?? 'Equation'}
          </span>
          {label && <span className="text-fg-muted tabular-nums">[{label}]</span>}
        </div>
      )}
      <div
        className="w-full overflow-x-auto py-2 text-center text-fg [&_.katex-display]:my-1 [&_.katex]:text-[0.96rem] sm:[&_.katex]:text-[1.06rem] bl-scrollbar"
        dangerouslySetInnerHTML={{ __html: renderedHtml }}
      />
      {caption && (
        <p className="mt-3 pt-2.5 border-t border-line/70 font-sans text-xs text-fg-soft leading-relaxed text-center">
          {caption}
        </p>
      )}
    </div>
  );
}
