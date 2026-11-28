'use client';

import React from 'react';
import { ArrowUpRight, Play, Terminal } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

interface AdctmHeroProps {
  backendStatus: 'checking' | 'online' | 'offline';
  backendLatency: number | null;
  onExploreClick: () => void;
}

export const AdctmHero: React.FC<AdctmHeroProps> = ({
  backendStatus,
  backendLatency,
  onExploreClick,
}) => {
  return (
    <section className="relative pt-20 pb-16 border-b border-line overflow-hidden">
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="gold" size="sm">
              ENGINEERING DEMONSTRATION
            </Badge>
            <Badge variant="outline" size="sm">
              Python
            </Badge>
            <Badge variant="outline" size="sm">
              Control Systems
            </Badge>
            <Badge variant="outline" size="sm">
              Reinforcement Learning
            </Badge>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] px-2.5 py-1 border border-line bg-bg-2">
            {backendStatus === 'online' ? (
              <>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-emerald-400 font-semibold">Python Engine Online</span>
                {backendLatency !== null && (
                  <span className="text-fg-muted">({backendLatency}ms)</span>
                )}
              </>
            ) : backendStatus === 'checking' ? (
              <>
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span className="text-accent">Connecting to ADCTM API...</span>
              </>
            ) : (
              <>
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span className="text-amber-400">Backend Offline</span>
                <span className="text-fg-muted">(Canonical Ground Truth Active)</span>
              </>
            )}
          </div>
        </div>

        <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-fg leading-none mb-3">
          ADCTM
        </h1>

        <h2 className="font-display text-xl sm:text-2xl text-accent font-medium mb-6">
          Autonomous Data Centre Thermal Management
        </h2>

        <p className="font-sans text-base sm:text-lg text-fg-soft leading-relaxed max-w-3xl mb-8">
          A physics-grounded simulation and control framework for evaluating autonomous thermal-management
          strategies under dynamic computational workloads, thermal disturbances, and hardware degradation.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <Button onClick={onExploreClick} variant="primary" size="md">
            <Play className="w-4 h-4 fill-current mr-1" />
            <span>Explore Simulation</span>
          </Button>

          <Button
            href="https://github.com/na124441/ADCTM"
            variant="outline"
            size="md"
            isExternal
          >
            <span>View on GitHub</span>
            <ArrowUpRight className="w-4 h-4 ml-1" />
          </Button>

          <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-fg-muted pl-4 border-l border-line">
            <Terminal className="w-3.5 h-3.5 text-accent" />
            <span>pip install -e .</span>
          </div>
        </div>
      </div>
    </section>
  );
};
