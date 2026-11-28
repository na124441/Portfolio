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
  { id: 'projects', index: '02', label: 'Engineering' },
  { id: 'currently-building', index: '03', label: 'Building' },
  { id: 'lab', index: '04', label: 'The Lab' },
  { id: 'now', index: '05', label: 'Focus' },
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
  const [activeSectionId, setActiveSectionId] = useState<string>('top');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  // Scroll depth state
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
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

        // Pick first matching visible section in document order or highest ratio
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

  const activeSectionMeta =
    HOME_SECTIONS.find((s) => s.id === activeSectionId) ?? HOME_SECTIONS[0];

  return (
    <>
      {/* Accessible Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:px-3.5 focus:py-2 focus:bg-accent focus:text-[#080B12] focus:font-mono focus:text-xs focus:font-semibold focus:rounded-[2px]"
      >
        Skip to main content
      </a>

      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-40 transition-colors duration-200 border-b',
          isScrolled
            ? 'bg-bg/92 backdrop-blur-md border-line'
            : 'bg-bg/75 backdrop-blur-sm border-line'
        )}
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
          {/* Left: Monogram & Name + Live Section Indicator */}
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded-[2px] py-1"
            >
              <div className="w-7 h-7 border border-accent-line flex items-center justify-center bg-accent/10 group-hover:bg-accent transition-colors rounded-[2px] flex-shrink-0">
                <span className="font-mono text-[11px] font-bold text-accent group-hover:text-[#080B12] transition-colors">
                  NS
                </span>
              </div>
              <div className="flex flex-col leading-tight min-w-0">
                <span className="font-display text-xs sm:text-sm font-bold tracking-tight text-fg truncate">
                  {PORTFOLIO_METADATA.name}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-fg-muted hidden sm:block">
                  {PORTFOLIO_METADATA.role}
                </span>
              </div>
            </Link>

            {isHome && (
              <div
                aria-live="polite"
                className="hidden xl:inline-flex items-center gap-1.5 pl-3 ml-1 border-l border-line font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted"
              >
                <span className="text-accent font-semibold">{activeSectionMeta.index}</span>
                <span>{activeSectionMeta.label}</span>
              </div>
            )}
          </div>

          {/* Center: Desktop Primary Navigation */}
          <nav
            className="hidden md:flex items-center gap-5"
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
                        'font-mono text-[11px] uppercase tracking-[0.14em] transition-colors relative py-1.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded-[2px]',
                        active ? 'text-accent font-semibold' : 'text-fg-soft hover:text-fg'
                      )}
                    >
                      {sec.label}
                      {active && (
                        <span className="absolute -bottom-[1px] left-0 right-0 h-[1.5px] bg-accent" />
                      )}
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
                        'font-mono text-[11px] uppercase tracking-[0.14em] transition-colors relative py-1.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded-[2px]',
                        active ? 'text-accent font-semibold' : 'text-fg-soft hover:text-fg'
                      )}
                    >
                      {link.label}
                      {active && (
                        <span className="absolute -bottom-[1px] left-0 right-0 h-[1.5px] bg-accent" />
                      )}
                    </Link>
                  );
                })}
          </nav>

          {/* Right: Hub Links & Command Palette */}
          <div className="flex items-center gap-2">
            {isHome && (
              <div className="hidden lg:flex items-center gap-3 mr-1 pr-3 border-r border-line font-mono text-[11px] uppercase tracking-[0.12em]">
                <Link
                  href="/work"
                  className="text-fg-muted hover:text-accent transition-colors"
                >
                  Archive
                </Link>
                <Link
                  href="/bytelogic"
                  className="text-fg-muted hover:text-accent transition-colors"
                >
                  ByteLogic
                </Link>
              </div>
            )}

            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1.5 border border-line bg-bg-2 hover:border-accent-line text-[11px] font-mono text-fg-soft hover:text-fg transition-colors rounded-[2px] cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
              aria-label="Open command palette (Cmd+K)"
            >
              <Search className="w-3.5 h-3.5 text-accent" />
              <span className="hidden lg:inline">Navigate</span>
              <kbd className="px-1.5 py-0.5 text-[9px] bg-bg border border-line text-fg-muted rounded-[1px]">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              className="sm:hidden p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center text-fg-soft hover:text-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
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
              className="md:hidden p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center text-fg-soft hover:text-accent border border-line bg-bg-2 rounded-[2px] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Responsive Mobile Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="md:hidden fixed inset-x-0 top-16 bottom-0 bg-bg/98 backdrop-blur-md border-t border-line px-4 py-6 overflow-y-auto z-40"
          >
            <div className="max-w-lg mx-auto space-y-6">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setCommandPaletteOpen(true);
                }}
                className="w-full min-h-[44px] flex items-center justify-between px-3.5 py-2.5 bg-bg-2 border border-line rounded-[2px] text-xs font-mono text-fg-soft"
              >
                <span className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-accent" />
                  Quick Jump &amp; Search
                </span>
                <kbd className="text-[10px] text-accent border border-accent-line px-1.5 py-0.5 rounded-[2px]">
                  ⌘K
                </kbd>
              </button>

              {isHome && (
                <div className="space-y-2">
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted px-1">
                    On This Page
                  </div>
                  <div className="bg-bg-2 border border-line rounded-[2px] divide-y divide-line">
                    {HOME_SECTIONS.map((sec) => {
                      const active = activeSectionId === sec.id;
                      return (
                        <a
                          key={sec.id}
                          href={`#${sec.id}`}
                          onClick={(e) => scrollToSection(e, sec.id)}
                          className={cn(
                            'min-h-[44px] px-4 flex items-center justify-between font-mono text-xs uppercase tracking-wider',
                            active ? 'text-accent bg-accent/8' : 'text-fg-soft hover:text-fg'
                          )}
                        >
                          <span>
                            <span className="text-fg-muted mr-3">{sec.index}</span>
                            {sec.label}
                          </span>
                          {active && <span className="w-1.5 h-1.5 rounded-full bg-accent" />}
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted px-1">
                  All Routes
                </div>
                <div className="grid grid-cols-2 gap-2">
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
                          'min-h-[44px] px-3.5 border rounded-[2px] flex items-center font-mono text-xs uppercase tracking-wider',
                          active
                            ? 'border-accent-line bg-accent/10 text-accent'
                            : 'border-line bg-bg-2 text-fg-soft hover:text-fg'
                        )}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Subtle Ultra-Wide Desktop Right-Edge Section Rail on Homepage */}
      {isHome && (
        <aside
          aria-label="Section Progress Rail"
          className="hidden min-[1660px]:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5"
        >
          {HOME_SECTIONS.map((sec) => {
            const active = activeSectionId === sec.id;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                onClick={(e) => scrollToSection(e, sec.id)}
                className="group flex items-center gap-2.5 py-0.5 focus-visible:outline-none"
                aria-label={`Jump to ${sec.label}`}
              >
                <span
                  className={cn(
                    'font-mono text-[10px] uppercase tracking-[0.14em] transition-opacity',
                    active
                      ? 'text-accent opacity-100 font-semibold'
                      : 'text-fg-muted opacity-0 group-hover:opacity-100'
                  )}
                >
                  {sec.index} {sec.label}
                </span>
                <span
                  className={cn(
                    'h-[2px] transition-all rounded-[1px]',
                    active
                      ? 'w-5 bg-accent'
                      : 'w-2.5 bg-fg-muted/40 group-hover:w-4 group-hover:bg-fg-soft'
                  )}
                />
              </a>
            );
          })}
        </aside>
      )}

      {/* Global Command Palette */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
      />
    </>
  );
};
