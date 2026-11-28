'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

interface CaseStudyFlightDeckHudProps {
  projectTitle: string;
  projectSlug: string;
  tier: string;
  status: string;
}

const SECTIONS = [
  { id: 'problem', label: '01. Problem' },
  { id: 'approach', label: '03. Approach' },
  { id: 'system', label: '04. Architecture' },
  { id: 'deep-dive', label: '05. Deep Dive' },
  { id: 'results', label: '08. Results' },
  { id: 'failure', label: '09. Autopsy' },
  { id: 'lessons', label: '11. Lessons' },
];

export const CaseStudyFlightDeckHud: React.FC<CaseStudyFlightDeckHudProps> = ({
  projectTitle,
  tier,
  status,
}) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('problem');

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100));
        setScrollProgress(progress);
      }

      for (const section of SECTIONS) {
        const el = document.getElementById(section.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 140) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <div className="border-b border-line bg-bg/90 backdrop-blur-md sticky top-[62px] sm:top-[66px] z-30 transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4 font-mono text-xs">
        <Link
          href="/work"
          className="flex items-center gap-2 text-fg-soft hover:text-accent transition-colors flex-shrink-0"
          aria-label={`Return to Systems Portfolio from ${projectTitle}`}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">RETURN TO SYSTEMS</span>
          <span className="sm:hidden">SYSTEMS</span>
        </Link>

        <div className="hidden md:flex items-center gap-1.5 overflow-x-auto py-0.5">
          {SECTIONS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollTo(sec.id)}
              className={`px-2 py-0.5 text-[10px] tracking-wider transition-colors cursor-pointer ${
                activeSection === sec.id
                  ? 'bg-accent-soft text-accent border border-accent-line font-semibold'
                  : 'text-fg-muted hover:text-fg border border-transparent'
              }`}
            >
              {sec.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5 flex-shrink-0">
          <span className="px-2 py-0.5 bg-accent-soft border border-accent-line text-accent text-[10px] font-bold">
            TIER {tier}
          </span>
          <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-fg-soft">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
            <span>{status}</span>
          </div>
        </div>
      </div>

      <div className="w-full h-[2px] bg-line relative overflow-hidden">
        <div
          className="h-full bg-accent transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </div>
  );
};
