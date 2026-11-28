import React from 'react';
import type { Metadata } from 'next';
import {
  PORTFOLIO_METADATA,
  ABOUT_LAYERS,
  PHILOSOPHY_PRINCIPLES,
  JOURNEY_ITEMS,
} from '@/data/portfolio';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';

export const metadata: Metadata = {
  title: 'About — Nayant Srivastava',
  description: 'Engineering lineage, foundational principles, and technical trajectory of Nayant Srivastava.',
};

export default function AboutPage() {
  return (
    <div className="pt-28 sm:pt-32 pb-20 sm:pb-28 max-w-5xl mx-auto px-4 sm:px-6 space-y-20">
      {/* Page Header */}
      <div>
        <SectionHeader
          number="00"
          tag="Identity // Architecture"
          title="About & Engineering Lineage"
          subtitle="A structured view of cognitive models, engineering methodology, and technical trajectory."
        />
        <div className="p-6 sm:p-8 bg-bg-2 border border-line rounded-[3px] space-y-4">
          <div className="flex flex-wrap items-baseline gap-3">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-fg">
              {PORTFOLIO_METADATA.name}
            </h1>
            <span className="font-mono text-xs text-accent">
              // {PORTFOLIO_METADATA.role}
            </span>
          </div>
          <p className="font-sans text-base text-fg-soft leading-relaxed max-w-2xl">
            {PORTFOLIO_METADATA.tagline}
          </p>
          <div className="pt-2 flex flex-wrap gap-2 text-xs font-mono text-fg-soft">
            <span className="px-2.5 py-1 bg-bg border border-line rounded-[2px]">
              Location: {PORTFOLIO_METADATA.location}
            </span>
            <span className="px-2.5 py-1 bg-bg border border-line rounded-[2px]">
              Status: {PORTFOLIO_METADATA.statusBadge}
            </span>
          </div>
        </div>
      </div>

      {/* Layered Identity */}
      <section className="space-y-8">
        <SectionHeader
          number="01"
          tag="Dimensions // Depth"
          title="Core Dimensions"
          subtitle="Four layers structuring the cognitive and execution model."
        />
        <div className="space-y-4">
          {ABOUT_LAYERS.map((layer, idx) => (
            <div
              key={layer.title}
              className="p-6 sm:p-7 bg-bg-2 border border-line hover:border-line-strong rounded-[3px] transition-colors"
            >
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="font-mono text-xs font-semibold text-accent">
                  0{idx + 1}.
                </span>
                <h2 className="font-display text-lg font-bold text-fg">
                  {layer.title}
                </h2>
                <span className="text-fg-muted font-mono text-xs">/</span>
                <span className="font-mono text-xs text-fg-muted uppercase tracking-wider">
                  {layer.subtitle}
                </span>
              </div>
              <p className="font-sans text-sm sm:text-base text-fg-soft leading-relaxed max-w-3xl">
                {layer.content}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Engineering Philosophy */}
      <section className="space-y-8">
        <SectionHeader
          number="02"
          tag="Axioms // Principles"
          title="Engineering Philosophy"
          subtitle="Foundational tenets distinguishing disciplined systems design from speculative experimentation."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PHILOSOPHY_PRINCIPLES.map((principle, index) => (
            <div
              key={principle.title}
              className={`p-6 bg-bg-2 border border-line hover:border-line-strong rounded-[3px] transition-colors group ${
                index === 4 ? 'md:col-span-2' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-bold text-accent tracking-wider">
                  // 0{index + 1}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-fg-muted">
                  {principle.subtitle}
                </span>
              </div>
              <h3 className="font-display text-lg font-bold text-fg mb-2 group-hover:text-accent transition-colors">
                {principle.title}
              </h3>
              <p className="font-sans text-sm text-fg-soft leading-relaxed">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Trajectory & Experience */}
      <section className="space-y-8">
        <SectionHeader
          number="03"
          tag="Trajectory // Milestones"
          title="Experience & Trajectory"
          subtitle="Academic path, community leadership, and autonomous systems research."
        />
        <div className="relative border-l border-line-strong pl-6 sm:pl-8 ml-3 sm:ml-4 space-y-8">
          {JOURNEY_ITEMS.map((item, idx) => (
            <div
              key={idx}
              className="relative group p-5 sm:p-6 bg-bg-2 border border-line hover:border-line-strong rounded-[3px] transition-colors"
            >
              <div className="absolute -left-[31px] sm:-left-[39px] top-6 w-3 h-3 bg-bg border-2 border-accent group-hover:bg-accent transition-colors flex items-center justify-center rounded-[1px]">
                <span className="w-1 h-1 bg-accent group-hover:bg-bg block" />
              </div>
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold text-accent">
                    {item.period}
                  </span>
                  <span className="text-fg-muted font-mono text-xs">·</span>
                  <Badge variant="outline" size="sm">
                    {item.type}
                  </Badge>
                </div>
                <div className="flex flex-wrap items-baseline gap-2">
                  <h3 className="font-display text-lg font-bold text-fg">
                    {item.role}
                  </h3>
                  <span className="font-mono text-xs text-fg-muted">
                    @ {item.organization}
                  </span>
                </div>
                <p className="font-sans text-sm text-fg-soft leading-relaxed max-w-2xl pt-1">
                  {item.description}
                </p>
                <div className="pt-2 flex flex-wrap gap-1.5">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono text-[10px] text-fg-soft bg-surface border border-line px-2 py-0.5 rounded-[2px]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
