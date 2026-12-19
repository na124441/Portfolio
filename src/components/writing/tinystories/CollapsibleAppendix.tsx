'use client';

import React, { useState } from 'react';
import { ChevronDown, Code2 } from 'lucide-react';
import {
  APPENDIX_CHECKPOINTS,
  CODE_MODULES,
} from '@/data/writing/tinystories-scaling-laws';
import { CopyCommandButton } from './CopyCommandButton';
import { cn } from '@/lib/utils';

export function CollapsibleAppendix() {
  const [isOpen, setIsOpen] = useState(false);
  const [modelFilter, setModelFilter] = useState<'ALL' | 'Small' | 'Medium' | 'Large'>('ALL');

  const rows =
    modelFilter === 'ALL'
      ? APPENDIX_CHECKPOINTS
      : APPENDIX_CHECKPOINTS.filter((r) => r.model === modelFilter);

  return (
    <div className="border border-line bg-bg-2/70">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-surface/60 transition-colors cursor-pointer"
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              Appendix A
            </span>
            <span className="font-mono text-[10px] text-fg-muted border border-line px-2 py-0.5 rounded-[2px]">
              36 Evaluations · Raw JSON
            </span>
          </div>
          <h3 className="font-display text-base sm:text-lg font-bold text-fg mt-1">
            Complete Step-Level Checkpoint Archive
          </h3>
        </div>
        <ChevronDown
          className={cn(
            'w-5 h-5 text-accent shrink-0 transition-transform duration-200',
            isOpen && 'rotate-180'
          )}
        />
      </button>

      {isOpen && (
        <div className="border-t border-line px-5 py-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-sans text-xs sm:text-sm text-fg-soft">
              Transcribed directly from <code className="font-mono text-fg">results/scaling_results.json</code>{' '}
              (NVIDIA Quadro M2000M, <code className="font-mono text-fg">seed = 42</code>).
            </p>
            <div className="flex items-center gap-1.5 font-mono text-[10px]">
              {(['ALL', 'Small', 'Medium', 'Large'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setModelFilter(m)}
                  className={cn(
                    'px-2.5 py-1 border rounded-[2px] uppercase tracking-wider cursor-pointer transition-colors',
                    modelFilter === m
                      ? 'border-accent bg-accent-soft text-accent font-semibold'
                      : 'border-line text-fg-soft hover:text-fg'
                  )}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto border border-line bg-bg/60">
            <table className="w-full text-left border-collapse font-mono text-xs min-w-[580px]">
              <thead>
                <tr className="border-b border-line bg-surface/60 text-fg-muted text-[11px] uppercase tracking-wider">
                  <th className="py-2.5 px-3.5">Model</th>
                  <th className="py-2.5 px-3.5">Volume</th>
                  <th className="py-2.5 px-3.5 text-right">Step</th>
                  <th className="py-2.5 px-3.5 text-right">Cumulative FLOPs (6ND)</th>
                  <th className="py-2.5 px-3.5 text-right">Train Loss</th>
                  <th className="py-2.5 px-3.5 text-right">Val Loss</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/60 text-fg-soft tabular-nums">
                {rows.map((r, idx) => {
                  const isBest =
                    r.model === 'Large' && r.volumeLabel === '100K' && r.step === 150;
                  return (
                    <tr
                      key={`${r.model}-${r.volumeLabel}-${r.step}-${idx}`}
                      className={cn(
                        'hover:bg-surface/40 transition-colors',
                        isBest && 'bg-accent-soft/50 text-fg'
                      )}
                    >
                      <td className="py-2 px-3.5 font-semibold text-fg">{r.model}</td>
                      <td className="py-2 px-3.5">{r.volumeFormatted}</td>
                      <td className="py-2 px-3.5 text-right">{r.step}</td>
                      <td className="py-2 px-3.5 text-right">{r.flopsLabel}</td>
                      <td className="py-2 px-3.5 text-right">{r.trainLoss}</td>
                      <td
                        className={cn(
                          'py-2 px-3.5 text-right font-semibold',
                          isBest ? 'text-accent' : 'text-fg'
                        )}
                      >
                        {r.valLoss}
                        {isBest ? ' ★' : ''}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export function CodeModulesExplorer() {
  const [selectedFile, setSelectedFile] = useState(CODE_MODULES[0].file);
  const active = CODE_MODULES.find((m) => m.file === selectedFile) ?? CODE_MODULES[0];

  return (
    <div className="my-6 border border-line bg-bg-2/80 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-line bg-surface/50">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
          <Code2 className="w-3.5 h-3.5" />
          Repository Modules — d:\MLProjects\ScalingExperiments
        </div>
        <CopyCommandButton text={active.code} label="Copy snippet" />
      </div>

      <div className="flex flex-wrap border-b border-line bg-bg/60">
        {CODE_MODULES.map((m) => (
          <button
            key={m.file}
            type="button"
            onClick={() => setSelectedFile(m.file)}
            className={cn(
              'px-3.5 py-2 font-mono text-[11px] border-r border-line transition-colors cursor-pointer',
              selectedFile === m.file
                ? 'bg-accent-soft text-accent font-semibold border-b-2 border-b-accent'
                : 'text-fg-soft hover:text-fg hover:bg-surface/40'
            )}
          >
            {m.file}
          </button>
        ))}
      </div>

      <div className="px-4 py-2.5 border-b border-line/60 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-sans text-fg-soft">{active.role}</span>
        <span className="font-mono text-[10px] text-fg-muted">{active.lines}</span>
      </div>

      <pre className="p-4 overflow-x-auto font-mono text-xs leading-relaxed text-fg bg-bg/90 bl-scrollbar">
        <code>{active.code}</code>
      </pre>
    </div>
  );
}
