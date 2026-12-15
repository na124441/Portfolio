import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[75dvh] flex items-center justify-center px-5 py-28">
      <div className="max-w-xl w-full border-t border-b border-line py-14 space-y-6">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
          404 — Page Not Found
        </div>

        <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-fg leading-none">
          Coordinates{' '}
          <span className="font-serif italic font-normal text-gilded">uncharted.</span>
        </h1>

        <p className="font-sans text-sm sm:text-base text-fg-soft leading-relaxed max-w-md">
          The engineering note, case study, or route you requested isn’t indexed at this address.
        </p>

        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center font-mono text-xs uppercase tracking-[0.16em] px-5 py-3 bg-accent font-semibold text-accent-ink transition-colors hover:bg-accent-hi rounded-[2px]"
          >
            ← Return to Overview
          </Link>
        </div>
      </div>
    </div>
  );
}
