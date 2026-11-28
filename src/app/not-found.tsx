import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[70dvh] flex items-center justify-center px-4 py-24">
      <div className="bg-bg-2 border border-line corner-brackets p-8 sm:p-12 max-w-lg text-center space-y-6">
        <div className="font-mono text-xs uppercase tracking-[0.18em] text-accent flex items-center justify-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span>HTTP 404 // NOT_FOUND</span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-fg">
          Coordinates Uncharted
        </h1>

        <p className="font-sans text-sm text-fg-soft leading-relaxed">
          The requested engineering record or route does not exist within the current system index.
        </p>

        <div className="pt-2 flex justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center font-mono text-xs uppercase tracking-wider px-5 py-2.5 bg-accent font-semibold text-accent-ink transition-colors hover:bg-accent-hi rounded-[2px]"
          >
            ← Return to Overview
          </Link>
        </div>
      </div>
    </div>
  );
}
