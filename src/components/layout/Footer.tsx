import React from 'react';
import Link from 'next/link';
import { PORTFOLIO_METADATA } from '@/data/portfolio';
import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-line bg-bg pt-16 pb-12 text-fg-soft overflow-hidden">
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-line">
          {/* Editorial Thesis & Identity */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="relative w-4 h-4 flex items-center justify-center" aria-hidden="true">
                <span className="w-3 h-3 rounded-full bg-accent/85" />
                <span className="absolute right-0 w-2.5 h-2.5 rounded-full bg-bg border border-fg/20" />
              </span>
              <span className="font-display font-bold text-sm tracking-tight text-fg">
                {PORTFOLIO_METADATA.name}
              </span>
            </div>

            <p className="font-serif italic text-2xl sm:text-3xl text-fg leading-snug max-w-md">
              Computation studied from{' '}
              <span className="text-accent">first principles</span> to physical hardware.
            </p>

            <p className="text-xs font-sans text-fg-muted max-w-sm leading-relaxed">
              {PORTFOLIO_METADATA.tagline}
            </p>
          </div>

          {/* Index */}
          <div className="md:col-span-2 space-y-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-muted">
              Index
            </div>
            <ul className="space-y-2 font-mono text-xs">
              <li>
                <Link href="/#projects" className="hover:text-accent transition-colors">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link href="/#currently-building" className="hover:text-accent transition-colors">
                  Building
                </Link>
              </li>
              <li>
                <Link href="/#lab" className="hover:text-accent transition-colors">
                  The Lab
                </Link>
              </li>
              <li>
                <Link href="/#now" className="hover:text-accent transition-colors">
                  Now
                </Link>
              </li>
            </ul>
          </div>

          {/* Monograph Routes */}
          <div className="md:col-span-2 space-y-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-muted">
              Archive
            </div>
            <ul className="space-y-2 font-mono text-xs">
              <li>
                <Link href="/work" className="hover:text-accent transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/lab" className="hover:text-accent transition-colors">
                  Empirical Sweeps
                </Link>
              </li>
              <li>
                <Link href="/bytelogic" className="hover:text-accent transition-colors">
                  ByteLogic
                </Link>
              </li>
              <li>
                <Link href="/writing" className="hover:text-accent transition-colors">
                  Writing
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-accent transition-colors">
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Coordinates */}
          <div className="md:col-span-3 space-y-3.5">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-muted">
              Coordinates
            </div>
            <div className="flex items-center gap-3 text-fg-soft">
              <a
                href={PORTFOLIO_METADATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="p-2.5 border border-line rounded-[2px] hover:border-accent-line hover:text-accent transition-colors"
              >
                <GithubIcon size={15} />
              </a>
              <a
                href={PORTFOLIO_METADATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="p-2.5 border border-line rounded-[2px] hover:border-accent-line hover:text-accent transition-colors"
              >
                <LinkedinIcon size={15} />
              </a>
              <a
                href={`mailto:${PORTFOLIO_METADATA.email}`}
                aria-label="Send email"
                className="p-2.5 border border-line rounded-[2px] hover:border-accent-line hover:text-accent transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="pt-2 space-y-1 font-mono text-[11px] text-fg-muted">
              <div>{PORTFOLIO_METADATA.location}</div>
              <div>Bricolage · Instrument Serif · JetBrains Mono</div>
            </div>
          </div>
        </div>

        {/* Quiet Monumental Colophon */}
        <div className="py-8 sm:py-10 border-b border-line flex items-baseline justify-between gap-4 select-none">
          <div className="font-display font-extrabold tracking-[-0.04em] text-[clamp(2rem,6vw,5.25rem)] leading-none text-fg/[0.06] uppercase">
            NAYANT{' '}
            <span className="font-serif italic font-normal text-accent/[0.16] lowercase">
              srivastava
            </span>
          </div>
          <a
            href="#top"
            className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted hover:text-accent inline-flex items-center gap-1.5 transition-colors shrink-0"
          >
            <span>Return Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Bottom Legal / Edition Line */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-fg-muted">
          <div>© {new Date().getFullYear()} {PORTFOLIO_METADATA.name}</div>
          <div>Handcrafted Engineering Portfolio · Next.js 15 &amp; Custom Canvas</div>
        </div>
      </div>
    </footer>
  );
};
