'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ADCTM_PROJECT,
  SPACECRAFT_PROJECT,
  MINDLITE_PROJECT,
  OMNIX_PROJECT,
  ASTRA_PROJECT,
} from '@/data/projects';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { AdctmControlLoopSvg } from '@/components/ui/AdctmControlLoopSvg';
import { SpacecraftAvionicsSvg } from '@/components/ui/SpacecraftAvionicsSvg';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

/* Refined Technical Specimen Diagrams (Obsidian, Warm Bone & Gilded Amber) */
const MindlitePipelineDiagram: React.FC = () => (
  <svg
    viewBox="0 0 420 132"
    className="w-full h-auto select-none"
    role="img"
    aria-label="MINDLITE C++20 SIMD inference latency comparison"
  >
    <g stroke="rgba(243,239,230,0.06)" strokeWidth="1">
      <line x1="16" y1="26" x2="404" y2="26" />
      <line x1="16" y1="68" x2="404" y2="68" />
      <line x1="16" y1="110" x2="404" y2="110" />
    </g>
    <text x="16" y="18" fill="#767067" fontSize="9" fontFamily="monospace">
      INFERENCE LATENCY PROFILE (RELATIVE TO PYTORCH BASELINE)
    </text>

    <text x="16" y="47" fill="#B4AEA3" fontSize="10" fontFamily="monospace">PyTorch Baseline</text>
    <rect x="138" y="37" width="210" height="14" fill="rgba(243,239,230,0.06)" stroke="rgba(243,239,230,0.14)" />
    <text x="356" y="48" fill="#B4AEA3" fontSize="10" fontFamily="monospace">1.0x</text>

    <text x="16" y="88" fill="#F3EFE6" fontSize="10" fontFamily="monospace" fontWeight="bold">MINDLITE C++20</text>
    <rect x="138" y="78" width="62" height="14" fill="rgba(216,175,90,0.22)" stroke="#D8AF5A" />
    <rect x="138" y="78" width="4" height="14" fill="#D8AF5A" />
    <text x="208" y="89" fill="#D8AF5A" fontSize="10" fontFamily="monospace" fontWeight="bold">
      3.4x FASTER · &lt;15MB
    </text>

    <text x="16" y="124" fill="#767067" fontSize="8.5" fontFamily="monospace">
      CONTIGUOUS INT8 WEIGHT PACKING · AVX2 / NEON · ZERO HEAP CHURN
    </text>
  </svg>
);

const OmnixRenderGraphDiagram: React.FC = () => (
  <svg
    viewBox="0 0 380 132"
    className="w-full h-auto select-none"
    role="img"
    aria-label="Omnix Engine Vulkan 1.3 render graph frame budget"
  >
    <text x="12" y="18" fill="#767067" fontSize="9" fontFamily="monospace">
      VULKAN 1.3 RENDER GRAPH PASSES (&lt; 1.8 ms FRAME)
    </text>
    {[
      { x: 12, w: 78, label: 'ECS SYNC', sub: '0.28ms', active: false },
      { x: 102, w: 86, label: 'COMPUTE', sub: '500k pt', active: true },
      { x: 200, w: 86, label: 'CULLING', sub: 'Indirect', active: false },
      { x: 298, w: 70, label: 'BINDLESS', sub: '0.90ms', active: true },
    ].map((pass, idx) => (
      <g key={pass.label}>
        <rect
          x={pass.x}
          y="36"
          width={pass.w}
          height="52"
          fill={pass.active ? 'rgba(216,175,90,0.12)' : '#07080A'}
          stroke={pass.active ? '#D8AF5A' : 'rgba(243,239,230,0.14)'}
        />
        <text x={pass.x + 8} y="56" fill="#F3EFE6" fontSize="9" fontFamily="monospace" fontWeight="bold">
          {pass.label}
        </text>
        <text x={pass.x + 8} y="74" fill={pass.active ? '#D8AF5A' : '#B4AEA3'} fontSize="8.5" fontFamily="monospace">
          {pass.sub}
        </text>
        {idx < 3 && (
          <line x1={pass.x + pass.w} y1="62" x2={pass.x + pass.w + 12} y2="62" stroke="#D8AF5A" strokeWidth="1.2" />
        )}
      </g>
    ))}
    <line x1="12" y1="106" x2="368" y2="106" stroke="rgba(243,239,230,0.12)" strokeWidth="1" />
    <rect x="12" y="103" width="142" height="6" fill="#D8AF5A" />
    <text x="12" y="124" fill="#B4AEA3" fontSize="8.5" fontFamily="monospace">
      1.8 ms ACTUAL VS 16.6 ms (60 FPS) BUDGET
    </text>
  </svg>
);

const AstraTopologyDiagram: React.FC = () => (
  <svg
    viewBox="0 0 420 156"
    className="w-full h-auto select-none"
    role="img"
    aria-label="ASTRA distributed spatial-temporal graph recovery topology"
  >
    <text x="12" y="18" fill="#767067" fontSize="9" fontFamily="monospace">
      SPATIAL-TEMPORAL GRAPH IMPUTATION (99.4% RECOVERY)
    </text>
    <g stroke="rgba(180,174,163,0.28)" strokeWidth="1.2">
      <line x1="65" y1="60" x2="155" y2="46" />
      <line x1="65" y1="60" x2="145" y2="112" />
      <line x1="155" y1="46" x2="255" y2="78" stroke="#D8AF5A" strokeDasharray="3 3" />
      <line x1="145" y1="112" x2="255" y2="78" stroke="#D8AF5A" strokeDasharray="3 3" />
      <line x1="255" y1="78" x2="355" y2="56" />
      <line x1="255" y1="78" x2="350" y2="118" />
      <line x1="155" y1="46" x2="355" y2="56" strokeOpacity="0.4" />
    </g>
    {[
      { cx: 65, cy: 60, label: 'N0', state: 'ok' },
      { cx: 155, cy: 46, label: 'N1', state: 'ok' },
      { cx: 145, cy: 112, label: 'N2', state: 'ok' },
      { cx: 255, cy: 78, label: 'N3*', state: 'recovered' },
      { cx: 355, cy: 56, label: 'N4', state: 'ok' },
      { cx: 350, cy: 118, label: 'N5', state: 'ok' },
    ].map((node) => (
      <g key={node.label}>
        <circle
          cx={node.cx}
          cy={node.cy}
          r={node.state === 'recovered' ? 16 : 12}
          fill={node.state === 'recovered' ? 'rgba(216,175,90,0.14)' : '#0D0F13'}
          stroke={node.state === 'recovered' ? '#D8AF5A' : 'rgba(243,239,230,0.22)'}
          strokeWidth={node.state === 'recovered' ? '1.8' : '1.2'}
          strokeDasharray={node.state === 'recovered' ? '3 2' : undefined}
        />
        <text
          x={node.cx}
          y={node.cy + 3.5}
          textAnchor="middle"
          fill={node.state === 'recovered' ? '#D8AF5A' : '#F3EFE6'}
          fontSize="9"
          fontFamily="monospace"
          fontWeight="bold"
        >
          {node.label}
        </text>
      </g>
    ))}
    <text x="12" y="146" fill="#B4AEA3" fontSize="8.5" fontFamily="monospace">
      N3* DROPPED PACKET RECONSTRUCTED VIA DYNAMIC GAT + KALMAN PRIOR
    </text>
  </svg>
);

const APPLIED_SYSTEMS = [
  {
    id: 'mindlite',
    num: '03',
    project: MINDLITE_PROJECT,
    domain: 'C++20 Runtime & Quantization',
    headlineMetric: '3.4×',
    metricNote: 'vs PyTorch · <15MB binary · 45k samples/s',
    tags: ['C++20', 'SIMD AVX2/NEON', 'INT8 Quantization', 'Zero Dependencies'],
    diagram: <MindlitePipelineDiagram />,
    ctaLabel: 'Read Case Study',
    sourceLabel: 'Source & Benchmarks',
  },
  {
    id: 'omnix',
    num: '04',
    project: OMNIX_PROJECT,
    domain: 'Graphics & Compute Engine',
    headlineMetric: '< 1.8 ms',
    metricNote: 'Vulkan 1.3 frame budget · 500k+ particles',
    tags: ['Vulkan 1.3', 'Bindless Descriptors', 'VMA Pools', 'Data-Oriented ECS'],
    diagram: <OmnixRenderGraphDiagram />,
    ctaLabel: 'Explore Architecture',
    sourceLabel: 'Engine Specs',
  },
  {
    id: 'astra',
    num: '05',
    project: ASTRA_PROJECT,
    domain: 'Distributed Systems & Graph AI',
    headlineMetric: '99.4%',
    metricNote: 'Packet recovery · ZeroMQ + Protobuf',
    tags: ['Dynamic Graph Attention', 'Kalman Prior', 'ZeroMQ', 'C++20'],
    diagram: <AstraTopologyDiagram />,
    ctaLabel: 'Read Case Study',
    sourceLabel: 'Research Prototype',
  },
] as const;

export const ProjectsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedAppliedId, setSelectedAppliedId] = useState<string>('mindlite');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('.project-case-reveal').forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 22 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 86%',
                once: true,
              },
            }
          );
        });
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.project-case-reveal', { opacity: 1, y: 0 });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const FLAGSHIP_DATA = [
    {
      num: '01',
      project: ADCTM_PROJECT,
      discipline: 'Hyperscale Thermal Control · FNO + Safe RL',
      metrics: [
        { label: 'Cooling Energy', value: '-28.4%', note: 'Safe-SAC vs reactive PID' },
        { label: 'Surrogate Solve', value: '4.1 ms', note: 'Zero-shot FNO spectral field' },
        { label: 'Safety Breaches', value: '0.000%', note: 'OSQP control barrier shield' },
        { label: 'CFD Speedup', value: '48,000×', note: 'Over 1.2M cell finite volume' },
      ],
      invariants: [
        'Hard Control Barrier Functions enforce zero overshoot past the 27.0°C ASHRAE thermal envelope.',
        'Asynchronous 10Hz ZeroMQ telemetry ingestion protects real-time control loop deadlines.',
        'Spectral Fourier Neural Operator evaluates 3D convection dynamics without re-meshing.',
      ],
      visual: <AdctmControlLoopSvg compact />,
      primaryCta: {
        label: 'Launch Live Simulator & Case Study',
        href: '/projects/adctm',
      },
      secondaryCta: {
        label: 'GitHub',
        href: 'https://github.com/na124441/ADCTM',
      },
      flipOrder: false,
    },
    {
      num: '02',
      project: SPACECRAFT_PROJECT,
      discipline: 'Deep-Space Avionics · EVT + Bare-Metal ARM',
      metrics: [
        { label: 'Inference Latency', value: '4.2 ms', note: 'Bare-metal Cortex-M4' },
        { label: 'Static SRAM', value: '48 KB', note: 'Zero dynamic heap runtime' },
        { label: 'Anomaly F1', value: '99.1%', note: 'Heavy-tail EVT pre-filtering' },
        { label: 'WCET Bound', value: '100%', note: 'Deterministic execution lock' },
      ],
      invariants: [
        'Zero heap allocation: every tensor and adjacency buffer is statically fixed at compile time.',
        'Extreme Value Theory (POT) isolates cosmic-ray transients from genuine actuator wear.',
        'Quantized INT8 graph message passing verified for radiation-hardened microcontrollers.',
      ],
      visual: <SpacecraftAvionicsSvg compact />,
      primaryCta: {
        label: 'Read Avionics Case Study',
        href: '/projects/self-aware-spacecraft',
      },
      secondaryCta: {
        label: 'GitHub',
        href: SPACECRAFT_PROJECT.links[0]?.url || 'https://github.com/nayantsrivastava',
      },
      flipOrder: true,
    },
  ];

  const activeApplied =
    APPLIED_SYSTEMS.find((s) => s.id === selectedAppliedId) ?? APPLIED_SYSTEMS[0];

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-24 sm:py-32 border-b border-line relative scroll-mt-16"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          number="02"
          tag="Engineering — Selected Systems"
          title="Engineered Systems &"
          italicAccent="research."
          subtitle="Autonomous reinforcement learning, radiation-tolerant avionics, and bare-metal C++ runtimes evaluated under physical and hardware constraints."
        />

        {/* ================================================================= */}
        {/* TIER S: OPEN ASYMMETRIC EDITORIAL SPREADS                        */}
        {/* ================================================================= */}
        <div className="divide-y divide-line border-t border-b border-line">
          {FLAGSHIP_DATA.map(
            ({
              num,
              project,
              discipline,
              metrics,
              invariants,
              visual,
              primaryCta,
              secondaryCta,
              flipOrder,
            }) => (
              <article
                key={project.slug}
                className="project-case-reveal py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
              >
                {/* Narrative & Quantitative Rail (5 Cols) */}
                <div
                  className={cn(
                    'lg:col-span-5 space-y-6',
                    flipOrder ? 'lg:order-2' : 'lg:order-1'
                  )}
                >
                  <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
                    <div className="flex items-baseline gap-3.5">
                      <span className="font-serif italic text-4xl sm:text-5xl text-accent leading-none">
                        {num}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted">
                        Tier S · {project.timeline}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                      {project.status}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">
                      {discipline}
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-bold text-fg leading-[1.08] tracking-[-0.03em]">
                      {project.title}
                    </h3>
                    <p className="font-serif italic text-xl text-fg/95 leading-snug">
                      {project.oneLineThesis}
                    </p>
                    <p className="font-sans text-sm text-fg-soft leading-relaxed">
                      {project.shortDescription}
                    </p>
                  </div>

                  {/* Unboxed 2x2 Quantitative Hairline Ledger */}
                  <div className="grid grid-cols-2 gap-x-6 gap-y-5 pt-2">
                    {metrics.map((m, idx) => (
                      <div
                        key={m.label}
                        className={cn(
                          'pt-3 border-t',
                          idx === 0 ? 'border-accent' : 'border-line'
                        )}
                      >
                        <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-fg-muted">
                          {m.label}
                        </div>
                        <div className="font-display text-2xl sm:text-[1.7rem] font-bold text-fg tabular-nums mt-0.5">
                          <span className={idx === 0 ? 'text-accent' : ''}>{m.value}</span>
                        </div>
                        <div className="font-sans text-[11px] text-fg-soft mt-0.5 leading-snug">
                          {m.note}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Clean Margin Invariants (Zero Card Boxes) */}
                  <div className="pt-3 border-t border-line space-y-2.5">
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted">
                      Architectural Invariants
                    </div>
                    <ul className="space-y-2">
                      {invariants.map((inv, idx) => (
                        <li key={idx} className="flex items-baseline gap-3 text-xs sm:text-[13px] text-fg-soft leading-relaxed">
                          <span className="font-serif italic text-sm text-accent shrink-0">
                            0{idx + 1}
                          </span>
                          <span>{inv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <Button href={primaryCta.href} variant="primary" size="md">
                      <span>{primaryCta.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                    <a
                      href={secondaryCta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link py-2 font-mono text-xs uppercase tracking-[0.14em] text-fg-soft hover:text-accent transition-colors gap-1.5"
                    >
                      <span>{secondaryCta.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Interactive Telemetry & Architecture Stage (7 Cols) */}
                <div
                  className={cn(
                    'lg:col-span-7 space-y-3',
                    flipOrder ? 'lg:order-1' : 'lg:order-2'
                  )}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted">
                    <span>Interactive System Schematic</span>
                    <span className="text-accent">Select nodes to inspect</span>
                  </div>

                  {visual}

                  <div className="flex flex-wrap items-center gap-2 pt-2 font-mono text-[10px] text-fg-muted">
                    <span className="uppercase tracking-[0.16em] text-fg-soft mr-1">Stack:</span>
                    {project.technologies.flatMap((tech) =>
                      tech.items.slice(0, 3).map((item) => (
                        <span
                          key={item}
                          className="px-2 py-0.5 border border-line text-fg-soft"
                        >
                          {item}
                        </span>
                      ))
                    )}
                  </div>
                </div>
              </article>
            )
          )}
        </div>

        {/* ================================================================= */}
        {/* TIER A: INTERACTIVE APPLIED SYSTEMS EXHIBITION INDEX              */}
        {/* ================================================================= */}
        <div className="project-case-reveal pt-16 sm:pt-20">
          <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 mb-8 border-b border-line">
            <div className="flex items-baseline gap-3">
              <span className="font-serif italic text-xl text-accent">03–05</span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-fg tracking-tight">
                Applied Runtimes, Graphics &amp; Telemetry
              </h3>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted">
              Select a system to inspect architecture
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left 5 Cols: Interactive Index Rows */}
            <div className="lg:col-span-5 divide-y divide-line border-t border-b border-line">
              {APPLIED_SYSTEMS.map((sys) => {
                const isSelected = sys.id === activeApplied.id;
                return (
                  <button
                    key={sys.id}
                    type="button"
                    onClick={() => setSelectedAppliedId(sys.id)}
                    className={cn(
                      'w-full text-left py-6 px-3 sm:px-4 transition-colors cursor-pointer flex items-baseline justify-between gap-4 border-l-2',
                      isSelected
                        ? 'border-accent bg-bg-2/70'
                        : 'border-transparent hover:bg-bg-2/40 hover:border-line-strong'
                    )}
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-baseline gap-3">
                        <span
                          className={cn(
                            'font-serif italic text-lg',
                            isSelected ? 'text-accent' : 'text-fg-muted'
                          )}
                        >
                          {sys.num}
                        </span>
                        <span
                          className={cn(
                            'font-display text-xl sm:text-2xl font-bold tracking-tight',
                            isSelected ? 'text-fg' : 'text-fg-soft'
                          )}
                        >
                          {sys.project.slug === 'omnix-engine'
                            ? 'OMNIX ENGINE'
                            : sys.project.slug === 'mindlite'
                            ? 'MINDLITE'
                            : 'ASTRA'}
                        </span>
                      </div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted pl-7">
                        {sys.domain}
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div
                        className={cn(
                          'font-display text-xl font-bold tabular-nums',
                          isSelected ? 'text-accent' : 'text-fg-soft'
                        )}
                      >
                        {sys.headlineMetric}
                      </div>
                      <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">
                        {isSelected ? 'Active Specimen' : 'Inspect →'}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right 7 Cols: Live Specimen Stage */}
            <div className="lg:col-span-7 bg-bg-2/70 border border-line p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-line">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  {activeApplied.num} — {activeApplied.domain}
                </span>
                <span className="font-mono text-[11px] text-fg-muted">
                  {activeApplied.project.status} · {activeApplied.project.timeline}
                </span>
              </div>

              <div className="space-y-2.5">
                <h4 className="font-display text-2xl sm:text-3xl font-bold text-fg tracking-tight">
                  {activeApplied.project.title}
                </h4>
                <p className="font-serif italic text-lg sm:text-xl text-fg/90 leading-snug">
                  {activeApplied.project.oneLineThesis}
                </p>
                <p className="font-sans text-sm text-fg-soft leading-relaxed">
                  {activeApplied.project.shortDescription}
                </p>
              </div>

              <div className="p-4 bg-bg border border-line">
                {activeApplied.diagram}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {activeApplied.tags.map((tag) => (
                  <Badge key={tag} variant="outline" size="sm">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="pt-4 border-t border-line flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-[11px] text-fg-muted">
                  {activeApplied.metricNote}
                </span>

                <div className="flex items-center gap-4">
                  <Button
                    href={`/projects/${activeApplied.project.slug}`}
                    variant="secondary"
                    size="sm"
                  >
                    <span>{activeApplied.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                  {activeApplied.project.links[0]?.url && (
                    <a
                      href={activeApplied.project.links[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link font-mono text-[11px] uppercase tracking-wider text-fg-soft hover:text-accent gap-1"
                    >
                      <span>{activeApplied.sourceLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Archive Footer Link */}
        <div className="mt-14 pt-8 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-sans text-sm text-fg-soft max-w-xl">
            Full benchmark tables, failure autopsies, and mathematical derivations live inside the complete engineering directory.
          </p>
          <Link
            href="/work"
            className="editorial-link font-mono text-xs uppercase tracking-[0.16em] text-accent hover:text-accent-hi gap-2 shrink-0"
          >
            <span>Explore Full Archive</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};
