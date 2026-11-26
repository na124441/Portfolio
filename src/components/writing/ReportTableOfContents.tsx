'use client';

import React, { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

export interface TocItem {
  id: string;
  number: string;
  label: string;
}

export function ReportTableOfContents({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? '');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-20% 0px -65% 0px',
        threshold: 0.05,
      }
    );

    for (const item of items) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="Table of Contents" className="space-y-3">
      <div className="flex items-center justify-between border-b border-line pb-2">
        <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
          Report Index
        </span>
        <span className="font-mono text-[10px] text-fg-muted">
          {items.length} Sections
        </span>
      </div>
      <ul className="space-y-1">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={cn(
                  'group flex items-start gap-2.5 px-2.5 py-2 border-l-2 text-xs transition-colors',
                  isActive
                    ? 'border-accent bg-accent-soft/60 text-fg font-medium'
                    : 'border-transparent text-fg-soft hover:text-fg hover:border-line-strong'
                )}
              >
                <span
                  className={cn(
                    'font-mono text-[10px] mt-0.5 shrink-0',
                    isActive ? 'text-accent' : 'text-fg-muted group-hover:text-accent'
                  )}
                >
                  {item.number}
                </span>
                <span className="leading-snug">{item.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
