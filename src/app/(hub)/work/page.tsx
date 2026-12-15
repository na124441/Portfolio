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
    <div className="pt-28 sm:pt-32 pb-24 sm:pb-32 max-w-[1200px] mx-auto px-5 sm:px-8">
      <SectionHeader
        number="02"
        tag="Engineering — Repository Directory"
        title="Systems & research"
        italicAccent="archive."
        subtitle="Engineered systems evaluated against quantitative benchmarks, hardware constraints, and documented failure modes."
      />

      {/* Clean Hairline Filter Tabs */}
      <div className="flex flex-wrap items-center gap-4 mb-10 pb-4 border-b border-line font-mono text-xs">
        <span className="text-fg-muted uppercase tracking-[0.18em] text-[10px]">
          Filter Tier
        </span>
        <div className="flex items-center gap-2">
          {['ALL', 'S', 'A'].map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setSelectedTier(tier)}
              className={`px-3 py-1.5 border transition-colors cursor-pointer rounded-[2px] ${
                selectedTier === tier
                  ? 'border-accent bg-accent-soft text-accent font-semibold'
                  : 'border-line bg-transparent text-fg-soft hover:text-fg hover:border-line-strong'
              }`}
            >
              {tier === 'ALL' ? 'All Systems' : `Tier ${tier}`}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-line border-b border-line">
        {filteredProjects.map((project, idx) => {
          const isFlagship = project.tier === 'S';

          return (
            <article
              key={project.slug}
              className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Left Index & Featured Metric */}
              <div className="lg:col-span-4 space-y-5">
                <div className="flex items-baseline gap-3">
                  <span className="font-serif italic text-3xl text-accent">
                    0{idx + 1}
                  </span>
                  <Badge variant={isFlagship ? 'gold' : 'default'} size="sm">
                    Tier {project.tier} · {isFlagship ? 'Flagship' : 'Applied'}
                  </Badge>
                </div>

                <div className="pt-4 border-t border-line space-y-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted block">
                    {project.featuredMetric.label}
                  </span>
                  <span className="font-display text-3xl font-bold text-accent tabular-nums block">
                    {project.featuredMetric.value}
                  </span>
                </div>

                <div className="font-mono text-[11px] text-fg-muted space-y-1">
                  <div>{project.timeline}</div>
                  <div className="text-fg-soft uppercase tracking-wider">{project.status}</div>
                </div>
              </div>

              {/* Right Narrative & Stack */}
              <div className="lg:col-span-8 space-y-5">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-fg leading-tight tracking-tight">
                  {project.title}
                </h2>

                <p className="font-serif italic text-xl text-fg/95 leading-snug">
                  {project.oneLineThesis}
                </p>

                <p className="font-sans text-sm text-fg-soft leading-relaxed">
                  {project.shortDescription}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.technologies.flatMap((tech) =>
                    tech.items.map((item) => (
                      <Badge key={item} variant="outline" size="sm">
                        {item}
                      </Badge>
                    ))
                  )}
                </div>

                <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-line">
                  <div className="flex flex-wrap items-center gap-4">
                    <Button
                      href={`/projects/${project.slug}`}
                      variant={isFlagship ? 'primary' : 'secondary'}
                      size="sm"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                    {project.links[0]?.url && (
                      <a
                        href={project.links[0].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link font-mono text-xs uppercase tracking-wider text-fg-soft hover:text-accent gap-1.5"
                      >
                        <span>Source Code</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  {isFlagship && (
                    <span className="hidden sm:inline font-mono text-[11px] text-fg-muted">
                      12 Sections · Architecture &amp; Benchmarks
                    </span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
