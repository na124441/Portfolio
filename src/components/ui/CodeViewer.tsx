'use client';

import React, { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface CodeTab {
  language: string;
  filename?: string;
  code: string;
}

export interface CodeViewerProps {
  title?: string;
  tabs: CodeTab[];
  className?: string;
}

export const CodeViewer: React.FC<CodeViewerProps> = ({
  title = 'Algorithm Implementation',
  tabs,
  className,
}) => {
  const [activeTab, setActiveTab] = useState(0);
  const [copied, setCopied] = useState(false);

  const currentTab = tabs[activeTab] || tabs[0];
  const lines = (currentTab?.code || '').trim().split('\n');

  const handleCopy = async () => {
    if (!currentTab) return;
    try {
      await navigator.clipboard.writeText(currentTab.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div
      className={cn(
        'my-6 border border-line bg-bg corner-brackets overflow-hidden font-mono',
        className
      )}
    >
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-bg-2 border-b border-line text-xs">
        <div className="flex items-center gap-2.5">
          <Terminal className="w-3.5 h-3.5 text-accent" />
          <span className="font-semibold text-fg uppercase tracking-wider text-[11px]">
            {title}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {tabs.length > 1 && (
            <div className="flex items-center gap-1 bg-bg p-0.5 border border-line">
              {tabs.map((tab, idx) => (
                <button
                  key={tab.filename || tab.language}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  className={cn(
                    'px-2.5 py-1 text-[11px] uppercase tracking-wider transition-colors cursor-pointer',
                    activeTab === idx
                      ? 'bg-accent-soft text-accent border border-accent-line font-semibold'
                      : 'text-fg-soft hover:text-fg border border-transparent'
                  )}
                >
                  {tab.filename || tab.language}
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-2.5 py-1 bg-surface border border-line hover:border-accent-line text-fg-soft hover:text-fg transition-colors text-[11px] cursor-pointer"
            aria-label="Copy code to clipboard"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-accent" />
                <span className="text-accent">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code body with line numbers */}
      <div className="p-4 overflow-x-auto text-xs leading-relaxed max-h-[420px] overflow-y-auto">
        <pre className="text-fg">
          <code>
            {lines.map((line, index) => {
              const lineNum = String(index + 1).padStart(2, '0');
              const isComment = line.trim().startsWith('#') || line.trim().startsWith('//');
              const isKeyword =
                line.includes('class ') ||
                line.includes('def ') ||
                line.includes('template ') ||
                line.includes('struct ') ||
                line.includes('auto ') ||
                line.includes('return ') ||
                line.includes('void ');
              const isInclude = line.includes('#include') || line.includes('import ');

              let colorClass = 'text-fg/90';
              if (isComment) colorClass = 'text-fg-muted italic';
              else if (isKeyword) colorClass = 'text-accent font-medium';
              else if (isInclude) colorClass = 'text-fg-soft';

              return (
                <div key={index} className="table-row hover:bg-surface/40">
                  <span className="table-cell pr-4 text-right select-none text-fg-muted/60 tabular-nums text-[11px]">
                    {lineNum}
                  </span>
                  <span className={cn('table-cell whitespace-pre', colorClass)}>
                    {line}
                  </span>
                </div>
              );
            })}
          </code>
        </pre>
      </div>
    </div>
  );
};
