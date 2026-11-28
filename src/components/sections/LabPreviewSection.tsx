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
      className="py-20 sm:py-28 border-b border-line relative bg-bg-2 scroll-mt-16"
    >
      {/* Subtle architectural transition hairline */}
      <div className="border-b border-line bg-bg/70 py-2.5 mb-14">
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-signal-pulse" />
            <span>ENTERING SECTOR 04 // COMPUTATIONAL LABORATORY</span>
          </div>
          <div className="flex items-center gap-4">
            <span>{LAB_DOMAINS.length} RESEARCH DOMAINS</span>
            <span className="text-line-strong">|</span>
            <span className="text-accent">{LAB_EXPERIMENTS.length} EMPIRICAL SWEEPS</span>
          </div>
        </div>
      </div>

      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="lab-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeader
            number="04"
            tag="Laboratory // Research & Interactive Simulation"
            title="The Engineering Lab"
            subtitle="Explorations across artificial intelligence, low-level systems programming, computational mathematics, GPU graphics pipelines, and real-time physical solvers."
            className="mb-0"
          />

          <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
            <Link href="/lab">
              <Button variant="secondary" size="md">
                <FlaskConical className="w-3.5 h-3.5 text-accent" />
                <span>Full Lab Archive</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
            <Link href="/bytelogic">
              <Button variant="ghost" size="md">
                <Sparkles className="w-3.5 h-3.5 text-accent" />
                <span>Launch ByteLogic</span>
              </Button>
            </Link>
          </div>
        </div>

        {/* Interactive 4-Module Computational Sandbox */}
        <div className="lab-reveal mb-14">
          <LabWorkbench />
        </div>

        {/* 6 Core Research Domains (Swiss Architectural Index Grid) */}
        <div className="lab-reveal">
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-line">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">
              Active Research Domains (01–06)
            </span>
            <span className="font-mono text-[11px] text-fg-muted hidden sm:inline">
              Theory · Numerics · C++ / Vulkan · ML Inference
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {LAB_DOMAINS.map((domain) => (
              <Link
                key={domain.id}
                href="/lab"
                className="group p-5 bg-bg border border-line hover:border-accent-line rounded-[2px] flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-line">
                    <span className="font-mono text-[11px] text-accent font-semibold tracking-wider">
                      DOMAIN {domain.code}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
                      {domain.experimentCount} Sweeps
                    </span>
                  </div>

                  <h3 className="font-display text-base font-semibold text-fg group-hover:text-accent transition-colors mb-1.5">
                    {domain.name}
                  </h3>
                  <p className="font-mono text-[11px] text-fg-muted mb-2.5">
                    {domain.tagline}
                  </p>
                  <p className="text-xs text-fg-soft leading-relaxed mb-4">
                    {domain.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {domain.subtopics.slice(0, 3).map((topic) => (
                      <span
                        key={topic}
                        className="font-mono text-[10px] text-fg-soft bg-surface/80 border border-line px-2 py-0.5 rounded-[2px]"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                  <div className="pt-2.5 border-t border-line flex items-center justify-between font-mono text-[10px] text-fg-muted">
                    <span>Linked: {domain.activeProjects.join(', ')}</span>
                    <ArrowRight className="w-3 h-3 text-fg-muted group-hover:text-accent group-hover:translate-x-0.5 transition-all" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
