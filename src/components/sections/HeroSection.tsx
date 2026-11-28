'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { PORTFOLIO_METADATA } from '@/data/portfolio';
import { ComputationalManifold } from '@/components/ui/ComputationalManifold';

const TECHNICAL_PILLARS = [
  { index: '01', title: 'ARTIFICIAL INTELLIGENCE' },
  { index: '02', title: 'SYSTEMS ENGINEERING' },
  { index: '03', title: 'COMPUTATIONAL MATHEMATICS' },
  { index: '04', title: 'GRAPHICS & SIMULATION' },
];

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.fromTo(
          '.hero-meta-stagger',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.06 }
        )
          .fromTo(
            '.hero-display-line',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 },
            '-=0.25'
          )
          .fromTo(
            '.hero-copy-reveal',
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.5, stagger: 0.07 },
            '-=0.35'
          )
          .fromTo(
            '.hero-visual-panel',
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: 0.65 },
            '-=0.5'
          )
          .fromTo(
            '.hero-index-bar',
            { opacity: 0 },
            { opacity: 1, duration: 0.45 },
            '-=0.3'
          );
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(
          [
            '.hero-meta-stagger',
            '.hero-display-line',
            '.hero-copy-reveal',
            '.hero-visual-panel',
            '.hero-index-bar',
          ],
          { opacity: 1, y: 0 }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleAnchorJump = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-dvh w-full flex flex-col justify-between border-b border-line pt-24 sm:pt-28 pb-6 sm:pb-8 overflow-x-clip"
    >
      {/* Main Container */}
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex-1 flex flex-col justify-between gap-10">
        {/* Top Editorial Coordinates Strip */}
        <div className="hero-meta-stagger flex flex-wrap items-center justify-between gap-4 pt-2 pb-4 border-b border-line font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 px-2.5 py-1 border border-line bg-bg-2 text-fg-soft">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 radar-dot" aria-hidden="true" />
              <span>{PORTFOLIO_METADATA.statusBadge}</span>
            </span>
            <span className="hidden sm:inline text-fg-muted">·</span>
            <span className="hidden sm:inline text-fg-soft">
              Open to Engineering &amp; Research
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span>{PORTFOLIO_METADATA.location}</span>
            <span className="text-line-strong">/</span>
            <span className="text-accent font-medium">SEC 01</span>
          </div>
        </div>

        {/* Two-Column Swiss Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center my-auto py-4">
          {/* Left Column: Oversized Editorial Identity & Actions */}
          <div className="lg:col-span-7 space-y-7">
            {/* Designation */}
            <div className="hero-meta-stagger flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
              <span className="h-px w-6 bg-accent" aria-hidden="true" />
              <span className="text-accent font-semibold">{PORTFOLIO_METADATA.role}</span>
            </div>

            {/* Oversized Editorial Name */}
            <h1 className="font-display font-bold tracking-[-0.04em] uppercase text-fg text-[clamp(2.75rem,7.2vw,6.15rem)] leading-[0.92]">
              <span className="hero-display-line block">NAYANT</span>
              <span className="hero-display-line block text-fg/92">SRIVASTAVA</span>
            </h1>

            {/* Thesis & Technical Introduction */}
            <div className="hero-copy-reveal space-y-3 max-w-2xl">
              <p className="font-sans text-lg sm:text-xl text-fg font-medium leading-snug">
                {PORTFOLIO_METADATA.thesis}
              </p>
              <p className="font-sans text-sm sm:text-base text-fg-soft leading-relaxed max-w-[58ch]">
                {PORTFOLIO_METADATA.tagline}
              </p>
            </div>

            {/* Primary Actions */}
            <div className="hero-copy-reveal flex flex-col sm:flex-row sm:items-center gap-3.5 pt-1">
              <a
                href="#projects"
                onClick={(e) => handleAnchorJump(e, 'projects')}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[46px] bg-accent text-accent-ink hover:bg-accent-hi font-mono text-xs font-semibold uppercase tracking-[0.14em] rounded-[2px] border border-accent transition-colors"
              >
                <span>Explore Engineering</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <a
                href="#lab"
                onClick={(e) => handleAnchorJump(e, 'lab')}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[46px] bg-bg-2 text-fg border border-line-strong hover:border-accent hover:text-accent font-mono text-xs uppercase tracking-[0.14em] rounded-[2px] transition-colors"
              >
                <span>Enter the Lab</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <Link
                href="/work"
                className="inline-flex items-center justify-center sm:justify-start gap-1.5 px-2 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted hover:text-fg transition-colors"
              >
                <span>Case Archive</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>

            {/* Concise Quantitative Snapshot */}
            <div className="hero-copy-reveal grid grid-cols-3 gap-4 pt-5 border-t border-line max-w-xl font-mono">
              <div>
                <div className="text-[10px] uppercase tracking-[0.14em] text-fg-muted">
                  ADCTM Cooling
                </div>
                <div className="text-lg sm:text-xl font-bold text-fg tabular-nums mt-0.5">
                  -28.4%
                </div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.14em] text-fg-muted">
                  Surrogate Solve
                </div>
                <div className="text-lg sm:text-xl font-bold text-accent tabular-nums mt-0.5">
                  4.1 ms
                </div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.14em] text-fg-muted">
                  Avionics SRAM
                </div>
                <div className="text-lg sm:text-xl font-bold text-fg tabular-nums mt-0.5">
                  48 KB
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Procedural 3D Manifold */}
          <div className="hero-visual-panel lg:col-span-5">
            <ComputationalManifold reducedMotion={prefersReducedMotion} />
          </div>
        </div>

        {/* Bottom Swiss Engineering Index Strip */}
        <div className="hero-index-bar pt-4 border-t border-line flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-muted">
              DISCIPLINE INDEX
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px]">
            {TECHNICAL_PILLARS.map((item) => (
              <span key={item.index} className="flex items-center gap-2">
                <span className="text-accent font-semibold tabular-nums">{item.index}</span>
                <span className="text-line-strong">/</span>
                <span className="text-fg-soft tracking-[0.08em]">{item.title}</span>
              </span>
            ))}
          </div>

          <a
            href="#projects"
            onClick={(e) => handleAnchorJump(e, 'projects')}
            className="hidden lg:inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted hover:text-accent transition-colors shrink-0"
          >
            <span>Scroll</span>
            <ArrowDown className="w-3 h-3 text-accent" />
          </a>
        </div>
      </div>
    </section>
  );
};
