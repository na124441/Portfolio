'use client';

import React, { useState } from 'react';
import { BUILD_LOG_ENTRIES } from '@/data/build-log';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import Link from 'next/link';
import { ArrowRight, FileBarChart2, Clock } from 'lucide-react';

export default function WritingPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = ['ALL', 'Architecture', 'Research', 'AI / ML', 'Graphics', 'Engineering'];

  const filteredEntries =
    selectedCategory === 'ALL'
      ? BUILD_LOG_ENTRIES
      : BUILD_LOG_ENTRIES.filter((e) => e.category === selectedCategory);

  return (
    <div className="pt-28 sm:pt-32 pb-20 sm:pb-28 max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
      <SectionHeader
        number="01"
        tag="Journal // Log"
        title="Technical Journal & Build Log"
        subtitle="Chronological records of architectural decisions, systems profiling, benchmark evaluations, and engineering milestones."
      />

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
        <span className="text-fg-muted uppercase tracking-wider mr-2">Filter Stream:</span>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 border rounded-[2px] transition-colors cursor-pointer ${
              selectedCategory === cat
                ? 'border-accent bg-accent/10 text-accent font-semibold'
                : 'border-line bg-bg-2 text-fg-soft hover:text-fg hover:border-line-strong'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Featured Interactive Research Report */}
      {(selectedCategory === 'ALL' || selectedCategory === 'Research') && (
        <Link
          href="/writing/global-ai-economy-2032"
          className="block group bg-bg-2 border border-line hover:border-accent-line rounded-[3px] p-6 sm:p-8 space-y-4 transition-colors"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-line">
            <div className="flex items-center gap-2.5">
              <Badge variant="gold" size="sm">
                Featured Research Report
              </Badge>
              <span className="font-mono text-xs font-semibold text-accent">
                NOV 2026
              </span>
              <span className="text-fg-muted font-mono text-xs">·</span>
              <span className="inline-flex items-center gap-1 font-mono text-xs text-fg-muted">
                <Clock className="w-3 h-3 text-accent" />
                14 min read
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent group-hover:translate-x-0.5 transition-transform">
              <FileBarChart2 className="w-3.5 h-3.5" />
              Interactive Report
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>

          <h2 className="font-display text-xl sm:text-2xl font-bold text-fg group-hover:text-accent transition-colors leading-snug">
            The Global AI Economy: Historical Development, Infrastructure Economics, Productivity, Labour Transformation &amp; the 2032 Market Outlook
          </h2>

          <p className="font-sans text-sm text-fg-soft leading-relaxed">
            Institutional quantitative synthesis across 19 canonical datasets, 170,000+ primary observations, and 20,872 audited files—covering power-law compute scaling, CAPEX vs. revenue divergence, inference token economics, enterprise productivity audits, and 2032 Monte Carlo projections.
          </p>

          <div className="pt-2 flex flex-wrap gap-1.5 border-t border-line">
            {['AI Economics', 'Quantitative Research', 'Econometrics', 'ML Infrastructure'].map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] text-accent bg-accent-soft border border-accent-line px-2 py-0.5 rounded-[2px]"
              >
                #{tag}
              </span>
            ))}
          </div>
        </Link>
      )}

      {/* Chronological Timeline Entries */}
      <div className="space-y-6">
        {filteredEntries.map((entry) => (
          <article
            key={entry.id}
            className="p-6 sm:p-8 bg-bg-2 border border-line hover:border-line-strong rounded-[3px] space-y-4 transition-colors"
          >
            {/* Metadata Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-line">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-semibold text-accent">
                  {entry.date}
                </span>
                <span className="text-fg-muted font-mono text-xs">·</span>
                <Badge variant="outline" size="sm">
                  {entry.category}
                </Badge>
              </div>

              {entry.relatedProject && (
                <span className="font-mono text-[11px] text-fg-muted bg-surface border border-line px-2 py-0.5 rounded-[2px]">
                  Project: {entry.relatedProject}
                </span>
              )}
            </div>

            {/* Title */}
            <h2 className="font-display text-lg sm:text-xl font-bold text-fg">
              {entry.title}
            </h2>

            {/* Summary */}
            <p className="font-sans text-sm text-fg-soft leading-relaxed">
              {entry.summary}
            </p>

            {/* Bulleted Technical Details */}
            {entry.details && entry.details.length > 0 && (
              <div className="p-4 bg-bg border border-line rounded-[2px] space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-accent block">
                  Key Technical Observations
                </span>
                <ul className="space-y-1.5 text-xs font-sans text-fg-soft">
                  {entry.details.map((detail, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-accent font-mono mt-0.5">▸</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tags */}
            <div className="pt-2 flex flex-wrap gap-1.5 border-t border-line">
              {entry.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10px] text-fg-muted bg-surface px-2 py-0.5 rounded-[2px]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      {/* Footer Colophon */}
      <div className="p-6 border border-line bg-bg-2 rounded-[3px] text-center space-y-2">
        <p className="font-mono text-xs text-fg-soft">
          Maintained as an engineering habit: document every invariant, benchmark, and failure mode.
        </p>
        <p className="font-sans text-xs text-fg-muted">
          Additional long-form architecture notes on reinforcement learning control loops and Vulkan allocators are in preparation.
        </p>
      </div>
    </div>
  );
}
