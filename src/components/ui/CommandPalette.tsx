'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  X,
  Terminal,
  Cpu,
  Layers,
  FlaskConical,
  BookOpen,
  Compass,
  FileText,
  Sparkles,
  CornerDownLeft,
} from 'lucide-react';
import { ALL_PROJECTS } from '@/data/projects';
import { INITIATIVES } from '@/data/initiatives';
import { LAB_EXPERIMENTS } from '@/data/experiments';
import { BUILD_LOG_ENTRIES } from '@/data/build-log';
import { cn } from '@/lib/utils';

export interface SearchItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Navigation' | 'Projects' | 'Initiatives' | 'Lab Experiments' | 'Build Log';
  href: string;
  icon: React.ElementType;
}

const STATIC_NAV_ITEMS: SearchItem[] = [
  { id: 'nav-home', title: 'Overview', subtitle: 'Portfolio Monograph & Selected Systems', category: 'Navigation', href: '/', icon: Terminal },
  { id: 'nav-work', title: 'Engineering Systems', subtitle: 'Flagship Case Studies & Quantitative Benchmarks', category: 'Navigation', href: '/work', icon: Cpu },
  { id: 'nav-lab', title: 'The Laboratory', subtitle: 'Empirical Sweeps & Interactive Sandboxes', category: 'Navigation', href: '/lab', icon: FlaskConical },
  { id: 'nav-bytelogic', title: 'ByteLogic Platform', subtitle: 'Interactive Manifolds & Computer Science Textbooks', category: 'Navigation', href: '/bytelogic', icon: Sparkles },
  { id: 'nav-build', title: 'Currently Building', subtitle: 'MINDLITE, Omnix Engine, Attack On Code & Last Transistor', category: 'Navigation', href: '/build', icon: Layers },
  { id: 'nav-writing', title: 'Writing & Build Log', subtitle: 'Chronological Technical Journal & Research Reports', category: 'Navigation', href: '/writing', icon: FileText },
  { id: 'paper-tinystories-scaling', title: 'TinyStories Byte-Level GPT Scaling Laws', subtitle: 'DEC 2026 · Scaling Laws, PyTorch, Transformers, CUDA · Best Val 2.3097', category: 'Navigation', href: '/writing/tinystories-gpt-scaling-laws', icon: FileText },
  { id: 'paper-global-ai-economy', title: 'The Global AI Economy (2032 Market Outlook)', subtitle: 'NOV 2026 · Quantitative Research & Econometrics', category: 'Navigation', href: '/writing/global-ai-economy-2032', icon: FileText },
  { id: 'nav-now', title: 'Current Focus', subtitle: 'Operational Vectors & Active Explorations', category: 'Navigation', href: '/now', icon: Compass },
  { id: 'nav-about', title: 'About & Lineage', subtitle: 'Engineering Philosophy & Trajectory', category: 'Navigation', href: '/about', icon: BookOpen },
  { id: 'nav-contact', title: 'Contact', subtitle: 'Direct Coordinates & Correspondence', category: 'Navigation', href: '/contact', icon: Terminal },
];

export const CommandPalette: React.FC<{
  isOpen: boolean;
  onClose: () => void;
}> = ({ isOpen, onClose }) => {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const allSearchableItems: SearchItem[] = [
    ...STATIC_NAV_ITEMS,
    ...ALL_PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      title: p.title,
      subtitle: `${p.category.join(' · ')} · Tier ${p.tier}`,
      category: 'Projects' as const,
      href: `/projects/${p.slug}`,
      icon: Cpu,
    })),
    ...INITIATIVES.map((init) => ({
      id: `init-${init.id}`,
      title: init.name,
      subtitle: init.tagline,
      category: 'Initiatives' as const,
      href: `/build#${init.id}`,
      icon: Layers,
    })),
    ...LAB_EXPERIMENTS.map((exp) => ({
      id: `exp-${exp.id}`,
      title: exp.title,
      subtitle: `${exp.category} · Status: ${exp.status}`,
      category: 'Lab Experiments' as const,
      href: '/lab',
      icon: FlaskConical,
    })),
    ...BUILD_LOG_ENTRIES.map((log) => ({
      id: `log-${log.id}`,
      title: log.title,
      subtitle: `${log.date} · ${log.category}`,
      category: 'Build Log' as const,
      href: '/writing',
      icon: FileText,
    })),
  ];

  const filteredItems = query.trim() === ''
    ? STATIC_NAV_ITEMS
    : allSearchableItems.filter((item) => {
        const q = query.toLowerCase();
        return (
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
        );
      }).slice(0, 10);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 40);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredItems.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % Math.max(1, filteredItems.length));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const selected = filteredItems[selectedIndex];
        if (selected) {
          onClose();
          router.push(selected.href);
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredItems, selectedIndex, router, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Index Palette"
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4 bg-bg/85 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-bg-2 border border-line-strong shadow-[0_28px_72px_rgba(0,0,0,0.8)] overflow-hidden font-sans flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-line bg-surface">
          <Search className="w-4 h-4 text-accent shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Search projects, experiments, initiatives, writing..."
            aria-label="Search site index"
            className="flex-1 bg-transparent border-none outline-none text-sm text-fg placeholder:text-fg-muted font-mono"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-fg-muted hover:text-fg p-1 text-xs cursor-pointer"
              aria-label="Clear query"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <kbd className="hidden sm:inline-block px-1.5 py-0.5 font-mono text-[10px] uppercase text-fg-muted bg-bg-2 border border-line">
            ESC
          </kbd>
        </div>

        <div className="max-h-[380px] overflow-y-auto divide-y divide-line p-2">
          {filteredItems.length === 0 ? (
            <div className="p-8 text-center space-y-2">
              <p className="font-mono text-xs text-fg-muted">
                No matching records for &quot;{query}&quot;.
              </p>
              <p className="font-sans text-xs text-fg-muted">
                Try &quot;ADCTM&quot;, &quot;Vulkan&quot;, &quot;MINDLITE&quot;, &quot;Spacecraft&quot;, or &quot;Lab&quot;.
              </p>
            </div>
          ) : (
            filteredItems.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = selectedIndex === idx;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    router.push(item.href);
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={cn(
                    'w-full text-left p-3 sm:px-4 sm:py-3 flex items-center justify-between gap-3 cursor-pointer transition-colors border-l-2',
                    isSelected
                      ? 'bg-surface border-accent'
                      : 'hover:bg-surface/60 border-transparent'
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={cn(
                        'w-7 h-7 border flex items-center justify-center shrink-0',
                        isSelected
                          ? 'border-accent-line bg-accent-soft text-accent'
                          : 'border-line bg-bg text-fg-muted'
                      )}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-display text-sm font-semibold text-fg truncate">
                          {item.title}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted shrink-0">
                          {item.category}
                        </span>
                      </div>
                      <p className="font-sans text-xs text-fg-soft truncate">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  {isSelected && (
                    <div className="hidden sm:flex items-center gap-1 font-mono text-[10px] text-accent shrink-0">
                      <span>Open</span>
                      <CornerDownLeft className="w-3 h-3" />
                    </div>
                  )}
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 bg-bg border-t border-line flex items-center justify-between font-mono text-[10px] text-fg-muted">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Open</span>
            <span>ESC Close</span>
          </div>
          <span className="text-accent">Archive Index</span>
        </div>
      </div>
    </div>
  );
};
