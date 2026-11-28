'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NOW_FOCUS } from '@/data/portfolio';
import { BUILD_LOG_ENTRIES } from '@/data/build-log';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const NowSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const latestLogDate = BUILD_LOG_ENTRIES[0]?.date;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.now-row-reveal',
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.06,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 82%',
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
      id="now"
      ref={sectionRef}
      className="py-20 sm:py-28 border-b border-line relative scroll-mt-16"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeader
            number="05"
            tag="Current Focus // Operational Ledger"
            title="Current Focus"
            subtitle="Active engineering execution vectors, study areas, and open collaboration directions."
            className="mb-0"
          />

          <div className="flex items-center gap-4 font-mono text-xs flex-shrink-0">
            <Link
              href="/now"
              className="text-fg-soft hover:text-accent inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Full /now Log</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <span className="text-line-strong">|</span>
            <Link
              href="/writing"
              className="text-fg-soft hover:text-accent inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Writing Archive</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Swiss Editorial Status Ledger */}
        <div className="bg-bg-2 border border-line rounded-[3px] divide-y divide-line">
          {/* Table Header Row (Desktop) */}
          <div className="hidden md:grid md:grid-cols-12 gap-6 px-6 py-3 bg-surface/50 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
            <div className="col-span-3">Index // Vector</div>
            <div className="col-span-7">Active Statement</div>
            <div className="col-span-2 text-right">Reference</div>
          </div>

          {NOW_FOCUS.map((item, idx) => {
            const isPrimary = idx === 0;
            const referenceText =
              isPrimary && latestLogDate
                ? `Log ${latestLogDate}`
                : `Vector 0${idx + 1}`;

            return (
              <div
                key={item.key}
                className="now-row-reveal px-5 sm:px-6 py-5 grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-6 items-baseline hover:bg-surface/35 transition-colors group"
              >
                {/* Category + Small Status Indicator */}
                <div className="md:col-span-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em]">
                  <span className="text-fg-muted text-[11px]">0{idx + 1}</span>
                  <span
                    className={`w-1.5 h-1.5 rounded-full transition-colors ${
                      isPrimary
                        ? 'bg-accent animate-signal-pulse'
                        : 'bg-accent/55 group-hover:bg-accent'
                    }`}
                  />
                  <span className="text-fg font-semibold group-hover:text-accent transition-colors">
                    {item.label}
                  </span>
                </div>

                {/* Clear Typographic Description */}
                <div className="md:col-span-7 text-sm sm:text-[15px] text-fg-soft group-hover:text-fg leading-relaxed transition-colors">
                  {item.description}
                </div>

                {/* Verified Metadata / Actual Date Only */}
                <div className="md:col-span-2 md:text-right font-mono text-[10px] uppercase tracking-wider text-fg-muted">
                  {referenceText}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
