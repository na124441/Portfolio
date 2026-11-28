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
      return { dot: 'bg-emerald-400', variant: 'gold' as const };
    case 'Development':
      return { dot: 'bg-accent', variant: 'default' as const };
    case 'Building':
      return { dot: 'bg-sky-400', variant: 'default' as const };
    case 'Long-term':
      return { dot: 'bg-fg-soft', variant: 'outline' as const };
    case 'Community':
      return { dot: 'bg-emerald-400', variant: 'gold' as const };
    default:
      return { dot: 'bg-fg-muted', variant: 'muted' as const };
  }
}

export default function BuildPage() {
  return (
    <div className="pt-28 sm:pt-32 pb-16 sm:pb-24 max-w-5xl mx-auto px-5 sm:px-8 space-y-12">
      <SectionHeader
        number="01"
        tag="INITIATIVES // LONG-TERM"
        title="Engineering Initiatives & Systems"
        subtitle="Active frameworks, custom engines, developer communities, and long-term world-building architectures."
      />

      <div className="space-y-10">
        {INITIATIVES.map((item) => {
          const badgeConfig = getStatusBadge(item.status);
          const isLastTransistor = item.id === 'last-transistor';

          return (
            <article
              key={item.id}
              id={item.id}
              className={`scroll-mt-32 p-6 sm:p-8 border corner-brackets space-y-6 transition-colors ${
                isLastTransistor
                  ? 'bg-[#05070C] border-line-strong'
                  : 'bg-bg-2 border-line hover:border-accent-line'
              }`}
            >
              {/* Header Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-line">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs uppercase tracking-wider text-accent px-2 py-0.5 border border-accent-line bg-accent-soft">
                    {item.category}
                  </span>
                  <span className="text-fg-muted font-mono text-xs">·</span>
                  <span className="font-mono text-xs text-fg-soft">{item.relatedDomain}</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${badgeConfig.dot}`} />
                  <Badge variant={badgeConfig.variant} size="sm">
                    {item.status}
                  </Badge>
                </div>
              </div>

              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-fg mb-1.5">
                  {item.name}
                </h2>
                <p className="font-mono text-xs sm:text-sm text-accent leading-relaxed">
                  {item.tagline}
                </p>
              </div>

              <p className="font-sans text-sm text-fg-soft leading-relaxed">
                {item.description}
              </p>

              <div className="p-4 bg-bg border border-line space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-fg-muted block">
                  Design Architecture &amp; Motivation:
                </span>
                <ul className="space-y-1.5 text-xs font-sans text-fg-soft">
                  {item.overview.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-accent font-mono mt-0.5">▸</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-accent block">
                  Technical Pillars:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {item.architectureHighlights.map((hl, i) => (
                    <div
                      key={i}
                      className="p-2.5 bg-bg border border-line text-xs font-mono text-fg-soft flex items-start gap-2"
                    >
                      <span className="text-accent text-[10px]">0{i + 1}.</span>
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {item.metrics && item.metrics.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                  {item.metrics.map((m) => (
                    <div key={m.label} className="p-3 bg-bg border border-line">
                      <span className="font-mono text-[10px] uppercase text-fg-muted block mb-1">
                        {m.label}
                      </span>
                      <span className="font-mono text-sm sm:text-base text-accent font-bold">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}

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
