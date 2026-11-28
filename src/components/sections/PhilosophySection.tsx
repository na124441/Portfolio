import React from 'react';
import { PHILOSOPHY_PRINCIPLES } from '@/data/portfolio';
import { SectionHeader } from '@/components/ui/SectionHeader';

export const PhilosophySection: React.FC = () => {
  return (
    <section id="philosophy" className="py-16 sm:py-24 border-b border-line">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <SectionHeader
          number="03"
          tag="Methodology // Core"
          title="Engineering Philosophy"
          subtitle="Distinguishing disciplined systems engineering from speculative experimentation."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PHILOSOPHY_PRINCIPLES.map((principle, index) => (
            <div
              key={principle.title}
              className={`p-6 transition-colors group bg-bg-2 border border-line hover:border-line-strong rounded-[3px] ${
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

              <h3 className="font-display text-xl font-bold text-fg mb-2 group-hover:text-accent transition-colors">
                {principle.title}
              </h3>

              <p className="font-sans text-sm text-fg-soft leading-relaxed">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
