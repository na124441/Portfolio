'use client';

import React, { useEffect, useRef } from 'react';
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
import { ArrowRight, ArrowUpRight, Cpu, ShieldCheck, Zap, Layers, Activity } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/* Custom Swiss Technical SVG Diagrams for Applied Engineering Systems */
const MindlitePipelineDiagram: React.FC = () => (
  <svg
    viewBox="0 0 420 132"
    className="w-full h-auto select-none"
    role="img"
    aria-label="MINDLITE C++20 SIMD inference latency comparison"
  >
    <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
      <line x1="16" y1="26" x2="404" y2="26" />
      <line x1="16" y1="68" x2="404" y2="68" />
      <line x1="16" y1="110" x2="404" y2="110" />
    </g>
    <text x="16" y="18" fill="#69788E" fontSize="9" fontFamily="monospace">
      INFERENCE LATENCY PROFILE (RELATIVE TO PYTORCH BASELINE)
    </text>

    {/* Baseline PyTorch Bar */}
    <text x="16" y="47" fill="#A0AEC0" fontSize="10" fontFamily="monospace">PyTorch Baseline</text>
    <rect x="138" y="37" width="210" height="14" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.14)" />
    <text x="356" y="48" fill="#A0AEC0" fontSize="10" fontFamily="monospace">1.0x</text>

    {/* MINDLITE C++20 INT8 Bar */}
    <text x="16" y="88" fill="#F5F7FC" fontSize="10" fontFamily="monospace" fontWeight="bold">MINDLITE C++20</text>
    <rect x="138" y="78" width="62" height="14" fill="rgba(112,183,255,0.22)" stroke="#70B7FF" />
    <rect x="138" y="78" width="4" height="14" fill="#70B7FF" />
    <text x="208" y="89" fill="#70B7FF" fontSize="10" fontFamily="monospace" fontWeight="bold">
      3.4x FASTER · &lt;15MB
    </text>

    {/* Contiguous Cache Line Representation */}
    <text x="16" y="124" fill="#69788E" fontSize="8.5" fontFamily="monospace">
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
    <text x="12" y="18" fill="#69788E" fontSize="9" fontFamily="monospace">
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
          fill={pass.active ? 'rgba(112,183,255,0.12)' : '#080B12'}
          stroke={pass.active ? '#70B7FF' : 'rgba(255,255,255,0.14)'}
        />
        <text x={pass.x + 8} y="56" fill="#F5F7FC" fontSize="9" fontFamily="monospace" fontWeight="bold">
          {pass.label}
        </text>
        <text x={pass.x + 8} y="74" fill={pass.active ? '#70B7FF' : '#A0AEC0'} fontSize="8.5" fontFamily="monospace">
          {pass.sub}
        </text>
        {idx < 3 && (
          <line x1={pass.x + pass.w} y1="62" x2={pass.x + pass.w + 12} y2="62" stroke="#70B7FF" strokeWidth="1.2" />
        )}
      </g>
    ))}
    <line x1="12" y1="106" x2="368" y2="106" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
    <rect x="12" y="103" width="142" height="6" fill="#70B7FF" />
    <text x="12" y="124" fill="#A0AEC0" fontSize="8.5" fontFamily="monospace">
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
    <text x="12" y="18" fill="#69788E" fontSize="9" fontFamily="monospace">
      SPATIAL-TEMPORAL GRAPH IMPUTATION (99.4% RECOVERY)
    </text>
    {/* Graph Edges */}
    <g stroke="rgba(160,174,192,0.28)" strokeWidth="1.2">
      <line x1="65" y1="60" x2="155" y2="46" />
      <line x1="65" y1="60" x2="145" y2="112" />
      <line x1="155" y1="46" x2="255" y2="78" stroke="#70B7FF" strokeDasharray="3 3" />
      <line x1="145" y1="112" x2="255" y2="78" stroke="#70B7FF" strokeDasharray="3 3" />
      <line x1="255" y1="78" x2="355" y2="56" />
      <line x1="255" y1="78" x2="350" y2="118" />
      <line x1="155" y1="46" x2="355" y2="56" strokeOpacity="0.4" />
    </g>
    {/* Live Telemetry Nodes */}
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
          fill={node.state === 'recovered' ? 'rgba(112,183,255,0.14)' : '#0E1420'}
          stroke={node.state === 'recovered' ? '#70B7FF' : 'rgba(255,255,255,0.22)'}
          strokeWidth={node.state === 'recovered' ? '1.8' : '1.2'}
          strokeDasharray={node.state === 'recovered' ? '3 2' : undefined}
        />
        <text
          x={node.cx}
          y={node.cy + 3.5}
          textAnchor="middle"
          fill={node.state === 'recovered' ? '#70B7FF' : '#F5F7FC'}
          fontSize="9"
          fontFamily="monospace"
          fontWeight="bold"
        >
          {node.label}
        </text>
      </g>
    ))}
    <text x="12" y="146" fill="#A0AEC0" fontSize="8.5" fontFamily="monospace">
      N3* DROPPED PACKET RECONSTRUCTED VIA DYNAMIC GAT + KALMAN PRIOR
    </text>
  </svg>
);

export const ProjectsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('.project-case-reveal').forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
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
      project: ADCTM_PROJECT,
      code: 'CASE STUDY // 01',
      tagline: 'Hyperscale Thermal Control · Fourier Neural Operators · Safe RL',
      metrics: [
        { label: 'Energy Reduction', value: '28.4%', note: 'Safe-SAC vs PID baseline' },
        { label: 'Surrogate Latency', value: '4.1 ms', note: 'Zero-shot FNO spectral solve' },
        { label: 'Safety Violations', value: '0.000%', note: 'Analytical CBF barrier shield' },
        { label: 'CFD Acceleration', value: '48,000x', note: 'Over 1.2M cell finite volume' },
      ],
      pipeline: [
        { step: '00', name: 'Telemetry Bus', spec: '256 Nodes @ 10Hz', icon: Activity },
        { step: '01', name: 'FNO Surrogate', spec: '3D Heat Flux · 4.1ms', icon: Zap },
        { step: '02', name: 'Safe SAC Agent', spec: 'Continuous Control · 1.2ms', icon: Cpu },
        { step: '03', name: 'Barrier Shield', spec: 'OSQP Quadratic Program · 0.3ms', icon: ShieldCheck },
        { step: '04', name: 'VFD Dispatch', spec: '4-20mA Hardware Actuation', icon: Layers },
      ],
      invariants: [
        'Hard Control Barrier Functions guarantee zero overshoot beyond the 27.0°C ASHRAE thermal envelope.',
        'Decoupled telemetry ingestion runs asynchronously at 10Hz via ZeroMQ to safeguard real-time control deadlines.',
        'Spectral Fourier Neural Operator evaluates 3D convection thermodynamics in constant time without meshing.',
      ],
      visual: <AdctmControlLoopSvg compact />,
      primaryCta: {
        label: 'Explore Full Case Study & Live Simulator',
        href: '/projects/adctm',
      },
      secondaryCta: {
        label: 'Research Architecture',
        href: 'https://github.com/na124441/ADCTM',
      },
    },
    {
      project: SPACECRAFT_PROJECT,
      code: 'CASE STUDY // 02',
      tagline: 'Deep-Space Telemetry · Extreme Value Theory · Bare-Metal ARM',
      metrics: [
        { label: 'Inference Latency', value: '4.2 ms', note: 'Bare-metal ARM Cortex-M4' },
        { label: 'Static SRAM', value: '48 KB', note: 'Zero heap allocation runtime' },
        { label: 'Anomaly F1-Score', value: '99.1%', note: 'Heavy-tail EVT pre-filtering' },
        { label: 'Worst-Case WCET', value: '100%', note: 'Strict deterministic bounds' },
      ],
      pipeline: [
        { step: '00', name: 'Avionics Bus', spec: '100Hz RTOS Telemetry', icon: Activity },
        { step: '01', name: 'EVT Pre-Filter', spec: 'Heavy-Tail Generalized Pareto', icon: Zap },
        { step: '02', name: 'Sparse INT8 GAT', spec: 'Graph Attention Network', icon: Cpu },
        { step: '03', name: 'Anomaly Isolator', spec: 'Subsystem Root-Cause Attribution', icon: ShieldCheck },
        { step: '04', name: 'Safe Fallback', spec: 'Deterministic Attitude Guard', icon: Layers },
      ],
      invariants: [
        'Zero dynamic heap allocation: all tensor buffers pre-allocated statically at compile time.',
        'Extreme Value Theory (EVT) statistical pre-filtering for heavy-tailed aerospace radiation events.',
        'Quantized INT8 graph message passing verified for radiation-hardened space-grade microcontrollers.',
      ],
      visual: <SpacecraftAvionicsSvg compact />,
      primaryCta: {
        label: 'Read Architecture Case Study',
        href: '/projects/self-aware-spacecraft',
      },
      secondaryCta: {
        label: 'Avionics Notes',
        href: SPACECRAFT_PROJECT.links[0]?.url || 'https://github.com/nayantsrivastava',
      },
    },
  ];

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-20 sm:py-28 border-b border-line relative scroll-mt-16"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          number="02"
          tag="ENGINEERING / FLAGSHIP CASE STUDIES"
          title="Engineered Systems & Research Architecture"
          subtitle="Autonomous reinforcement learning, radiation-tolerant neural avionics, and low-level C++ runtimes evaluated under physical, thermodynamic, and hardware constraints."
        />

        {/* ================================================================= */}
        {/* TIER S: FLAGSHIP ARCHITECTURAL CASE STUDIES                      */}
        {/* ================================================================= */}
        <div className="space-y-14 mb-20">
          {FLAGSHIP_DATA.map(
            ({ project, code, tagline, metrics, pipeline, invariants, visual, primaryCta, secondaryCta }) => (
              <article
                key={project.slug}
                className="project-case-reveal bg-bg-2 border border-line hover:border-line-strong transition-colors p-6 sm:p-8 lg:p-10 corner-brackets space-y-8"
              >
                {/* Top Metadata Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-line">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Badge variant="gold" size="sm">
                      TIER S · FLAGSHIP
                    </Badge>
                    <span className="font-mono text-[11px] text-fg-muted">{code}</span>
                    <span className="text-line-strong hidden sm:inline">/</span>
                    <span className="font-mono text-[11px] text-fg-soft">{project.timeline}</span>
                    <span className="hidden md:inline text-line-strong">·</span>
                    <span className="hidden md:inline font-mono text-[11px] text-fg-muted">
                      {project.role}
                    </span>
                  </div>
                  <div className="font-mono text-[11px] text-accent tracking-wider uppercase">
                    {project.status}
                  </div>
                </div>

                {/* Title, Thesis, and Category Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-8 space-y-3">
                    <div className="font-mono text-[11px] text-accent uppercase tracking-[0.16em]">
                      {tagline}
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-fg leading-[1.1] tracking-[-0.025em]">
                      {project.title}
                    </h3>
                    <p className="font-sans text-sm sm:text-base text-fg font-medium leading-relaxed">
                      {project.oneLineThesis}
                    </p>
                    <p className="font-sans text-sm text-fg-soft leading-relaxed max-w-3xl">
                      {project.shortDescription}
                    </p>
                  </div>

                  {/* Category + Role Summary Column */}
                  <div className="lg:col-span-4 p-4 bg-bg border border-line space-y-3">
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
                      Domains &amp; Constraints
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.category.map((cat) => (
                        <Badge key={cat} variant="outline" size="sm">
                          {cat}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 4-Column Quantitative Benchmark Metrics */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  {metrics.map((m, mIdx) => (
                    <div
                      key={m.label}
                      className="p-4 bg-bg border border-line hover:border-accent-line transition-colors relative"
                    >
                      {mIdx === 0 && (
                        <div className="absolute top-0 left-0 right-0 h-[2px] bg-accent" aria-hidden="true" />
                      )}
                      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted mb-1.5">
                        {m.label}
                      </div>
                      <div className="font-mono text-2xl sm:text-3xl font-bold text-accent tabular-nums tracking-tight">
                        {m.value}
                      </div>
                      <div className="font-mono text-[11px] text-fg-soft mt-1.5 leading-snug">
                        {m.note}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Prominent Interactive Technical Visualization */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
                    <span>Interactive Architecture &amp; Telemetry Schematic</span>
                    <span className="text-accent">Click subsystem nodes to inspect</span>
                  </div>
                  {visual}
                </div>

                {/* 5-Stage Execution Pipeline */}
                <div className="p-4 sm:p-5 bg-bg border border-line space-y-3">
                  <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-fg-muted flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" aria-hidden="true" />
                      End-to-End Execution Pipeline
                    </span>
                    <span className="text-accent">Deterministic Signal Flow</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5 font-mono">
                    {pipeline.map((node, i) => {
                      const IconComponent = node.icon;
                      return (
                        <div
                          key={node.step}
                          className="p-3 bg-bg-2 border border-line flex flex-col justify-between relative hover:border-accent-line transition-colors"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[10px] text-accent font-bold tabular-nums">
                              {node.step}
                            </span>
                            <IconComponent className="w-3.5 h-3.5 text-fg-muted" />
                          </div>
                          <div>
                            <div className="text-xs text-fg font-semibold leading-tight">
                              {node.name}
                            </div>
                            <div className="text-[10px] text-fg-soft mt-1 leading-tight">
                              {node.spec}
                            </div>
                          </div>
                          {i < pipeline.length - 1 && (
                            <div
                              className="hidden sm:block absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 text-fg-muted pointer-events-none text-[10px]"
                              aria-hidden="true"
                            >
                              →
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Engineering Principles */}
                <div className="space-y-2.5">
                  <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-fg-muted">
                    Engineering Principles &amp; Invariants
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {invariants.map((inv, i) => (
                      <div
                        key={i}
                        className="text-xs font-sans text-fg-soft bg-bg border-l-2 border-accent pl-3.5 pr-3 py-2.5 leading-relaxed"
                      >
                        <span className="font-mono text-[10px] text-accent block mb-1">
                          PRINCIPLE 0{i + 1}
                        </span>
                        {inv}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stack & Links Footer */}
                <div className="pt-5 border-t border-line flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5 items-center">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted mr-1">
                      Stack:
                    </span>
                    {project.technologies.flatMap((tech) =>
                      tech.items.slice(0, 3).map((item) => (
                        <Badge key={item} variant="outline" size="sm">
                          {item}
                        </Badge>
                      ))
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <Button href={secondaryCta.href} variant="outline" size="sm" isExternal>
                      <span>{secondaryCta.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Button>
                    <Button href={primaryCta.href} variant="primary" size="sm">
                      <span>{primaryCta.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              </article>
            )
          )}
        </div>

        {/* ================================================================= */}
        {/* TIER A: APPLIED ENGINEERING SYSTEMS (DIFFERENTIATED LAYOUTS)      */}
        {/* ================================================================= */}
        <div>
          <div className="flex items-center gap-3 mb-8 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
            <span className="text-accent font-semibold">[ 03 ]</span>
            <span>APPLIED RUNTIMES, GRAPHICS &amp; DISTRIBUTED TELEMETRY // TIER A</span>
            <div className="h-px flex-1 bg-line" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* 1. MINDLITE — 7 Columns */}
            <article className="project-case-reveal lg:col-span-7 bg-bg-2 border border-line hover:border-accent-line transition-colors p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-line">
                  <span className="font-mono text-[10px] text-accent uppercase tracking-[0.16em] font-semibold">
                    C++20 RUNTIME &amp; QUANTIZATION
                  </span>
                  <span className="font-mono text-[10px] text-fg-muted">
                    {MINDLITE_PROJECT.status} · {MINDLITE_PROJECT.timeline}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
                  <div className="sm:col-span-8 space-y-2">
                    <h4 className="font-display text-xl sm:text-2xl font-bold text-fg leading-snug">
                      MINDLITE
                    </h4>
                    <p className="font-sans text-sm text-fg font-medium leading-snug">
                      {MINDLITE_PROJECT.oneLineThesis}
                    </p>
                    <p className="font-sans text-xs text-fg-soft leading-relaxed">
                      {MINDLITE_PROJECT.shortDescription}
                    </p>
                  </div>

                  <div className="sm:col-span-4 p-3.5 bg-bg border border-line space-y-2">
                    <div>
                      <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">
                        Inference Speedup
                      </div>
                      <div className="font-mono text-2xl font-bold text-accent tabular-nums">
                        3.4x
                      </div>
                    </div>
                    <div className="pt-2 border-t border-line font-mono text-[10px] text-fg-soft">
                      &lt; 15 MB Binary · 45k samples/s
                    </div>
                  </div>
                </div>

                {/* Custom SIMD Diagram */}
                <div className="p-3.5 bg-bg border border-line">
                  <MindlitePipelineDiagram />
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {['Zero External Dependencies', 'SIMD (AVX2/NEON)', 'INT8 Quantization', 'CMake'].map(
                    (tag) => (
                      <Badge key={tag} variant="outline" size="sm">
                        {tag}
                      </Badge>
                    )
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-line flex flex-wrap items-center justify-between gap-3">
                <Button href={`/projects/${MINDLITE_PROJECT.slug}`} variant="secondary" size="sm">
                  <span>Read Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
                <Button href={MINDLITE_PROJECT.links[0]?.url || '#'} variant="ghost" size="sm" isExternal>
                  <span>Source &amp; Benchmarks</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Button>
              </div>
            </article>

            {/* 2. OMNIX ENGINE — 5 Columns */}
            <article className="project-case-reveal lg:col-span-5 bg-bg-2 border border-line hover:border-accent-line transition-colors p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-line">
                  <span className="font-mono text-[10px] text-accent uppercase tracking-[0.16em] font-semibold">
                    GRAPHICS &amp; COMPUTE ENGINE
                  </span>
                  <span className="font-mono text-[10px] text-fg-muted">
                    {OMNIX_PROJECT.status}
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-4">
                  <h4 className="font-display text-xl sm:text-2xl font-bold text-fg leading-snug">
                    OMNIX ENGINE
                  </h4>
                  <div className="text-right font-mono shrink-0">
                    <span className="text-xl font-bold text-accent tabular-nums">&lt; 1.8 ms</span>
                    <span className="block text-[9px] text-fg-muted uppercase">Frame Time</span>
                  </div>
                </div>

                <p className="font-sans text-xs sm:text-sm text-fg-soft leading-relaxed">
                  {OMNIX_PROJECT.shortDescription}
                </p>

                <div className="p-3.5 bg-bg border border-line">
                  <OmnixRenderGraphDiagram />
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {['Vulkan 1.3', 'Bindless Descriptors', 'VMA Pools', 'Data-Oriented ECS'].map((tag) => (
                    <Badge key={tag} variant="outline" size="sm">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-line flex flex-wrap items-center justify-between gap-3">
                <Button href={`/projects/${OMNIX_PROJECT.slug}`} variant="secondary" size="sm">
                  <span>Architecture</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
                <Button href={OMNIX_PROJECT.links[0]?.url || '#'} variant="ghost" size="sm" isExternal>
                  <span>Engine Specs</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Button>
              </div>
            </article>

            {/* 3. ASTRA — Full-Width Split Editorial Band (12 Columns) */}
            <article className="project-case-reveal lg:col-span-12 bg-bg-2 border border-line hover:border-accent-line transition-colors p-6 sm:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[10px] text-accent uppercase tracking-[0.16em] font-semibold">
                      DISTRIBUTED SYSTEMS &amp; GRAPH AI
                    </span>
                    <span className="text-line-strong">·</span>
                    <span className="font-mono text-[10px] text-fg-muted">
                      {ASTRA_PROJECT.status} · {ASTRA_PROJECT.timeline}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <h4 className="font-display text-xl sm:text-2xl font-bold text-fg">
                      ASTRA: Adaptive Spatial-Temporal Telemetry Reasoning
                    </h4>
                  </div>

                  <p className="font-sans text-sm text-fg font-medium leading-relaxed">
                    {ASTRA_PROJECT.oneLineThesis}
                  </p>
                  <p className="font-sans text-xs sm:text-sm text-fg-soft leading-relaxed">
                    {ASTRA_PROJECT.shortDescription}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {['Dynamic Graph Attention', 'Matrix Imputation', 'Kalman Filters', 'ZeroMQ', 'Protobuf', 'C++20'].map(
                      (tag) => (
                        <Badge key={tag} variant="outline" size="sm">
                          {tag}
                        </Badge>
                      )
                    )}
                  </div>

                  <div className="pt-3 flex flex-wrap items-center gap-3">
                    <Button href={`/projects/${ASTRA_PROJECT.slug}`} variant="secondary" size="sm">
                      <span>Read Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                    <Button href={ASTRA_PROJECT.links[0]?.url || '#'} variant="ghost" size="sm" isExternal>
                      <span>Research Prototype Code</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-3">
                  <div className="p-4 bg-bg border border-line">
                    <AstraTopologyDiagram />
                  </div>
                  <div className="grid grid-cols-2 gap-3 font-mono">
                    <div className="p-3 bg-bg border border-line">
                      <span className="text-[9px] uppercase tracking-wider text-fg-muted block">
                        Packet Recovery
                      </span>
                      <span className="text-xl font-bold text-accent tabular-nums">99.4%</span>
                    </div>
                    <div className="p-3 bg-bg border border-line">
                      <span className="text-[9px] uppercase tracking-wider text-fg-muted block">
                        Transport Stack
                      </span>
                      <span className="text-sm font-semibold text-fg">ZeroMQ · Linux</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* Repository Directory Footer Bar */}
        <div className="mt-10 p-6 sm:p-8 border border-line bg-bg-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <div className="font-mono text-xs text-accent uppercase tracking-[0.16em] mb-1.5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
              Full Engineering Repository Directory
            </div>
            <p className="font-sans text-sm text-fg-soft max-w-xl leading-relaxed">
              Explore complete benchmark suites, mathematical derivations, ablation studies, and historical system prototypes across all engineering domains.
            </p>
          </div>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 px-5 py-3 bg-accent text-accent-ink hover:bg-accent-hi font-mono text-xs font-semibold uppercase tracking-[0.14em] rounded-[2px] transition-colors whitespace-nowrap"
          >
            <span>View All Systems &amp; Archives</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};
