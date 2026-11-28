import React from 'react';
import { CONTRIBUTIONS } from '@/data/portfolio';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { ArrowUpRight } from 'lucide-react';

export const ContributionsSection: React.FC = () => {
  return (
    <section id="contributions" className="py-16 sm:py-24 border-b border-line">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <SectionHeader
          number="05"
          tag="Community // Impact"
          title="Contributions"
          subtitle="Open-source optimizations, technical writing, benchmark reproductions, and developer tooling."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CONTRIBUTIONS.map((item, idx) => (
            <div
              key={idx}
              className="p-5 bg-bg-2 border border-line hover:border-line-strong rounded-[3px] flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-accent">
                    {item.category}
                  </span>
                  {item.impactBadge && (
                    <Badge variant="outline" size="sm">
                      {item.impactBadge}
                    </Badge>
                  )}
                </div>

                <h3 className="font-mono text-sm font-semibold text-fg mb-2">
                  {item.title}
                </h3>

                <p className="font-sans text-xs sm:text-sm text-fg-soft leading-relaxed">
                  {item.description}
                </p>
              </div>

              {item.linkText && item.linkUrl && (
                <div className="pt-4 mt-4 border-t border-line">
                  <a
                    href={item.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-fg-muted hover:text-accent transition-colors"
                  >
                    <span>{item.linkText}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
