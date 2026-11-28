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
    <div className="pt-28 sm:pt-32 pb-20 sm:pb-28 max-w-5xl mx-auto px-4 sm:px-6 space-y-20">
      {/* Header */}
      <div>
        <SectionHeader
          number="01"
          tag="Experiments // Research"
          title="The Engineering Laboratory"
          subtitle="Empirical investigations, numerical simulations, hypothesis tests, and interactive prototype systems across computational domains."
        />

        {/* Lab Telemetry Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 bg-bg-2 border border-line rounded-[3px] font-mono text-xs">
          <div>
            <div className="text-fg-muted uppercase tracking-widest text-[10px] mb-1">
              Active Domains
            </div>
            <div className="text-fg text-sm font-semibold">{LAB_DOMAINS.length} Research Areas</div>
          </div>
          <div>
            <div className="text-fg-muted uppercase tracking-widest text-[10px] mb-1">
              Documented Sweeps
            </div>
            <div className="text-accent text-sm font-semibold">{LAB_EXPERIMENTS.length} Published</div>
          </div>
          <div>
            <div className="text-fg-muted uppercase tracking-widest text-[10px] mb-1">
              Interactive Tools
            </div>
            <div className="text-fg text-sm font-semibold">ByteLogic & Sandbox</div>
          </div>
          <div>
            <div className="text-fg-muted uppercase tracking-widest text-[10px] mb-1">
              Methodology
            </div>
            <div className="text-fg text-sm font-semibold">Empirical Rigor</div>
          </div>
        </div>
      </div>

      {/* 01b. Interactive Computational Workbench */}
      <section className="space-y-6">
        <SectionHeader
          number="02"
          tag="Interactive // Solvers"
          title="Live Mathematical Workbench"
          subtitle="Run and perturb numerical optimization, Voronoi partitioning, discrete thermal Laplacian diffusion, and lock-free command queues directly in the browser."
        />
        <LabWorkbench />
      </section>

      {/* 02. Empirical Experiments Stream & Inspector */}
      <section className="space-y-8">
        <SectionHeader
          number="03"
          tag="Empirical Sweeps // Evidence"
          title="Documented Experiments"
          subtitle="Testing specific engineering hypotheses through measurement, ablation baselines, and synthetic stress injection. Expand any record to inspect source kernels."
        />

        <ExperimentInspector />
      </section>

      {/* 03. Research Domains Grid */}
      <section className="space-y-8">
        <SectionHeader
          number="04"
          tag="Foundations // Curricula"
          title="Research Domains"
          subtitle="Long-term computational categories defining current investigations and development goals."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {LAB_DOMAINS.map((domain) => (
            <div
              key={domain.id}
              className="bg-bg-2 border border-line hover:border-line-strong rounded-[3px] p-6 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs text-accent font-semibold">
                    DOMAIN {domain.code}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
                    {domain.status}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-fg mb-1.5">
                  {domain.name}
                </h3>
                <p className="font-mono text-xs text-accent/90 mb-3">
                  {domain.tagline}
                </p>
                <p className="text-xs sm:text-sm text-fg-soft leading-relaxed mb-4">
                  {domain.description}
                </p>

                {/* Subtopics chips */}
                <div className="flex flex-wrap gap-1.5 pt-2 mb-4">
                  {domain.subtopics.map((topic) => (
                    <span
                      key={topic}
                      className="font-mono text-[10px] text-fg-soft bg-surface border border-line px-2 py-0.5 rounded-[2px]"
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

      {/* 04. Interactive Visual Textbook Bridge */}
      <section className="p-6 sm:p-8 bg-bg-2 border border-accent-line rounded-[3px] space-y-4">
        <div className="flex items-center gap-2 text-accent font-mono text-xs uppercase tracking-widest">
          <Sparkles className="w-4 h-4" />
          <span>Interactive Computational Visualizer</span>
        </div>
        <h3 className="font-display text-xl font-bold text-fg">
          Interactive Experiments on ByteLogic
        </h3>
        <p className="font-sans text-sm text-fg-soft leading-relaxed max-w-2xl">
          Step through dynamic K-Means expectation-maximization manifolds, inspect interactive visualizations, and evaluate algorithmic behavior live inside ByteLogic.
        </p>
        <div className="pt-2 flex flex-wrap gap-3">
          <Link
            href="/bytelogic/concepts/k-means"
            className="px-4 py-2 border border-accent bg-accent/10 hover:bg-accent/20 text-accent font-mono text-xs uppercase tracking-wider inline-flex items-center gap-2 rounded-[2px] transition-colors"
          >
            Launch K-Means Manifold
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/bytelogic"
            className="px-4 py-2 border border-line bg-surface hover:border-line-strong text-fg-soft hover:text-fg font-mono text-xs uppercase tracking-wider inline-flex items-center gap-2 rounded-[2px] transition-colors"
          >
            Explore ByteLogic Hub
          </Link>
        </div>
      </section>
    </div>
  );
}
