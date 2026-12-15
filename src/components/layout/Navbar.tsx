'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PORTFOLIO_METADATA } from '@/data/portfolio';
import { Menu, X, Search } from 'lucide-react';
import { CommandPalette } from '@/components/ui/CommandPalette';
import { cn } from '@/lib/utils';

interface HomeSectionItem {
  id: string;
  index: string;
  label: string;
}

const HOME_SECTIONS: readonly HomeSectionItem[] = [
  { id: 'top', index: '01', label: 'Overview' },
  { id: 'projects', index: '02', label: 'Work' },
  { id: 'currently-building', index: '03', label: 'Building' },
  { id: 'lab', index: '04', label: 'Lab' },
  { id: 'now', index: '05', label: 'Now' },
  { id: 'contact', index: '06', label: 'Contact' },
];

const ROUTE_LINKS = [
  { label: 'Work', href: '/work' },
  { label: 'Lab', href: '/lab' },
  { label: 'ByteLogic', href: '/bytelogic' },
  { label: 'Build', href: '/build' },
  { label: 'Writing', href: '/writing' },
  { label: 'About', href: '/about' },
];

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const isHome = pathname === '/';

  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState<string>('top');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  // Scroll depth & progress hairline
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy active section tracking on homepage
  useEffect(() => {
    if (!isHome) return;

    const visibleRatios = new Map<string, number>();
    const elements = HOME_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleRatios.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(entry.target.id);
          }
        });

        let bestId = '';
        let bestScore = -1;
        for (const sec of HOME_SECTIONS) {
          const ratio = visibleRatios.get(sec.id);
          if (ratio !== undefined && ratio > bestScore) {
            bestScore = ratio;
            bestId = sec.id;
          }
        }
        if (bestId) setActiveSectionId(bestId);
      },
      {
        rootMargin: '-18% 0px -45% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  // Global keyboard shortcuts (Cmd/Ctrl+K and Escape)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  // Lock body scroll while mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Close drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const scrollToSection = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
      if (!isHome) return;
      const target = document.getElementById(id);
      if (!target) return;

      e.preventDefault();
      setMobileMenuOpen(false);
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        block: 'start',
      });
      setActiveSectionId(id);
      if (window.location.hash !== `#${id}`) {
        window.history.replaceState(null, '', `#${id}`);
      }
    },
    [isHome]
  );

  const isRouteActive = (href: string) => {
    if (href === '/bytelogic') return pathname.startsWith('/bytelogic');
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:px-3.5 focus:py-2 focus:bg-accent focus:text-accent-ink focus:font-mono focus:text-xs focus:font-semibold focus:rounded-[2px]"
      >
        Skip to main content
      </a>

      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-40 transition-colors duration-300',
          isScrolled
            ? 'bg-bg/88 backdrop-blur-md border-b border-line'
            : 'bg-transparent border-b border-transparent'
        )}
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-[68px] flex items-center justify-between gap-4">
          {/* Left: Signature Eclipse Mark & Typographic Wordmark */}
          <Link
            href="/"
            className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded-[2px] py-1 min-w-0"
          >
            {/* Miniature gilded eclipse mark echoing the portrait */}
            <span
              className="relative w-5 h-5 flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <span className="w-3.5 h-3.5 rounded-full bg-accent/85 group-hover:scale-110 transition-transform duration-300" />
              <span className="absolute right-0.5 w-3 h-3 rounded-full bg-bg border border-fg/20 group-hover:translate-x-0.5 transition-transform duration-300" />
            </span>

            <span className="font-display text-sm sm:text-[15px] font-bold tracking-[-0.02em] text-fg truncate">
              {PORTFOLIO_METADATA.name}
            </span>
          </Link>

          {/* Center: Editorial Primary Navigation */}
          <nav
            className="hidden md:flex items-center gap-6 lg:gap-8"
            aria-label={isHome ? 'Page sections' : 'Site navigation'}
          >
            {isHome
              ? HOME_SECTIONS.slice(1).map((sec) => {
                  const active = activeSectionId === sec.id;
                  return (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      onClick={(e) => scrollToSection(e, sec.id)}
                      aria-current={active ? 'location' : undefined}
                      className={cn(
                        'editorial-link font-mono text-[11px] uppercase tracking-[0.16em] transition-colors py-1.5',
                        active ? 'text-accent font-medium' : 'text-fg-soft hover:text-fg'
                      )}
                    >
                      {sec.label}
                    </a>
                  );
                })
              : ROUTE_LINKS.map((link) => {
                  const active = isRouteActive(link.href);
                  return (
                    <Link
                      key={link.label}
                      href={link.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'editorial-link font-mono text-[11px] uppercase tracking-[0.16em] transition-colors py-1.5',
                        active ? 'text-accent font-medium' : 'text-fg-soft hover:text-fg'
                      )}
                    >
                      {link.label}
                    </Link>
                  );
                })}
          </nav>

          {/* Right: Hub Routes & Index Palette Trigger */}
          <div className="flex items-center gap-4">
            {isHome && (
              <div className="hidden lg:flex items-center gap-5 pr-4 border-r border-line font-mono text-[11px] uppercase tracking-[0.14em]">
                <Link
                  href="/work"
                  className="text-fg-muted hover:text-fg transition-colors"
                >
                  Archive
                </Link>
                <Link
                  href="/bytelogic"
                  className="text-fg-muted hover:text-accent transition-colors"
                >
                  ByteLogic
                </Link>
                <Link
                  href="/about"
                  className="text-fg-muted hover:text-fg transition-colors"
                >
                  About
                </Link>
              </div>
            )}

            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1.5 border border-line hover:border-accent-line bg-bg-2/70 text-[11px] font-mono text-fg-soft hover:text-fg transition-colors rounded-[2px] cursor-pointer"
              aria-label="Open command palette (Cmd+K)"
            >
              <Search className="w-3 h-3 text-accent" />
              <span className="hidden lg:inline">Index</span>
              <kbd className="px-1 py-0.5 text-[9px] text-fg-muted border border-line rounded-[1px]">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              className="sm:hidden p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center text-fg-soft hover:text-accent"
              aria-label="Search site"
            >
              <Search className="w-4 h-4 text-accent" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center text-fg-soft hover:text-accent border border-line bg-bg-2/80 rounded-[2px]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Ultra-thin gilded reading progress hairline */}
        <div className="h-px w-full bg-transparent relative overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-accent-lo via-accent to-accent-hi transition-[width] duration-75"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        {/* Editorial Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="md:hidden fixed inset-x-0 top-[68px] bottom-0 bg-bg/98 backdrop-blur-lg border-t border-line px-5 py-8 overflow-y-auto z-40"
          >
            <div className="max-w-lg mx-auto space-y-8">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setCommandPaletteOpen(true);
                }}
                className="w-full min-h-[46px] flex items-center justify-between px-4 py-2.5 bg-bg-2 border border-line rounded-[2px] text-xs font-mono text-fg-soft"
              >
                <span className="flex items-center gap-2.5">
                  <Search className="w-4 h-4 text-accent" />
                  Search projects, writing &amp; lab
                </span>
                <kbd className="text-[10px] text-accent border border-accent-line px-1.5 py-0.5 rounded-[2px]">
                  ⌘K
                </kbd>
              </button>

              {isHome && (
                <div className="space-y-3">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-muted">
                    Sections
                  </div>
                  <div className="divide-y divide-line border-t border-b border-line">
                    {HOME_SECTIONS.map((sec) => {
                      const active = activeSectionId === sec.id;
                      return (
                        <a
                          key={sec.id}
                          href={`#${sec.id}`}
                          onClick={(e) => scrollToSection(e, sec.id)}
                          className={cn(
                            'min-h-[52px] py-3 flex items-baseline justify-between',
                            active ? 'text-accent' : 'text-fg hover:text-accent'
                          )}
                        >
                          <span className="flex items-baseline gap-4">
                            <span className="font-serif italic text-base text-accent">
                              {sec.index}
                            </span>
                            <span className="font-display text-xl font-semibold tracking-tight">
                              {sec.label}
                            </span>
                          </span>
                          <span className="font-mono text-xs text-fg-muted">↓</span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="space-y-3">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-muted">
                  Directory
                </div>
                <div className="grid grid-cols-2 gap-x-6 gap-y-2 border-t border-line pt-4">
                  {[
                    ...ROUTE_LINKS,
                    { label: 'Now', href: '/now' },
                    { label: 'Contact', href: '/contact' },
                  ].map((link) => {
                    const active = isRouteActive(link.href);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          'min-h-[44px] flex items-center justify-between border-b border-line/60 font-display text-base font-medium',
                          active ? 'text-accent' : 'text-fg-soft hover:text-fg'
                        )}
                      >
                        <span>{link.label}</span>
                        <span className="font-mono text-xs text-fg-muted">↗</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
      />
    </>
  );
};
