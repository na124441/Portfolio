'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CURRENT_PROJECTS } from '@/data/portfolio';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/* Custom Visual Artworks per Project — Distinct identities, zero cloned cards */
const MindliteArtwork: React.FC = () => (
  <svg viewBox="0 0 320 96" className="w-full h-auto select-none" aria-hidden="true">
    <g stroke="rgba(255,255,255,0.08)" strokeWidth="1">
      {Array.from({ length: 8 }).map((_, i) => (
        <rect
          key={i}
          x={14 + i * 36}
          y={18}
          width={28}
          height={28}
          fill={i === 1 || i === 4 || i === 6 ? 'rgba(112,183,255,0.16)' : '#080B12'}
          stroke={i === 1 || i === 4 || i === 6 ? '#70B7FF' : 'rgba(255,255,255,0.12)'}
        />
      ))}
    </g>
    <text x="14" y="64" fill="#69788E" fontSize="8.5" fontFamily="monospace">
      SIMD AVX2/NEON PACKED INT8 LANES · &lt;15MB
    </text>
    <line x1="14" y1="78" x2="306" y2="78" stroke="rgba(255,255,255,0.09)" />
    <rect x="14" y="75" width="196" height="6" fill="#70B7FF" opacity="0.8" />
  </svg>
);

const OmnixArtwork: React.FC = () => (
  <svg viewBox="0 0 280 96" className="w-full h-auto select-none" aria-hidden="true">
    {/* Isometric Camera Frustum & Wireframe Plane */}
    <g fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1">
      <polygon points="48,74 140,26 232,74 140,88" stroke="#70B7FF" strokeOpacity="0.6" fill="rgba(112,183,255,0.04)" />
      <line x1="140" y1="14" x2="48" y2="74" strokeOpacity="0.35" />
      <line x1="140" y1="14" x2="232" y2="74" strokeOpacity="0.35" />
      <line x1="140" y1="14" x2="140" y2="88" strokeDasharray="2 3" stroke="#70B7FF" strokeOpacity="0.5" />
      <line x1="94" y1="50" x2="186" y2="50" strokeOpacity="0.25" />
    </g>
    <circle cx="140" cy="14" r="3" fill="#70B7FF" />
    <circle cx="118" cy="56" r="1.5" fill="#F5F7FC" />
    <circle cx="162" cy="58" r="1.5" fill="#F5F7FC" />
    <circle cx="142" cy="68" r="1.5" fill="#70B7FF" />
  </svg>
);

const ByteLogicArtwork: React.FC = () => (
  <svg viewBox="0 0 280 96" className="w-full h-auto select-none" aria-hidden="true">
    {/* Geometric Voronoi Partition Cells */}
    <g stroke="rgba(255,255,255,0.12)" strokeWidth="1" fill="none">
      <line x1="18" y1="16" x2="128" y2="82" stroke="#019AA2" strokeOpacity="0.55" />
      <line x1="128" y1="82" x2="220" y2="14" stroke="#70B7FF" strokeOpacity="0.55" />
      <line x1="128" y1="82" x2="140" y2="12" strokeDasharray="3 3" strokeOpacity="0.4" />
      <line x1="20" y1="52" x2="260" y2="52" strokeOpacity="0.15" />
    </g>
    <circle cx="72" cy="36" r="4" fill="#019AA2" />
    <circle cx="186" cy="34" r="4" fill="#70B7FF" />
    <circle cx="132" cy="68" r="4" fill="#F5F7FC" />
    <text x="16" y="88" fill="#69788E" fontSize="8.5" fontFamily="monospace">
      VORONOI MANIFOLDS · FIRST PRINCIPLES
    </text>
  </svg>
);

const AocArtwork: React.FC = () => (
  <svg viewBox="0 0 320 96" className="w-full h-auto select-none" aria-hidden="true">
    {/* Collaborative Git / Systems Branch Topology */}
    <line x1="24" y1="36" x2="296" y2="36" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
    <path d="M 76 36 C 96 36, 96 68, 124 68 L 214 68 C 242 68, 242 36, 264 36" fill="none" stroke="#70B7FF" strokeWidth="1.5" />
    {[
      { cx: 36, cy: 36, fill: '#F5F7FC' },
      { cx: 76, cy: 36, fill: '#70B7FF' },
      { cx: 146, cy: 36, fill: '#F5F7FC' },
      { cx: 264, cy: 36, fill: '#34D399' },
      { cx: 124, cy: 68, fill: '#70B7FF' },
      { cx: 184, cy: 68, fill: '#70B7FF' },
    ].map((n, i) => (
      <circle key={i} cx={n.cx} cy={n.cy} r="4.5" fill={n.fill} stroke="#080B12" strokeWidth="1.5" />
    ))}
    <text x="24" y="88" fill="#69788E" fontSize="8.5" fontFamily="monospace">
      OPEN SOURCE SPRINTS · C++ / RUST / ML SYSTEMS
    </text>
  </svg>
);

const LastTransistorWorldArtwork: React.FC = () => (
  <svg
    viewBox="0 0 760 280"
    className="w-full h-auto select-none"
    role="img"
    aria-label="Abstract procedural voxel elevation contours and acoustic vector field for Last Transistor"
  >
    <defs>
      <linearGradient id="ltHorizonGlow" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#70B7FF" stopOpacity="0.14" />
        <stop offset="65%" stopColor="#080B12" stopOpacity="0.02" />
        <stop offset="100%" stopColor="#05070C" stopOpacity="0.95" />
      </linearGradient>
      <linearGradient id="ltLineFade" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#F5F7FC" stopOpacity="0.03" />
        <stop offset="50%" stopColor="#70B7FF" stopOpacity="0.52" />
        <stop offset="100%" stopColor="#F5F7FC" stopOpacity="0.03" />
      </linearGradient>
    </defs>

    {/* Subtle atmospheric horizon band */}
    <rect x="0" y="0" width="760" height="280" fill="url(#ltHorizonGlow)" />

    {/* Procedural Topographic Elevation Ridges (SDF Contour Geometry) */}
    {[
      { yOff: 0, d: 'M 0 132 Q 120 112 220 124 T 420 96 T 610 118 T 760 108', op: 0.25, col: '#69788E' },
      { yOff: 18, d: 'M 0 148 Q 140 126 245 142 T 435 108 T 625 138 T 760 124', op: 0.36, col: '#A0AEC0' },
      { yOff: 36, d: 'M 0 164 Q 150 142 260 160 T 450 122 T 640 156 T 760 144', op: 0.55, col: '#70B7FF' },
      { yOff: 54, d: 'M 0 182 Q 165 158 280 176 T 465 142 T 655 174 T 760 164', op: 0.42, col: '#A0AEC0' },
      { yOff: 72, d: 'M 0 202 Q 170 184 295 198 T 485 166 T 670 196 T 760 188', op: 0.3, col: '#69788E' },
      { yOff: 92, d: 'M 0 224 Q 180 212 315 220 T 505 196 T 685 218 T 760 214', op: 0.2, col: '#69788E' },
      { yOff: 112, d: 'M 0 246 Q 190 238 330 244 T 520 228 T 700 242 T 760 238', op: 0.12, col: '#69788E' },
    ].map((ridge, idx) => (
      <path
        key={idx}
        d={ridge.d}
        fill="none"
        stroke={ridge.col}
        strokeOpacity={ridge.op}
        strokeWidth={idx === 2 ? '1.6' : '1'}
      />
    ))}

    {/* Vertical Architectural Survey Drop-Lines */}
    {[140, 260, 420, 560, 650].map((x, i) => (
      <line
        key={x}
        x1={x}
        y1={70 + (i % 2) * 20}
        x2={x}
        y2={250}
        stroke="rgba(255,255,255,0.06)"
        strokeDasharray="2 4"
      />
    ))}

    {/* Abstract Monolith / Signal Emitter Node */}
    <g transform="translate(450, 122)">
      <circle cx="0" cy="0" r="24" fill="none" stroke="rgba(112,183,255,0.22)" strokeDasharray="3 4" />
      <circle cx="0" cy="0" r="11" fill="none" stroke="#70B7FF" strokeOpacity="0.6" />
      <circle cx="0" cy="0" r="3" fill="#F5F7FC" />
      <line x1="-38" y1="0" x2="-14" y2="0" stroke="#70B7FF" strokeOpacity="0.45" />
      <line x1="14" y1="0" x2="38" y2="0" stroke="#70B7FF" strokeOpacity="0.45" />
    </g>

    {/* Subtle Acoustic / Spatial Ray Vectors */}
    <line x1="450" y1="122" x2="260" y2="160" stroke="url(#ltLineFade)" strokeWidth="1" />
    <line x1="450" y1="122" x2="640" y2="156" stroke="url(#ltLineFade)" strokeWidth="1" />

    {/* Corner Registration */}
    <text x="18" y="24" fill="#69788E" fontSize="9" fontFamily="monospace" letterSpacing="2">
      PROC_VOXEL_TERRAIN // DUAL_CONTOURING_SDF
    </text>
    <text x="18" y="264" fill="#69788E" fontSize="8.5" fontFamily="monospace" letterSpacing="1.5">
      CUSTOM C++ / VULKAN SIMULATION WORLD ARCHITECTURE
    </text>
  </svg>
);

const STATUS_STYLE: Record<string, string> = {
  Active: 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10',
  Development: 'text-accent border-accent-line bg-accent-soft',
  Building: 'text-sky-300 border-sky-400/30 bg-sky-400/10',
  'Long-term': 'text-fg-soft border-line-strong bg-surface',
};

export const CurrentlyBuildingSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.building-card-reveal',
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.building-card-reveal', { opacity: 1, y: 0 });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const mindlite = CURRENT_PROJECTS.find((p) => p.name === 'MINDLITE');
  const omnix = CURRENT_PROJECTS.find((p) => p.name === 'OMNIX ENGINE');
  const bytelogic = CURRENT_PROJECTS.find((p) => p.name === 'BYTELOGIC');
  const aoc = CURRENT_PROJECTS.find((p) => p.name === 'ATTACK ON CODE');
  const lastTransistor = CURRENT_PROJECTS.find((p) => p.name === 'LAST TRANSISTOR');

  return (
    <section
      id="currently-building"
      ref={sectionRef}
      className="py-20 sm:py-28 border-b border-line relative scroll-mt-16"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          number="03"
          tag="INITIATIVES / ACTIVE ENGINEERING"
          title="Currently Building"
          subtitle="Active AI runtimes, explicit graphics engines, interactive educational platforms, open-source initiatives, and long-term interactive world systems."
        />

        {/* Asymmetrical Bento Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* 01. MINDLITE (7 cols) */}
          {mindlite && (
            <Link
              href={mindlite.href || '/build#mindlite'}
              className="building-card-reveal lg:col-span-7 group bg-bg-2 border border-line hover:border-accent-line p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                    {mindlite.category}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2 py-0.5 border font-mono text-[10px] uppercase tracking-wider ${
                      STATUS_STYLE[mindlite.status]
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    {mindlite.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  <div className="sm:col-span-7 space-y-2">
                    <h3 className="font-display text-2xl font-bold text-fg group-hover:text-accent transition-colors">
                      {mindlite.name}
                    </h3>
                    <p className="font-sans text-sm text-fg-soft leading-relaxed">
                      {mindlite.description}. Zero-dependency C++20 inference runner with automated ablation sweeps.
                    </p>
                  </div>
                  <div className="sm:col-span-5 p-3 bg-bg border border-line">
                    <MindliteArtwork />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-line flex items-center justify-between font-mono text-[11px]">
                <span className="text-fg-muted">C++20 · INT8 Quantization · 3.4x Speedup</span>
                <span className="inline-flex items-center gap-1 text-fg group-hover:text-accent transition-colors">
                  Explore <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          )}

          {/* 02. OMNIX ENGINE (5 cols) */}
          {omnix && (
            <Link
              href={omnix.href || '/build#omnix'}
              className="building-card-reveal lg:col-span-5 group bg-bg-2 border border-line hover:border-accent-line p-6 sm:p-7 flex flex-col justify-between gap-5 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                    {omnix.category}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2 py-0.5 border font-mono text-[10px] uppercase tracking-wider ${
                      STATUS_STYLE[omnix.status]
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    {omnix.status}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-fg group-hover:text-accent transition-colors">
                  {omnix.name}
                </h3>
                <p className="font-sans text-sm text-fg-soft leading-relaxed">
                  {omnix.description} — bindless descriptors, VMA pools, and compute-driven simulation.
                </p>

                <div className="p-3 bg-bg border border-line">
                  <OmnixArtwork />
                </div>
              </div>

              <div className="pt-4 border-t border-line flex items-center justify-between font-mono text-[11px]">
                <span className="text-fg-muted">Vulkan 1.3 · 500k+ Particles</span>
                <span className="inline-flex items-center gap-1 text-fg group-hover:text-accent transition-colors">
                  Explore <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          )}

          {/* 03. BYTELOGIC (5 cols) */}
          {bytelogic && (
            <Link
              href={bytelogic.href || '/bytelogic'}
              className="building-card-reveal lg:col-span-5 group bg-bg-2 border border-line hover:border-[#019AA2]/60 p-6 sm:p-7 flex flex-col justify-between gap-5 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#019AA2]">
                    {bytelogic.category}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2 py-0.5 border font-mono text-[10px] uppercase tracking-wider ${
                      STATUS_STYLE[bytelogic.status]
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-300" />
                    {bytelogic.status}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-fg group-hover:text-[#019AA2] transition-colors">
                  {bytelogic.name}
                </h3>
                <p className="font-sans text-sm text-fg-soft leading-relaxed">
                  {bytelogic.description} — interactive mathematical proofs, Voronoi sandboxes, and 3D ASCII manifolds.
                </p>

                <div className="p-3 bg-bg border border-line">
                  <ByteLogicArtwork />
                </div>
              </div>

              <div className="pt-4 border-t border-line flex items-center justify-between font-mono text-[11px]">
                <span className="text-fg-muted">8 Domains · 7 Learning Paths</span>
                <span className="inline-flex items-center gap-1 text-fg group-hover:text-[#019AA2] transition-colors">
                  Launch Platform <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          )}

          {/* 04. ATTACK ON CODE (7 cols) */}
          {aoc && (
            <Link
              href={aoc.href || '/build#aoc'}
              className="building-card-reveal lg:col-span-7 group bg-bg-2 border border-line hover:border-accent-line p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                    {aoc.category}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2 py-0.5 border font-mono text-[10px] uppercase tracking-wider ${
                      STATUS_STYLE[aoc.status]
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    {aoc.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  <div className="sm:col-span-6 space-y-2">
                    <h3 className="font-display text-2xl font-bold text-fg group-hover:text-accent transition-colors">
                      {aoc.name}
                    </h3>
                    <p className="font-sans text-sm text-fg-soft leading-relaxed">
                      {aoc.description}. Systems mentorship, code review culture, and quarterly open-source engineering sprints.
                    </p>
                  </div>
                  <div className="sm:col-span-6 p-3 bg-bg border border-line">
                    <AocArtwork />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-line flex items-center justify-between font-mono text-[11px]">
                <span className="text-fg-muted">100+ Engineers Mentored · Quarterly Sprints</span>
                <span className="inline-flex items-center gap-1 text-fg group-hover:text-accent transition-colors">
                  Explore <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          )}

          {/* 05. LAST TRANSISTOR — Special Cinematic Dark Atmospheric Treatment (12 cols) */}
          {lastTransistor && (
            <div className="building-card-reveal lg:col-span-12 relative overflow-hidden bg-[#05070C] border border-line-strong corner-brackets">
              {/* Subtle atmospheric gradient */}
              <div
                className="absolute inset-0 pointer-events-none bg-[radial-gradient(60%_70%_at_75%_30%,rgba(112,183,255,0.08),transparent_70%)]"
                aria-hidden="true"
              />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center p-6 sm:p-8 lg:p-10">
                {/* Left Editorial Block */}
                <div className="lg:col-span-5 space-y-5">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.18em]">
                    <span className="px-2 py-0.5 border border-line-strong bg-bg text-fg-soft">
                      {lastTransistor.category}
                    </span>
                    <span className="text-fg-muted">/</span>
                    <span className="text-accent">{lastTransistor.status} Horizon</span>
                  </div>

                  <div className="space-y-2">
                    <div className="font-mono text-[10px] uppercase tracking-[0.26em] text-fg-muted">
                      AAA GAME-DEVELOPMENT INITIATIVE
                    </div>
                    <h3 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-[0.04em] uppercase text-fg leading-[1.02]">
                      {lastTransistor.name}
                    </h3>
                  </div>

                  <p className="font-sans text-sm sm:text-base text-fg-soft leading-relaxed">
                    {lastTransistor.description} — a multi-year synthesis of custom graphics pipelines, procedural voxel worlds, acoustic simulation, and autonomous entity systems.
                  </p>

                  <div className="grid grid-cols-2 gap-3 pt-1 font-mono text-[11px]">
                    <div className="p-3 bg-bg/80 border border-line">
                      <span className="text-fg-muted text-[9px] uppercase tracking-wider block">
                        Core Engine
                      </span>
                      <span className="text-fg font-semibold mt-0.5 block">
                        C++20 / Omnix Vulkan
                      </span>
                    </div>
                    <div className="p-3 bg-bg/80 border border-line">
                      <span className="text-fg-muted text-[9px] uppercase tracking-wider block">
                        Active Phase
                      </span>
                      <span className="text-accent font-semibold mt-0.5 block">
                        Architecture &amp; Engine
                      </span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <Link
                      href={lastTransistor.href || '/build#last-transistor'}
                      className="inline-flex items-center gap-2.5 px-5 py-3 border border-line-strong bg-bg hover:border-accent hover:text-accent text-fg font-mono text-xs uppercase tracking-[0.16em] transition-colors"
                    >
                      <span>Open Architecture Journal</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Right Atmospheric Procedural Artwork */}
                <div className="lg:col-span-7 border border-line bg-[#04060A] p-3 sm:p-4 relative">
                  <LastTransistorWorldArtwork />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
