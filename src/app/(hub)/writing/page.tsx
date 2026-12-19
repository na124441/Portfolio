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
    <div className="pt-28 sm:pt-32 pb-24 sm:pb-32 max-w-[1200px] mx-auto px-5 sm:px-8 space-y-14">
      <SectionHeader
        number="01"
        tag="Journal — Build Log & Monographs"
        title="Technical writing &"
        italicAccent="field notes."
        subtitle="Chronological records of architectural decisions, systems profiling, empirical studies, and quantitative research reports."
      />

      <div className="flex flex-wrap items-center gap-2 font-mono text-xs pb-5 border-b border-line">
        <span className="text-fg-muted uppercase tracking-[0.16em] text-[10px] mr-2">
          Filter Stream
        </span>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 border rounded-[2px] transition-colors cursor-pointer ${
              selectedCategory === cat
                ? 'border-accent bg-accent-soft text-accent font-semibold'
                : 'border-line bg-transparent text-fg-soft hover:text-fg hover:border-line-strong'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Featured Research Paper: TinyStories GPT Scaling Laws */}
      {(selectedCategory === 'ALL' ||
        selectedCategory === 'Research' ||
        selectedCategory === 'AI / ML') && (
        <Link
          href="/writing/tinystories-gpt-scaling-laws"
          className="block group bg-bg-2/85 border border-accent-line hover:border-accent p-7 sm:p-10 space-y-5 transition-colors corner-brackets"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-line">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="gold" size="sm">
                Empirical Research Paper
              </Badge>
              <span className="font-mono text-xs font-semibold text-accent">
                DEC 2026
              </span>
              <span className="text-fg-muted font-mono text-xs">·</span>
              <span className="inline-flex items-center gap-1 font-mono text-xs text-fg-muted">
                <Clock className="w-3 h-3 text-accent" />
                16 min read
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent group-hover:translate-x-0.5 transition-transform">
              <FileBarChart2 className="w-3.5 h-3.5" />
              Read Paper + Data
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-fg group-hover:text-accent transition-colors leading-tight">
            Empirical Scaling Behavior of Byte-Level Pre-LayerNorm GPT Models on TinyStories{' '}
            <span className="font-serif italic font-normal text-gilded">
              Under Fixed Compute Budgets
            </span>
          </h2>

          <p className="font-sans text-sm sm:text-base text-fg-soft leading-relaxed max-w-4xl">
            Controlled 3×3 scaling study (462.7K–10.85M params × 100K–2M byte tokens) on an NVIDIA Quadro M2000M (5.28× GPU speedup). Model capacity explains 99.40% of validation loss variance (best val loss 2.3097); information-theoretic calibration pins performance near Markov bigram parity while forensics trace a reproducible 500K dip to unshuffled prefix TV divergence.
          </p>

          <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-line">
            <div className="flex flex-wrap gap-1.5">
              {['Scaling Laws', 'PyTorch', 'Transformers', 'CUDA'].map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10px] text-accent bg-accent-soft border border-accent-line px-2 py-0.5 rounded-[2px]"
                >
                  #{tag}
                </span>
              ))}
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
              5 Figures · PDF · 36 Checkpoints
            </span>
          </div>
        </Link>
      )}

      {/* Featured Interactive Research Report */}
      {(selectedCategory === 'ALL' || selectedCategory === 'Research') && (
        <Link
          href="/writing/global-ai-economy-2032"
          className="block group bg-bg-2/70 border border-line hover:border-accent-line p-7 sm:p-10 space-y-5 transition-colors"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-line">
            <div className="flex items-center gap-3">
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

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-fg group-hover:text-accent transition-colors leading-tight">
            The Global AI Economy: Historical Development, Infrastructure Economics, Productivity, Labour Transformation &amp;{' '}
            <span className="font-serif italic font-normal text-gilded">
              the 2032 Market Outlook
            </span>
          </h2>

          <p className="font-sans text-sm sm:text-base text-fg-soft leading-relaxed max-w-4xl">
            Institutional quantitative synthesis across 19 canonical datasets, 170,000+ primary observations, and 20,872 audited files—covering power-law compute scaling, CAPEX vs. revenue divergence, inference token economics, enterprise productivity audits, and 2032 Monte Carlo projections.
          </p>

          <div className="pt-3 flex flex-wrap gap-1.5 border-t border-line">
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
      <div className="divide-y divide-line border-t border-b border-line">
        {filteredEntries.map((entry, idx) => (
          <article key={entry.id} className="py-10 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-baseline gap-3">
                <span className="font-serif italic text-xl text-accent">
                  0{idx + 1}
                </span>
                <span className="font-mono text-xs font-semibold text-accent">
                  {entry.date}
                </span>
                <span className="text-fg-muted font-mono text-xs">·</span>
                <Badge variant="outline" size="sm">
                  {entry.category}
                </Badge>
              </div>

              {entry.relatedProject && (
                <span className="font-mono text-[11px] text-fg-muted border border-line px-2 py-0.5 rounded-[2px]">
                  Project: {entry.relatedProject}
                </span>
              )}
            </div>

            <h2 className="font-display text-xl sm:text-2xl font-bold text-fg">
              {entry.title}
            </h2>

            <p className="font-sans text-sm sm:text-base text-fg-soft leading-relaxed max-w-3xl">
              {entry.summary}
            </p>

            {entry.details && entry.details.length > 0 && (
              <div className="pt-3 pl-4 border-l-2 border-accent/60 space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-accent block">
                  Key Technical Observations
                </span>
                <ul className="space-y-1.5 text-xs sm:text-sm font-sans text-fg-soft">
                  {entry.details.map((detail, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-accent font-mono mt-0.5">▸</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-2 flex flex-wrap gap-1.5">
              {entry.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10px] text-fg-muted border border-line px-2 py-0.5 rounded-[2px]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-xs text-fg-muted">
        <p>Documenting every invariant, benchmark, and failure mode.</p>
        <p className="text-accent">Notes on RL control &amp; Vulkan allocators in progress</p>
      </div>
    </div>
  );
}
