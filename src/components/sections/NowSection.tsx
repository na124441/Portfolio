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
      className="py-24 sm:py-32 border-b border-line relative scroll-mt-16"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeader
            number="05"
            tag="Current Focus — Operational Ledger"
            title="What I’m focused on"
            italicAccent="now."
            subtitle="Active engineering execution vectors, ongoing study, and open collaboration directions."
            className="mb-0"
          />

          <div className="flex items-center gap-6 font-mono text-xs flex-shrink-0">
            <Link
              href="/now"
              className="editorial-link text-fg-soft hover:text-accent gap-1.5 transition-colors py-1"
            >
              <span>Full /now Log</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/writing"
              className="editorial-link text-fg-soft hover:text-accent gap-1.5 transition-colors py-1"
            >
              <span>Writing Archive</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Open Editorial Operational Ledger (Zero Box Chrome) */}
        <div className="divide-y divide-line border-t border-b border-line">
          {NOW_FOCUS.map((item, idx) => {
            const isPrimary = idx === 0;
            const referenceText =
              isPrimary && latestLogDate
                ? `Updated ${latestLogDate}`
                : `0${idx + 1}`;

            return (
              <div
                key={item.key}
                className="now-row-reveal py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline hover:bg-bg-2/45 transition-colors group px-2 sm:px-4"
              >
                <div className="md:col-span-3 flex items-baseline gap-4">
                  <span className="font-serif italic text-lg text-accent/80 tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="font-display text-xl sm:text-2xl font-bold text-fg group-hover:text-accent transition-colors tracking-tight">
                    {item.label}
                  </span>
                </div>

                <div className="md:col-span-7 font-sans text-sm sm:text-base text-fg-soft group-hover:text-fg leading-relaxed transition-colors">
                  {item.description}
                </div>

                <div className="md:col-span-2 md:text-right font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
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
