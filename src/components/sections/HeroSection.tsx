'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { PORTFOLIO_METADATA } from '@/data/portfolio';
import { ComputationalManifold } from '@/components/ui/ComputationalManifold';

const TECHNICAL_PILLARS = [
  { index: '01', title: 'Artificial Intelligence' },
  { index: '02', title: 'Systems & C++20' },
  { index: '03', title: 'Computational Math' },
  { index: '04', title: 'Vulkan & Simulation' },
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
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.45, stagger: 0.06 }
        )
          .fromTo(
            '.hero-display-line',
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.65, stagger: 0.09 },
            '-=0.2'
          )
          .fromTo(
            '.hero-copy-reveal',
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.55, stagger: 0.07 },
            '-=0.35'
          )
          .fromTo(
            '.hero-visual-panel',
            { opacity: 0, scale: 0.96 },
            { opacity: 1, scale: 1, duration: 0.75 },
            '-=0.55'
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
          { opacity: 1, y: 0, scale: 1 }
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
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex-1 flex flex-col justify-between gap-10">
        {/* Quiet Editorial Margin Header */}
        <div className="hero-meta-stagger flex flex-wrap items-center justify-between gap-4 pt-1 pb-4 border-b border-line font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-accent radar-dot" aria-hidden="true" />
            <span className="text-fg-soft">{PORTFOLIO_METADATA.role}</span>
            <span className="hidden sm:inline text-line-strong">—</span>
            <span className="hidden sm:inline">{PORTFOLIO_METADATA.location}</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-fg-soft">Open to Engineering &amp; Research</span>
          </div>
        </div>

        {/* Asymmetric Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center my-auto py-4">
          {/* Left Column: Monumental Typography & Expressive Serif Thesis */}
          <div className="lg:col-span-7 space-y-7">
            <h1 className="font-display font-extrabold tracking-[-0.045em] uppercase text-fg text-[clamp(2.85rem,6.9vw,5.85rem)] leading-[0.89]">
              <span className="hero-display-line block">NAYANT</span>
              <span className="hero-display-line block text-fg/92">SRIVASTAVA</span>
            </h1>

            {/* Expressive Serif + Sans Editorial Thesis */}
            <div className="hero-copy-reveal space-y-3.5 max-w-2xl">
              <p className="font-serif italic text-[clamp(1.55rem,2.6vw,2.35rem)] text-fg leading-[1.18] tracking-[-0.01em]">
                Intelligent{' '}
                <span className="text-gilded">systems</span>, computational tools, and{' '}
                <span className="text-gilded">interactive worlds</span>.
              </p>
              <p className="font-sans text-sm sm:text-base text-fg-soft leading-relaxed max-w-[56ch]">
                {PORTFOLIO_METADATA.tagline}
              </p>
            </div>

            {/* Clean Primary & Editorial Secondary Actions */}
            <div className="hero-copy-reveal flex flex-wrap items-center gap-5 pt-1">
              <a
                href="#projects"
                onClick={(e) => handleAnchorJump(e, 'projects')}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[46px] bg-accent text-accent-ink hover:bg-accent-hi font-mono text-xs font-semibold uppercase tracking-[0.15em] rounded-[2px] border border-accent transition-colors"
              >
                <span>Selected Work</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <a
                href="#lab"
                onClick={(e) => handleAnchorJump(e, 'lab')}
                className="editorial-link py-2 font-mono text-xs uppercase tracking-[0.15em] text-fg hover:text-accent transition-colors"
              >
                Enter the Lab →
              </a>

              <Link
                href="/about"
                className="editorial-link py-2 font-mono text-xs uppercase tracking-[0.15em] text-fg-muted hover:text-fg transition-colors"
              >
                About &amp; Lineage
              </Link>
            </div>

            {/* Unboxed Hairline Evidence Strip */}
            <div className="hero-copy-reveal grid grid-cols-3 gap-6 pt-6 border-t border-line max-w-xl">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
                  ADCTM Cooling
                </div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-fg tabular-nums mt-1">
                  -28.4%
                </div>
              </div>
              <div className="border-l border-line pl-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
                  Surrogate Solve
                </div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-accent tabular-nums mt-1">
                  4.1 ms
                </div>
              </div>
              <div className="border-l border-line pl-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
                  Avionics SRAM
                </div>
                <div className="font-display text-2xl sm:text-3xl font-bold text-fg tabular-nums mt-1">
                  48 KB
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Borderless Portrait & Living Gilded Manifold */}
          <div className="hero-visual-panel lg:col-span-5">
            <ComputationalManifold reducedMotion={prefersReducedMotion} />
          </div>
        </div>

        {/* Bottom Editorial Discipline Index */}
        <div className="hero-index-bar pt-4 border-t border-line flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
            {TECHNICAL_PILLARS.map((item) => (
              <span key={item.index} className="inline-flex items-baseline gap-2">
                <span className="font-serif italic text-sm text-accent tabular-nums">
                  {item.index}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-soft">
                  {item.title}
                </span>
              </span>
            ))}
          </div>

          <a
            href="#projects"
            onClick={(e) => handleAnchorJump(e, 'projects')}
            className="hidden lg:inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted hover:text-accent transition-colors shrink-0"
          >
            <span>Scroll to Work</span>
            <ArrowDown className="w-3 h-3 text-accent" />
          </a>
        </div>
      </div>
    </section>
  );
};
