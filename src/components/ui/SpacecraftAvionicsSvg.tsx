'use client';

import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, RefreshCw, ShieldCheck, Zap } from 'lucide-react';

interface SubsystemInfo {
  id: string;
  name: string;
  layer: string;
  latency: string;
  math: string;
  description: string;
  metrics: Record<string, string>;
}

const SUBSYSTEMS: Record<string, SubsystemInfo> = {
  telemetry: {
    id: 'telemetry',
    name: 'Triple-Modular SPI Aggregator',
    layer: 'L0 · Ingestion',
    latency: '0.4 ms',
    math: 'X_t \\in \\mathbb{R}^{128} \\quad \\text{Triple-Voted SPI Majority}',
    description:
      'Polls 128 analog propulsion, inertial, and thermal telemetry lines through radiation-hardened triple-modular redundant (TMR) SPI channels.',
    metrics: { 'Channel Count': '128 Analog', 'Polling Rate': '100 Hz', 'SRAM Budget': '8 KB' },
  },
  evt: {
    id: 'evt',
    name: 'Extreme Value Tail Detector',
    layer: 'L1 · Pre-Filter',
    latency: '0.8 ms',
    math: 'P(X - u > y \\mid X > u) \\approx \\left(1 + \\xi \\frac{y}{\\sigma}\\right)^{-1/\\xi}',
    description:
      'Sliding-window Generalized Pareto Distribution (GPD) modeling of extreme tails, filtering transient cosmic ray noise from real hardware degradation.',
    metrics: { Algorithm: 'POT Peak-Over-Threshold', 'Math Engine': 'Fixed-Point Q15', 'False Positive': '0.002%' },
  },
  gnn: {
    id: 'gnn',
    name: 'Temporal Graph Neural Engine',
    layer: 'L2 · Attribution',
    latency: '2.6 ms',
    math: 'H^{(l+1)} = \\sigma\\left(\\tilde{D}^{-\\frac{1}{2}} \\tilde{A} \\tilde{D}^{-\\frac{1}{2}} H^{(l)} W^{(l)}\\right)',
    description:
      'Sparse adjacency tensor inference mapping causal failure propagation between RCS thrusters, momentum wheels, and power distribution buses.',
    metrics: { 'Graph Nodes': '48 Entities', 'Tensor Weights': 'INT8 Quantized', 'Attribution Recall': '99.98%' },
  },
  arbiter: {
    id: 'arbiter',
    name: 'Autonomous Mitigation Arbiter',
    layer: 'L3 · Safe FSM',
    latency: '0.4 ms',
    math: '\\mathcal{S}_{next} = \\delta(\\mathcal{S}_{curr}, \\text{FaultVector})',
    description:
      'Deterministic finite-state machine with hard-wired fail-safe overrides. Commands electronic valve isolation and reconfigures attitude reaction wheel torque.',
    metrics: { 'Total Latency': '4.2 ms', 'Static RAM': '48 KB', Interlocks: 'Hardware Gated' },
  },
  journal: {
    id: 'journal',
    name: 'Radiation-Hardened Flash Journal',
    layer: 'L4 · Black-Box',
    latency: '5.0 ms',
    math: '\\text{CRC32} + \\text{Hamming(7,4) Single-Error Correct}',
    description:
      'ECC-protected non-volatile ring buffer persisting 10-second pre-fault high-frequency telemetry snapshots for subsequent Deep Space Network downlinks.',
    metrics: { 'Storage Medium': 'NOR Flash (Rad-Hard)', 'ECC Protection': 'SEU Tolerant', 'Snapshot Window': '10.0 seconds' },
  },
};

export const SpacecraftAvionicsSvg: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const [activeNode, setActiveNode] = useState<string>('gnn');
  const [faultState, setFaultState] = useState<'nominal' | 'simulated'>('nominal');
  const [signalFlowing, setSignalFlowing] = useState<boolean>(true);

  const selected = SUBSYSTEMS[activeNode] ?? SUBSYSTEMS.gnn;

  return (
    <div className="bg-bg-2/70 border border-line p-4 sm:p-6 relative overflow-hidden">
      {/* Header Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-line">
        <div className="flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" aria-hidden="true" />
          <span className="font-mono text-[11px] text-fg tracking-[0.16em] uppercase">
            Avionics Telemetry &amp; Fault-Isolation Bus
          </span>
        </div>

        <div className="flex items-center gap-2 font-mono text-[10px]">
          {faultState === 'nominal' ? (
            <button
              type="button"
              onClick={() => {
                setFaultState('simulated');
                setActiveNode('gnn');
              }}
              className="px-3 py-1 bg-signal-crit/10 border border-signal-crit/40 text-signal-crit hover:bg-signal-crit/20 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Zap className="w-3 h-3" />
              <span>INJECT SEU FAULT</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setFaultState('nominal')}
              className="px-3 py-1 bg-signal-ok/15 border border-signal-ok/45 text-signal-ok hover:bg-signal-ok/25 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <CheckCircle2 className="w-3 h-3" />
              <span>ISOLATED · RESET</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setSignalFlowing(!signalFlowing)}
            title="Toggle animated signal flow"
            aria-label="Toggle animated signal flow"
            className="p-1.5 border border-line text-fg-soft hover:text-accent hover:border-accent-line cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${signalFlowing ? 'text-accent' : 'text-fg-muted'}`} />
          </button>
        </div>
      </div>

      {/* SVG Canvas Schematic */}
      <div className="w-full overflow-x-auto pb-2">
        <svg
          viewBox="0 0 940 280"
          className="w-full min-w-[680px] h-auto select-none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Spacecraft fault-tolerant avionics telemetry bus diagram"
        >
          <defs>
            <marker id="sp-arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#D8AF5A" />
            </marker>
            <marker id="sp-arrow-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#DF6A62" />
            </marker>
            <linearGradient id="spBypassBus" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D8AF5A" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#68B994" stopOpacity="0.45" />
            </linearGradient>
          </defs>

          <g stroke="rgba(243, 239, 230, 0.04)" strokeWidth="1">
            <line x1="20" y1="45" x2="920" y2="45" />
            <line x1="20" y1="125" x2="920" y2="125" />
            <line x1="20" y1="205" x2="920" y2="205" />
            <line x1="110" y1="20" x2="110" y2="265" />
            <line x1="490" y1="20" x2="490" y2="265" />
            <line x1="865" y1="20" x2="865" y2="265" />
          </g>

          {/* Conduits */}
          <line
            x1="180"
            y1="90"
            x2="230"
            y2="90"
            stroke={faultState === 'simulated' ? '#DF6A62' : signalFlowing ? '#D8AF5A' : 'rgba(243,239,230,0.2)'}
            strokeWidth="1.5"
            markerEnd={faultState === 'simulated' ? 'url(#sp-arrow-red)' : 'url(#sp-arrow-accent)'}
            className={signalFlowing ? 'animate-signal-pulse' : ''}
          />
          <text x="205" y="80" fill="#767067" fontSize="9" fontFamily="monospace" textAnchor="middle">0.4ms</text>

          <line
            x1="370"
            y1="90"
            x2="420"
            y2="90"
            stroke={faultState === 'simulated' ? '#DF6A62' : signalFlowing ? '#D8AF5A' : 'rgba(243,239,230,0.2)'}
            strokeWidth="1.5"
            markerEnd={faultState === 'simulated' ? 'url(#sp-arrow-red)' : 'url(#sp-arrow-accent)'}
            className={signalFlowing ? 'animate-signal-pulse' : ''}
          />
          <text x="395" y="80" fill="#767067" fontSize="9" fontFamily="monospace" textAnchor="middle">0.8ms</text>

          <line
            x1="560"
            y1="90"
            x2="610"
            y2="90"
            stroke={signalFlowing ? '#D8AF5A' : 'rgba(243,239,230,0.2)'}
            strokeWidth="1.5"
            markerEnd="url(#sp-arrow-accent)"
            className={signalFlowing ? 'animate-signal-pulse' : ''}
          />
          <text x="585" y="80" fill="#767067" fontSize="9" fontFamily="monospace" textAnchor="middle">2.6ms</text>

          <line
            x1="750"
            y1="90"
            x2="800"
            y2="90"
            stroke={signalFlowing ? '#D8AF5A' : 'rgba(243,239,230,0.2)'}
            strokeWidth="1.5"
            markerEnd="url(#sp-arrow-accent)"
            className={signalFlowing ? 'animate-signal-pulse' : ''}
          />
          <text x="775" y="80" fill="#767067" fontSize="9" fontFamily="monospace" textAnchor="middle">ECC Log</text>

          {/* TMR Bypass Bus */}
          <path d="M 110 135 L 110 215 L 680 215 L 680 135" fill="none" stroke="url(#spBypassBus)" strokeWidth="1.5" strokeDasharray="4 6" />
          <rect x="275" y="203" width="245" height="24" fill="#07080A" stroke="rgba(243,239,230,0.12)" />
          <text x="397" y="218" fill="#D8AF5A" fontSize="9" fontFamily="monospace" textAnchor="middle">
            TRIPLE-MODULAR REDUNDANT BYPASS BUS
          </text>

          {[
            { id: 'telemetry', x: 40, w: 140, tag: '00 · INGEST', t1: 'TELEMETRY BUS', t2: 'AGGREGATOR', sub: '128 SPI/CAN Lines', dot: '#D8AF5A' },
            { id: 'evt', x: 230, w: 140, tag: '01 · PRE-FILTER', t1: 'EVT TAIL', t2: 'DETECTOR', sub: 'POT Filter · 0.8ms', dot: faultState === 'simulated' ? '#DF6A62' : '#68B994', faultHighlight: faultState === 'simulated' },
            { id: 'gnn', x: 420, w: 140, tag: '02 · ATTRIBUTION', t1: 'TEMPORAL GNN', t2: 'GRAPH ENGINE', sub: 'Root-Cause · 2.6ms', dot: '#D8AF5A', signature: true },
            { id: 'arbiter', x: 610, w: 140, tag: '03 · POLICY', t1: 'MITIGATION', t2: 'ARBITER FSM', sub: 'Interlocks · 0.4ms', dot: '#68B994' },
            { id: 'journal', x: 800, w: 130, tag: '04 · JOURNAL', t1: 'BLACK-BOX', t2: 'FLASH ECC', sub: 'Ring Buffer Persist', dot: '#B4AEA3' },
          ].map((n) => {
            const isActive = activeNode === n.id;
            return (
              <g key={n.id} onClick={() => setActiveNode(n.id)} className="cursor-pointer">
                <rect
                  x={n.x}
                  y="45"
                  width={n.w}
                  height="90"
                  fill={isActive ? 'rgba(216, 175, 90, 0.10)' : '#090B0E'}
                  stroke={
                    n.faultHighlight
                      ? '#DF6A62'
                      : isActive
                      ? '#D8AF5A'
                      : n.signature
                      ? 'rgba(216, 175, 90, 0.42)'
                      : 'rgba(243, 239, 230, 0.14)'
                  }
                  strokeWidth={isActive || n.faultHighlight ? '1.75' : '1'}
                />
                <text x={n.x + 12} y="64" fill={n.faultHighlight ? '#DF6A62' : '#D8AF5A'} fontSize="8" fontFamily="monospace" fontWeight="bold">
                  {n.tag}
                </text>
                <text x={n.x + 12} y="82" fill="#F3EFE6" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  {n.t1}
                </text>
                <text x={n.x + 12} y="96" fill="#F3EFE6" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  {n.t2}
                </text>
                <text x={n.x + 12} y="118" fill={n.signature ? '#D8AF5A' : '#B4AEA3'} fontSize="8.5" fontFamily="monospace">
                  {n.sub}
                </text>
                <circle cx={n.x + n.w - 14} cy="60" r="2.8" fill={n.dot} />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Subsystem Details & Fault HUD */}
      <div className="mt-4 pt-5 border-t border-line grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <span className="text-[10px] font-mono text-accent uppercase tracking-[0.16em] block">
                {selected.layer} · {selected.latency}
              </span>
              <h4 className="text-base sm:text-lg font-display font-bold text-fg mt-0.5">
                {selected.name}
              </h4>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
              Click any node to inspect
            </span>
          </div>

          {!compact && (
            <div className="p-3 bg-bg border border-line font-mono text-xs text-accent overflow-x-auto">
              <code>{selected.math}</code>
            </div>
          )}

          <p className="text-xs sm:text-sm text-fg-soft font-sans leading-relaxed">
            {selected.description}
          </p>

          <div className="grid grid-cols-3 gap-4 pt-2">
            {Object.entries(selected.metrics).map(([key, val]) => (
              <div key={key} className="pt-2.5 border-t border-line">
                <span className="text-[9px] font-mono text-fg-muted block uppercase tracking-wider">{key}</span>
                <span className="font-mono text-xs font-semibold text-fg mt-0.5 block">{val}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 lg:border-l lg:border-line lg:pl-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-line pb-2 mb-3 font-mono text-[10px]">
              <span className="text-fg-muted uppercase tracking-wider">Avionics Health</span>
              {faultState === 'nominal' ? (
                <span className="text-signal-ok flex items-center gap-1.5 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-signal-ok inline-block" />
                  NOMINAL CRUISE
                </span>
              ) : (
                <span className="text-signal-crit flex items-center gap-1.5 font-semibold">
                  <AlertCircle className="w-3.5 h-3.5" />
                  SEU ISOLATED
                </span>
              )}
            </div>

            <div className="space-y-2.5 font-mono text-xs">
              <div className="flex justify-between items-center">
                <span className="text-fg-soft">Cosmic Flux:</span>
                <span className="font-bold text-fg tabular-nums">
                  {faultState === 'nominal' ? '12.4 rad/h' : '480.0 rad/h'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-fg-soft">Attitude Lock:</span>
                <span className="font-bold text-signal-ok">LOCKED</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-fg-soft">Thrusters:</span>
                <span className="font-bold text-fg tabular-nums">
                  {faultState === 'nominal' ? '12 / 12 Active' : '11 / 12 (V-03 Quar.)'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-fg-soft">Loop Latency:</span>
                <span className="font-bold text-accent tabular-nums">4.2 ms (&lt;10ms)</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-2.5 border-t border-line text-[10px] font-mono text-fg-muted flex items-center gap-1.5">
            <ShieldCheck className="w-3 h-3 text-accent shrink-0" />
            <span>Zero heap allocation · 48 KB SRAM</span>
          </div>
        </div>
      </div>
    </div>
  );
};
