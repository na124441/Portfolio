'use client';

import React, { useEffect, useState } from 'react';
import { Maximize2, X, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface FigurePlateProps {
  src: string;
  alt: string;
  figureNumber: string;
  title: string;
  caption: string;
  className?: string;
}

export function FigurePlate({
  src,
  alt,
  figureNumber,
  title,
  caption,
  className,
}: FigurePlateProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <figure
        className={cn(
          'my-8 border border-line bg-bg-2/80 overflow-hidden corner-brackets',
          className
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 border-b border-line bg-surface/50">
          <div className="min-w-0">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent block">
              {figureNumber}
            </span>
            <h4 className="font-display text-sm sm:text-base font-semibold text-fg truncate">
              {title}
            </h4>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-soft hover:text-accent border border-line hover:border-accent-line px-2.5 py-1.5 rounded-[2px] transition-colors cursor-pointer shrink-0"
            aria-label={`Zoom ${figureNumber}: ${title}`}
          >
            <Maximize2 className="w-3 h-3" />
            Zoom
          </button>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="group relative block w-full bg-[#F8FAFC] p-2 sm:p-3 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset"
          aria-label={`Open full-screen view of ${figureNumber}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="w-full h-auto block mx-auto"
          />
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider bg-bg/90 text-fg border border-line-strong px-2 py-1 rounded-[2px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            <Maximize2 className="w-3 h-3 text-accent" />
            Click to enlarge
          </span>
        </button>

        <figcaption className="px-4 sm:px-5 py-3.5 border-t border-line font-sans text-xs sm:text-[13px] text-fg-soft leading-relaxed">
          <span className="font-mono text-[11px] font-semibold text-fg mr-1.5">
            {figureNumber}.
          </span>
          {caption}
        </figcaption>
      </figure>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-bg/92 backdrop-blur-md p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${figureNumber}: ${title}`}
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative w-full max-w-7xl max-h-[92vh] flex flex-col border border-line-strong bg-bg-2 shadow-[0_24px_80px_rgba(0,0,0,0.85)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-line bg-surface shrink-0">
              <div className="min-w-0">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent block">
                  {figureNumber}
                </span>
                <p className="font-display text-sm sm:text-base font-semibold text-fg truncate">
                  {title}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-soft hover:text-accent border border-line hover:border-accent-line px-2.5 py-1.5 rounded-[2px] transition-colors"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span className="hidden sm:inline">Raw PNG</span>
                </a>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center justify-center w-8 h-8 border border-line hover:border-accent text-fg-soft hover:text-fg rounded-[2px] transition-colors cursor-pointer"
                  aria-label="Close figure preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto bg-[#F8FAFC] p-3 sm:p-5 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={alt}
                className="max-w-full max-h-[76vh] w-auto h-auto object-contain"
              />
            </div>

            <div className="px-4 sm:px-5 py-3 border-t border-line bg-surface/80 font-sans text-xs text-fg-soft leading-relaxed shrink-0">
              {caption}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
