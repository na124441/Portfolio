import React from 'react';
import Link from 'next/link';
import { PORTFOLIO_METADATA } from '@/data/portfolio';
import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-line bg-bg py-14 sm:py-16 text-fg-soft">
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-line">
          {/* Identity column */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-6 border border-accent-line bg-accent/10 rounded-[2px] flex items-center justify-center font-mono text-[10px] font-bold text-accent">
                NS
              </span>
              <span className="font-display font-bold text-sm tracking-tight text-fg uppercase">
                {PORTFOLIO_METADATA.name}
              </span>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              {PORTFOLIO_METADATA.role}
            </p>
            <p className="text-xs font-sans text-fg-muted max-w-sm leading-relaxed">
              {PORTFOLIO_METADATA.tagline}
            </p>
          </div>

          {/* Anchor Index */}
          <div className="md:col-span-2 space-y-2.5">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
              Overview
            </div>
            <ul className="space-y-1.5 font-mono text-xs">
              <li>
                <Link href="/#projects" className="hover:text-accent transition-colors">
                  Engineering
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
                  Focus
                </Link>
              </li>
            </ul>
          </div>

          {/* Dedicated Routes */}
          <div className="md:col-span-2 space-y-2.5">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
              Archive
            </div>
            <ul className="space-y-1.5 font-mono text-xs">
              <li>
                <Link href="/work" className="hover:text-accent transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/lab" className="hover:text-accent transition-colors">
                  Lab Sweeps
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

          {/* Coordinates & Stack */}
          <div className="md:col-span-3 space-y-3">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
              Coordinates
            </div>
            <div className="flex items-center gap-3 text-fg-soft">
              <a
                href={PORTFOLIO_METADATA.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="p-2 border border-line rounded-[2px] hover:border-accent-line hover:text-accent transition-colors"
              >
                <GithubIcon size={15} />
              </a>
              <a
                href={PORTFOLIO_METADATA.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="p-2 border border-line rounded-[2px] hover:border-accent-line hover:text-accent transition-colors"
              >
                <LinkedinIcon size={15} />
              </a>
              <a
                href={`mailto:${PORTFOLIO_METADATA.email}`}
                aria-label="Send email"
                className="p-2 border border-line rounded-[2px] hover:border-accent-line hover:text-accent transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="pt-2 space-y-1 font-mono text-[11px] text-fg-muted">
              <div>Next.js 15 · Tailwind CSS v4 · GSAP</div>
              <div>Space Grotesk · Inter · JetBrains Mono</div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-fg-muted">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
              System Online
            </span>
            <span>·</span>
            <span>© {new Date().getFullYear()} {PORTFOLIO_METADATA.name}</span>
          </div>
          <div className="flex items-center gap-4">
            <span>{PORTFOLIO_METADATA.location}</span>
            <span>·</span>
            <a
              href="#top"
              className="hover:text-accent inline-flex items-center gap-1 transition-colors"
            >
              Top <ArrowUp className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
