import React from 'react';
import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { GithubIcon } from '@/components/ui/Icons';
import { INITIATIVES } from '@/data/initiatives';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { LastTransistorJournal } from '@/components/sections/LastTransistorJournal';

export const metadata: Metadata = {
  title: 'Build — Nayant Srivastava',
  description: 'Initiatives, engines, frameworks, communities, and long-term creative projects.',
};

function getStatusBadge(status: string) {
  switch (status) {
    case 'Active':
      return { dot: 'bg-signal-ok', variant: 'gold' as const };
    case 'Development':
      return { dot: 'bg-accent', variant: 'default' as const };
    case 'Building':
      return { dot: 'bg-accent', variant: 'default' as const };
    case 'Long-term':
      return { dot: 'bg-fg-soft', variant: 'outline' as const };
    case 'Community':
      return { dot: 'bg-signal-ok', variant: 'gold' as const };
    default:
      return { dot: 'bg-fg-muted', variant: 'muted' as const };
  }
}

export default function BuildPage() {
  return (
    <div className="pt-28 sm:pt-32 pb-24 sm:pb-32 max-w-[1200px] mx-auto px-5 sm:px-8 space-y-16">
      <SectionHeader
        number="01"
        tag="Initiatives — Long-Term Studio"
        title="Engineering initiatives &"
        italicAccent="systems."
        subtitle="Active frameworks, explicit graphics engines, developer communities, and long-term simulated worlds."
      />

      <div className="divide-y divide-line border-t border-b border-line">
        {INITIATIVES.map((item, idx) => {
          const badgeConfig = getStatusBadge(item.status);
          const isLastTransistor = item.id === 'last-transistor';

          return (
            <article
              key={item.id}
              id={item.id}
              className={`scroll-mt-32 py-12 sm:py-16 space-y-7 ${
                isLastTransistor ? 'bg-bg-2/35 px-4 sm:px-8 -mx-4 sm:-mx-8' : ''
              }`}
            >
              {/* Header Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-line">
                <div className="flex items-baseline gap-3">
                  <span className="font-serif italic text-2xl text-accent">
                    0{idx + 1}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-fg-soft">
                    {item.category}
                  </span>
                  <span className="text-fg-muted font-mono text-xs">·</span>
                  <span className="font-mono text-xs text-fg-muted">{item.relatedDomain}</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`w-1.5 h-1.5 rounded-full ${badgeConfig.dot}`} />
                  <Badge variant={badgeConfig.variant} size="sm">
                    {item.status}
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-3">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-fg tracking-tight">
                    {item.name}
                  </h2>
                  <p className="font-serif italic text-xl text-accent leading-snug">
                    {item.tagline}
                  </p>
                  <p className="font-sans text-sm text-fg-soft leading-relaxed">
                    {item.description}
                  </p>

                  {item.metrics && item.metrics.length > 0 && (
                    <div className="grid grid-cols-2 gap-4 pt-4">
                      {item.metrics.map((m) => (
                        <div key={m.label} className="pt-3 border-t border-line">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted block mb-0.5">
                            {m.label}
                          </span>
                          <span className="font-display text-lg text-fg font-bold">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="lg:col-span-7 space-y-6">
                  <div className="space-y-2.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted block">
                      Design Architecture &amp; Motivation
                    </span>
                    <ul className="space-y-2 text-xs sm:text-sm font-sans text-fg-soft">
                      {item.overview.map((pt, i) => (
                        <li key={i} className="flex items-baseline gap-3">
                          <span className="font-serif italic text-sm text-accent">0{i + 1}</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2.5 pt-4 border-t border-line">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent block">
                      Technical Pillars
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {item.architectureHighlights.map((hl, i) => (
                        <div
                          key={i}
                          className="pt-2.5 border-t border-line/70 text-xs font-mono text-fg-soft flex items-start gap-2"
                        >
                          <span className="text-accent text-[10px]">0{i + 1}.</span>
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {item.techStack.map((tech) => (
                    <Badge key={tech} variant="outline" size="sm">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {item.githubUrl && (
                    <Button href={item.githubUrl} variant="outline" size="sm" isExternal>
                      <GithubIcon size={14} />
                      <span>Source</span>
                    </Button>
                  )}
                  {item.liveUrl && (
                    <Button href={item.liveUrl} variant="primary" size="sm">
                      <span>Launch</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <LastTransistorJournal />
    </div>
  );
}
