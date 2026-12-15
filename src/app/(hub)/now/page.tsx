import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { NOW_FOCUS, CURRENT_PROJECTS } from '@/data/portfolio';
import { BUILD_LOG_ENTRIES } from '@/data/build-log';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Now — Nayant Srivastava',
  description: 'What Nayant Srivastava is currently building, learning, exploring, and thinking about.',
};

const STATUS_DOT: Record<string, string> = {
  Active: 'bg-signal-ok',
  Development: 'bg-accent',
  Building: 'bg-accent',
  'Long-term': 'bg-fg-soft',
  Community: 'bg-signal-ok',
};

export default function NowPage() {
  const latestLogDate = BUILD_LOG_ENTRIES[0]?.date;

  return (
    <div className="pt-28 sm:pt-32 pb-24 sm:pb-32 max-w-[1200px] mx-auto px-5 sm:px-8 space-y-16">
      <SectionHeader
        number="01"
        tag="Current Vector — Operational Focus"
        title="Now"
        italicAccent="ledger."
        subtitle="A public record of active engineering vectors, ongoing learning focus, and technical priorities."
      />

      <div className="divide-y divide-line border-t border-b border-line">
        {NOW_FOCUS.map((item, idx) => (
          <div
            key={item.key}
            className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline hover:bg-bg-2/40 transition-colors px-2 sm:px-4"
          >
            <div className="md:col-span-3 flex items-baseline gap-3.5">
              <span className="font-serif italic text-lg text-accent">0{idx + 1}</span>
              <span className="font-display text-xl font-bold text-fg">{item.label}</span>
            </div>

            <div className="md:col-span-7 text-sm sm:text-base text-fg-soft leading-relaxed">
              {item.description}
            </div>

            <div className="md:col-span-2 md:text-right font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
              {idx === 0 && latestLogDate ? `Log ${latestLogDate}` : item.key.replace('_', ' ')}
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-line">
          <h2 className="font-display text-2xl font-bold text-fg">
            Currently Building{' '}
            <span className="font-serif italic font-normal text-gilded">index.</span>
          </h2>
          <Link
            href="/build"
            className="editorial-link font-mono text-xs uppercase tracking-wider text-accent gap-1.5"
          >
            <span>Inspect Initiatives</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line border-t border-b border-line">
          {CURRENT_PROJECTS.map((project) => (
            <Link
              key={project.name}
              href={project.href || '/build'}
              className="p-6 bg-bg hover:bg-bg-2 flex flex-col justify-between gap-4 transition-colors group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
                    {project.category}
                  </span>
                  <span className="flex items-center gap-1.5 font-mono text-[10px] text-fg-soft">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[project.status] || 'bg-accent'}`}
                    />
                    {project.status}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-fg group-hover:text-accent transition-colors mb-1">
                  {project.name}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-fg-soft leading-relaxed">
                  {project.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-xs text-fg-muted">
        <div>Inspired by Derek Sivers&apos; /now convention.</div>
        <div className="text-accent">Greater Noida, India</div>
      </div>
    </div>
  );
}
