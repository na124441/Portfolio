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
  Active: 'bg-[#34D399]',
  Development: 'bg-accent',
  Building: 'bg-accent',
  'Long-term': 'bg-[#94A3B8]',
  Community: 'bg-[#34D399]',
};

export default function NowPage() {
  const latestLogDate = BUILD_LOG_ENTRIES[0]?.date;

  return (
    <div className="pt-28 sm:pt-32 pb-20 sm:pb-28 max-w-5xl mx-auto px-4 sm:px-6">
      <SectionHeader
        number="01"
        tag="Current Vector // Operational Focus"
        title="Now"
        subtitle="A public record of active engineering vectors, ongoing learning focus, and technical priorities."
      />

      <div className="space-y-10">
        {/* Dynamic Focus Ledger */}
        <div className="bg-bg-2 border border-line rounded-[3px] divide-y divide-line">
          {NOW_FOCUS.map((item, idx) => (
            <div
              key={item.key}
              className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline hover:bg-surface/40 transition-colors"
            >
              <div className="md:col-span-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-fg">
                <span className="text-fg-muted">0{idx + 1}</span>
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    idx === 0 ? 'bg-accent animate-signal-pulse' : 'bg-accent/60'
                  }`}
                />
                <span className="text-accent font-semibold">{item.label}</span>
              </div>

              <div className="md:col-span-7 text-sm text-fg-soft leading-relaxed">
                {item.description}
              </div>

              <div className="md:col-span-2 md:text-right font-mono text-[10px] uppercase tracking-wider text-fg-muted">
                {idx === 0 && latestLogDate ? `Log: ${latestLogDate}` : item.key.replace('_', ' ')}
              </div>
            </div>
          ))}
        </div>

        {/* Currently Building Summary */}
        <div className="bg-bg-2 border border-line rounded-[3px] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-line">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-accent animate-signal-pulse" />
              <h2 className="font-display text-lg font-bold text-fg">
                Currently Building Index
              </h2>
            </div>
            <Link
              href="/build"
              className="font-mono text-xs uppercase tracking-wider text-accent hover:text-fg inline-flex items-center gap-1 transition-colors"
            >
              <span>Inspect Build Log</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CURRENT_PROJECTS.map((project) => (
              <Link
                key={project.name}
                href={project.href}
                className="p-4 border border-line bg-bg hover:border-line-strong rounded-[2px] flex flex-col justify-between transition-colors group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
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
                  <h3 className="font-display text-base font-bold text-fg group-hover:text-accent transition-colors mb-1">
                    {project.name}
                  </h3>
                  <p className="font-sans text-xs text-fg-soft leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Footer Note */}
        <div className="p-4 border border-line bg-bg-2/50 rounded-[2px] flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-xs text-fg-muted">
          <div>Inspired by Derek Sivers&apos; /now page format.</div>
          <div className="text-accent">Greater Noida, India</div>
        </div>
      </div>
    </div>
  );
}
