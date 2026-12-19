'use client';

import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export function CopyCommandButton({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 border border-line hover:border-accent-line text-fg-soft hover:text-accent rounded-[2px] transition-colors cursor-pointer"
      aria-label={`Copy ${label} to clipboard`}
    >
      {copied ? (
        <>
          <Check className="w-3 h-3 text-signal-ok" />
          <span className="text-signal-ok">Copied</span>
        </>
      ) : (
        <>
          <Copy className="w-3 h-3" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
