import React from 'react';
import { JOURNEY_ITEMS } from '@/data/portfolio';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';

export const JourneySection: React.FC = () => {
  return (
    <section id="journey" className="py-16 sm:py-24 border-b border-line">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <SectionHeader
          number="04"
          tag="Trajectory // History"
          title="Experience & Journey"
          subtitle="Formal engineering roles, technical research positions, systems milestones, and competitive achievements."
        />

        <div className="relative border-l border-line-strong pl-6 sm:pl-8 ml-3 sm:ml-4 space-y-8">
          {JOURNEY_ITEMS.map((item, idx) => (
            <div
              key={idx}
              className="relative group p-5 bg-bg-2 border border-line hover:border-line-strong rounded-[3px] transition-colors"
            >
              {/* Timeline marker node */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-6 w-3 h-3 bg-bg border-2 border-accent group-hover:bg-accent transition-colors rounded-[1px]" />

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
      </div>
    </section>
  );
};
