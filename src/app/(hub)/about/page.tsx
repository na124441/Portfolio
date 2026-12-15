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
    <div className="pt-28 sm:pt-32 pb-24 sm:pb-32 max-w-[1200px] mx-auto px-5 sm:px-8 space-y-24">
      {/* Exhibition Portrait & Identity Spread */}
      <div>
        <SectionHeader
          number="00"
          tag="Identity — Architecture"
          title="About & Engineering"
          italicAccent="lineage."
          subtitle="A structured view of cognitive models, systems methodology, and technical trajectory."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center border-t border-b border-line py-10 sm:py-12">
          {/* Halftone Portrait Plate */}
          <div className="lg:col-span-5">
            <div className="relative border border-line bg-[#0B0B0D] overflow-hidden group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/nayant-portrait.jpg"
                alt="Nayant Srivastava — halftone portrait with gilded architectural geometry"
                className="w-full h-auto block object-cover aspect-square transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <div className="px-4 py-2.5 border-t border-line bg-bg/90 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
                <span>Plate 01 · Halftone Study</span>
                <span className="text-accent">{PORTFOLIO_METADATA.location}</span>
              </div>
            </div>
          </div>

          {/* Editorial Bio */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                {PORTFOLIO_METADATA.role}
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-fg leading-[1.02]">
                {PORTFOLIO_METADATA.name}
              </h1>
            </div>

            <p className="font-serif italic text-2xl sm:text-[1.85rem] text-fg leading-snug">
              {PORTFOLIO_METADATA.thesis}
            </p>

            <p className="font-sans text-sm sm:text-base text-fg-soft leading-relaxed max-w-2xl">
              {PORTFOLIO_METADATA.tagline}
            </p>

            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-line font-mono text-xs">
              <div>
                <span className="text-[10px] uppercase tracking-[0.16em] text-fg-muted block mb-1">
                  Coordinates
                </span>
                <span className="text-fg">{PORTFOLIO_METADATA.location}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-[0.16em] text-fg-muted block mb-1">
                  Current Posture
                </span>
                <span className="text-accent">{PORTFOLIO_METADATA.statusBadge}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Layered Identity */}
      <section>
        <SectionHeader
          number="01"
          tag="Dimensions — Depth"
          title="Core"
          italicAccent="dimensions."
          subtitle="Four layers structuring the cognitive and execution model."
        />
        <div className="divide-y divide-line border-t border-b border-line">
          {ABOUT_LAYERS.map((layer, idx) => (
            <div
              key={layer.title}
              className="py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline hover:bg-bg-2/40 transition-colors px-2 sm:px-4"
            >
              <div className="md:col-span-4 flex items-baseline gap-3.5">
                <span className="font-serif italic text-xl text-accent">
                  0{idx + 1}
                </span>
                <div>
                  <h2 className="font-display text-xl font-bold text-fg">
                    {layer.title}
                  </h2>
                  <span className="font-mono text-[10px] text-fg-muted uppercase tracking-[0.16em]">
                    {layer.subtitle}
                  </span>
                </div>
              </div>
              <p className="md:col-span-8 font-sans text-sm sm:text-base text-fg-soft leading-relaxed">
                {layer.content}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Engineering Philosophy */}
      <section>
        <SectionHeader
          number="02"
          tag="Axioms — Principles"
          title="Engineering"
          italicAccent="philosophy."
          subtitle="Foundational tenets distinguishing disciplined systems design from speculative demos."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line border-t border-b border-line">
          {PHILOSOPHY_PRINCIPLES.map((principle, index) => (
            <div
              key={principle.title}
              className={`p-7 sm:p-8 bg-bg hover:bg-bg-2 transition-colors group ${
                index === 4 ? 'md:col-span-2' : ''
              }`}
            >
              <div className="flex items-baseline justify-between mb-4 pb-3 border-b border-line">
                <span className="font-serif italic text-xl text-accent">
                  0{index + 1}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted">
                  {principle.subtitle}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-fg mb-2 group-hover:text-accent transition-colors">
                {principle.title}
              </h3>
              <p className="font-sans text-sm text-fg-soft leading-relaxed max-w-2xl">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Trajectory & Experience */}
      <section>
        <SectionHeader
          number="03"
          tag="Trajectory — Milestones"
          title="Experience &"
          italicAccent="lineage."
          subtitle="Academic path, community leadership, and independent systems research."
        />
        <div className="relative border-l border-line-strong pl-6 sm:pl-10 ml-2 sm:ml-4 space-y-10">
          {JOURNEY_ITEMS.map((item, idx) => (
            <div
              key={idx}
              className="relative group py-2 space-y-3 border-b border-line pb-8 last:border-b-0"
            >
              <div className="absolute -left-[30px] sm:-left-[46px] top-3 w-2.5 h-2.5 bg-bg border border-accent group-hover:bg-accent transition-colors rounded-full" />
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs font-semibold text-accent">
                  {item.period}
                </span>
                <span className="text-fg-muted font-mono text-xs">·</span>
                <Badge variant="outline" size="sm">
                  {item.type}
                </Badge>
              </div>
              <div className="flex flex-wrap items-baseline gap-2.5">
                <h3 className="font-display text-xl font-bold text-fg">
                  {item.role}
                </h3>
                <span className="font-serif italic text-base text-fg-muted">
                  at {item.organization}
                </span>
              </div>
              <p className="font-sans text-sm text-fg-soft leading-relaxed max-w-2xl">
                {item.description}
              </p>
              <div className="pt-1 flex flex-wrap gap-1.5">
                {item.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-[10px] text-fg-soft border border-line px-2 py-0.5 rounded-[2px]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
