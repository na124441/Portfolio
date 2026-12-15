import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { LAB_DOMAINS, LAB_EXPERIMENTS } from '@/data/experiments';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ExperimentInspector } from '@/components/sections/ExperimentInspector';
import { LabWorkbench } from '@/components/sections/LabWorkbench';

export const metadata: Metadata = {
  title: 'Lab — Nayant Srivastava',
  description: 'Experiments, empirical sweeps, research prototypes, and computational investigations.',
};

export default function LabPage() {
  return (
    <div className="pt-28 sm:pt-32 pb-24 sm:pb-32 max-w-[1200px] mx-auto px-5 sm:px-8 space-y-24">
      <div>
        <SectionHeader
          number="01"
          tag="Experiments — Research Laboratory"
          title="The Engineering"
          italicAccent="laboratory."
          subtitle="Empirical investigations, numerical simulations, hypothesis tests, and interactive prototype systems across computational domains."
        />

        {/* Hairline Lab Telemetry Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-5 border-t border-b border-line pb-5 font-mono text-xs">
          <div>
            <div className="text-fg-muted uppercase tracking-[0.16em] text-[10px] mb-1">
              Active Domains
            </div>
            <div className="text-fg text-sm font-semibold">{LAB_DOMAINS.length} Research Areas</div>
          </div>
          <div>
            <div className="text-fg-muted uppercase tracking-[0.16em] text-[10px] mb-1">
              Documented Sweeps
            </div>
            <div className="text-accent text-sm font-semibold">{LAB_EXPERIMENTS.length} Published</div>
          </div>
          <div>
            <div className="text-fg-muted uppercase tracking-[0.16em] text-[10px] mb-1">
              Interactive Tools
            </div>
            <div className="text-fg text-sm font-semibold">ByteLogic &amp; Sandbox</div>
          </div>
          <div>
            <div className="text-fg-muted uppercase tracking-[0.16em] text-[10px] mb-1">
              Methodology
            </div>
            <div className="text-fg text-sm font-semibold">Empirical Rigor</div>
          </div>
        </div>
      </div>

      <section className="space-y-6">
        <SectionHeader
          number="02"
          tag="Interactive — Solvers"
          title="Live Mathematical"
          italicAccent="workbench."
          subtitle="Run and perturb numerical optimization, Voronoi partitioning, discrete thermal Laplacian diffusion, and lock-free command queues directly in the browser."
        />
        <LabWorkbench />
      </section>

      <section className="space-y-8">
        <SectionHeader
          number="03"
          tag="Empirical Sweeps — Evidence"
          title="Documented"
          italicAccent="experiments."
          subtitle="Testing specific engineering hypotheses through measurement, ablation baselines, and synthetic stress injection. Expand any record to inspect source kernels."
        />

        <ExperimentInspector />
      </section>

      <section className="space-y-8">
        <SectionHeader
          number="04"
          tag="Foundations — Curricula"
          title="Research"
          italicAccent="domains."
          subtitle="Long-term computational categories defining current investigations and development goals."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line border-t border-b border-line">
          {LAB_DOMAINS.map((domain) => (
            <div
              key={domain.id}
              className="bg-bg hover:bg-bg-2 p-7 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-baseline justify-between mb-3 pb-3 border-b border-line">
                  <span className="font-serif italic text-xl text-accent">
                    {domain.code}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
                    {domain.status}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-fg mb-1.5">
                  {domain.name}
                </h3>
                <p className="font-serif italic text-sm text-accent/90 mb-3">
                  {domain.tagline}
                </p>
                <p className="text-xs sm:text-sm text-fg-soft leading-relaxed mb-4">
                  {domain.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2 mb-4">
                  {domain.subtopics.map((topic) => (
                    <span
                      key={topic}
                      className="font-mono text-[10px] text-fg-soft border border-line px-2 py-0.5 rounded-[2px]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-line flex items-center justify-between font-mono text-[11px] text-fg-muted">
                <span>Active: {domain.activeProjects.join(', ')}</span>
                <span>{domain.experimentCount} Sweeps</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-10 border-t border-b border-line flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-accent font-mono text-[11px] uppercase tracking-[0.18em]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Computational Visualizer</span>
          </div>
          <h3 className="font-display text-2xl font-bold text-fg">
            Interactive Experiments on{' '}
            <span className="font-serif italic font-normal text-gilded">ByteLogic.</span>
          </h3>
          <p className="font-sans text-sm text-fg-soft leading-relaxed">
            Step through dynamic K-Means expectation-maximization manifolds, inspect geometric partitions, and evaluate algorithmic behavior live inside ByteLogic.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            href="/bytelogic/concepts/k-means"
            className="px-4 py-2.5 border border-accent bg-accent/10 hover:bg-accent/20 text-accent font-mono text-xs uppercase tracking-wider inline-flex items-center gap-2 rounded-[2px] transition-colors"
          >
            Launch K-Means Manifold
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/bytelogic"
            className="px-4 py-2.5 border border-line bg-bg-2 hover:border-line-strong text-fg-soft hover:text-fg font-mono text-xs uppercase tracking-wider inline-flex items-center gap-2 rounded-[2px] transition-colors"
          >
            Explore ByteLogic
          </Link>
        </div>
      </section>
    </div>
  );
}
