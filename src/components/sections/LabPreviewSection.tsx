'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LAB_DOMAINS, LAB_EXPERIMENTS } from '@/data/experiments';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { LabWorkbench } from '@/components/sections/LabWorkbench';
import { ArrowRight, FlaskConical, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const LabPreviewSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.lab-reveal',
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }, el);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="lab"
      ref={sectionRef}
      className="py-24 sm:py-32 border-b border-line relative bg-bg-2/40 scroll-mt-16"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="lab-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <SectionHeader
            number="04"
            tag={`Laboratory — ${LAB_DOMAINS.length} Domains · ${LAB_EXPERIMENTS.length} Empirical Sweeps`}
            title="The Computational"
            italicAccent="Lab."
            subtitle="Interactive numerical solvers across optimization manifolds, centroidal Voronoi partitioning, thermal PDEs, and lock-free command queues."
            className="mb-0"
          />

          <div className="flex flex-wrap items-center gap-4 flex-shrink-0">
            <Link href="/lab">
              <Button variant="secondary" size="md">
                <FlaskConical className="w-3.5 h-3.5 text-accent" />
                <span>Full Lab Archive</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
            <Link
              href="/bytelogic"
              className="editorial-link font-mono text-xs uppercase tracking-[0.14em] text-fg-soft hover:text-accent gap-1.5 py-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              <span>Launch ByteLogic</span>
            </Link>
          </div>
        </div>

        {/* Interactive 4-Module Computational Sandbox */}
        <div className="lab-reveal mb-16">
          <LabWorkbench />
        </div>

        {/* 6 Core Research Domains — Hairline Index Matrix */}
        <div className="lab-reveal">
          <div className="flex items-center justify-between pb-4 mb-0">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
              Active Research Domains (01–06)
            </span>
            <span className="font-mono text-[11px] text-fg-muted hidden sm:inline">
              Theory · Numerics · C++ / Vulkan · ML Inference
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-line border-t border-b border-line">
            {LAB_DOMAINS.map((domain) => (
              <Link
                key={domain.id}
                href="/lab"
                className="group p-6 sm:p-7 bg-bg hover:bg-bg-2 flex flex-col justify-between gap-6 transition-colors relative"
              >
                <span
                  className="absolute inset-x-0 top-0 h-[2px] bg-accent origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-baseline justify-between gap-2 pb-3 mb-4 border-b border-line">
                    <span className="font-serif italic text-xl text-accent">
                      {domain.code}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
                      {domain.experimentCount} Sweeps
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-fg group-hover:text-accent transition-colors mb-1.5">
                    {domain.name}
                  </h3>
                  <p className="font-serif italic text-sm text-fg-soft mb-2.5">
                    {domain.tagline}
                  </p>
                  <p className="text-xs text-fg-muted leading-relaxed">
                    {domain.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-line flex items-center justify-between font-mono text-[10px] text-fg-muted">
                  <span className="truncate">{domain.subtopics.slice(0, 3).join(' · ')}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-fg-muted group-hover:text-accent group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
