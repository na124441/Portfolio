'use client';

import React, { useState } from 'react';
import { ALL_PROJECTS } from '@/data/projects';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export default function WorkPage() {
  const [selectedTier, setSelectedTier] = useState<string>('ALL');

  const filteredProjects =
    selectedTier === 'ALL'
      ? ALL_PROJECTS
      : ALL_PROJECTS.filter((p) => p.tier === selectedTier);

  return (
    <div className="pt-28 sm:pt-32 pb-16 sm:pb-24 max-w-5xl mx-auto px-5 sm:px-8">
      <SectionHeader
        number="02"
        tag="ENGINEERING / REPOSITORY DIRECTORY"
        title="Systems & Research Portfolio"
        subtitle="Engineered systems evaluated against quantitative benchmarks, hardware constraints, and failure modes."
      />

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-8 font-mono text-xs">
        <span className="text-fg-muted uppercase tracking-wider mr-2">Filter Tier:</span>
        {['ALL', 'S', 'A'].map((tier) => (
          <button
            key={tier}
            type="button"
            onClick={() => setSelectedTier(tier)}
            className={`px-3 py-1.5 border transition-colors cursor-pointer ${
              selectedTier === tier
                ? 'border-accent bg-accent-soft text-accent font-semibold'
                : 'border-line bg-bg-2 text-fg-soft hover:text-fg hover:border-line-strong'
            }`}
          >
            {tier === 'ALL' ? 'All Systems' : `Tier ${tier}`}
          </button>
        ))}
      </div>

      <div className="space-y-8">
        {filteredProjects.map((project) => {
          const isFlagship = project.tier === 'S';

          return (
            <article
              key={project.slug}
              className="p-6 sm:p-8 border border-line bg-bg-2 transition-colors duration-200 hover:border-accent-line relative corner-brackets"
            >
              {/* Header Metadata Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-line">
                <div className="flex items-center gap-2.5">
                  <Badge variant={isFlagship ? 'gold' : 'default'} size="sm">
                    TIER {project.tier} · {isFlagship ? 'FLAGSHIP' : 'APPLIED SYSTEM'}
                  </Badge>
                  <span className="font-mono text-xs text-fg-soft">{project.timeline}</span>
                </div>
                <div className="font-mono text-xs text-accent tracking-wider uppercase">
                  {project.status}
                </div>
              </div>

              <h2 className="font-display text-xl sm:text-2xl font-bold text-fg mb-3 leading-snug">
                {project.title}
              </h2>

              <p className="font-sans text-sm sm:text-base text-fg-soft leading-relaxed mb-6">
                {project.oneLineThesis}
              </p>

              {/* Quantitative Metric Callout */}
              <div className="mb-6 p-4 bg-bg border border-line flex items-baseline justify-between max-w-sm">
                <span className="font-mono text-xs uppercase tracking-widest text-fg-muted">
                  {project.featuredMetric.label}
                </span>
                <span className="font-mono text-xl sm:text-2xl font-bold text-accent tabular-nums">
                  {project.featuredMetric.value}
                </span>
              </div>

              {/* Tech Stack List */}
              <div className="space-y-2 mb-8">
                <div className="text-[11px] font-mono uppercase tracking-widest text-fg-muted">
                  Technologies
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.flatMap((tech) =>
                    tech.items.map((item) => (
                      <Badge key={item} variant="outline" size="sm">
                        {item}
                      </Badge>
                    ))
                  )}
                </div>
              </div>

              {/* Action CTA */}
              <div className="pt-4 border-t border-line flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    href={`/projects/${project.slug}`}
                    variant={isFlagship ? 'primary' : 'secondary'}
                    size="sm"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                  {project.links[0]?.url && (
                    <Button
                      href={project.links[0].url}
                      variant="ghost"
                      size="sm"
                      isExternal
                    >
                      <span>Source Code</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Button>
                  )}
                </div>

                {isFlagship && (
                  <div className="hidden sm:flex items-center gap-1.5 font-mono text-[11px] text-fg-muted">
                    <span>12 Sections</span>
                    <span>·</span>
                    <span>Architecture &amp; Benchmarks</span>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
