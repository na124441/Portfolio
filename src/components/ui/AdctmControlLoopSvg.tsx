'use client';

import React, { useState } from 'react';
import { Thermometer, Wind, ShieldCheck, Zap, RefreshCw, CheckCircle2 } from 'lucide-react';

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
  sensors: {
    id: 'sensors',
    name: 'Data Hall Sensor Grid',
    layer: 'L0 · Ingestion',
    latency: '10 Hz (100 ms)',
    math: 's_t = [T_{in}^{1..256}, T_{out}^{1..256}, \\Delta P, W_{cpu}]',
    description:
      '256 Modbus/BACnet physical telemetry nodes polling rack intake/exhaust temperatures and server airflow differential pressure.',
    metrics: { 'Sensor Count': '256 Channels', 'Bus Protocol': 'Modbus TCP / ZeroMQ', 'Junction Limit': '< 82.0°C' },
  },
  fno: {
    id: 'fno',
    name: 'Fourier Neural Operator',
    layer: 'L1 · Surrogate',
    latency: '4.1 ms',
    math: 'v_{t+\\Delta t} = \\mathcal{F}^{-1}(R \\cdot \\mathcal{F}(v_t)) + W v_t',
    description:
      'Reduced-order spectral operator mapping 2D/3D non-linear Navier-Stokes convection airflow fields across a 5-minute forward predictive horizon.',
    metrics: { 'Speedup vs CFD': '48,000x', 'Inference Device': 'Edge TensorRT', 'Forward Horizon': '300 seconds' },
  },
  sac: {
    id: 'sac',
    name: 'Safe Soft Actor-Critic',
    layer: 'L2 · Policy',
    latency: '1.2 ms',
    math: 'J(\\pi) = \\mathbb{E}[\\sum \\gamma^t (R(s_t, a_t) + \\alpha \\mathcal{H}(\\pi(\\cdot|s_t)))]',
    description:
      'Maximum-entropy deep reinforcement learning policy proposing continuous control actions for CRAH fan RPM and chiller water supply setpoints.',
    metrics: { 'Action Space': 'Continuous (16 Dim)', Exploration: 'Entropy Regulated', Objective: 'Min kW/TR' },
  },
  cbf: {
    id: 'cbf',
    name: 'Control Barrier Shield',
    layer: 'L3 · Verification',
    latency: '0.3 ms',
    math: '\\dot{h}(x) + \\gamma(h(x)) \\ge 0 \\quad \\text{where } h(x) = 27.0 - T_{intake}',
    description:
      'Analytical safety envelope solved via Quadratic Programming (OSQP). Projects raw policy actions onto admissible safe control space before physical actuation.',
    metrics: { 'ASHRAE Boundary': '27.0°C Max', Solver: 'OSQP C++ Kernel', 'Violation Rate': '0.000%' },
  },
  actuators: {
    id: 'actuators',
    name: 'VFD & Chiller Dispatch',
    layer: 'L4 · Execution',
    latency: '15 ms',
    math: 'u_t = \\text{clamp}(u^*, u_{min}, u_{max}) \\quad |\\Delta u| \\le \\text{slew\\_rate}',
    description:
      'Translates certified control vectors into smooth 4-20mA current signals driving CRAH variable-frequency drives and chiller modulating valves.',
    metrics: { 'CRAH Slew Rate': '±5% RPM/s', 'Chiller Lag': '180–480s', 'Power Saved': '28.4% Mean' },
  },
};

export const AdctmControlLoopSvg: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const [activeNode, setActiveNode] = useState<string>('cbf');
  const [workloadLevel, setWorkloadLevel] = useState<'nominal' | 'burst' | 'low'>('nominal');
  const [signalFlowing, setSignalFlowing] = useState<boolean>(true);

  const selected = SUBSYSTEMS[activeNode] ?? SUBSYSTEMS.cbf;

  const getThermalState = () => {
    switch (workloadLevel) {
      case 'burst':
        return {
          color: '#E2855C',
          status: 'BURST LOAD · 1.4 MW',
          intakeT: '24.8°C',
          pue: '1.18',
          fanRpm: '88%',
          cbfMargin: '+2.2°C margin',
        };
      case 'low':
        return {
          color: '#D8AF5A',
          status: 'IDLE LOAD · 280 kW',
          intakeT: '19.4°C',
          pue: '1.09',
          fanRpm: '42%',
          cbfMargin: '+7.6°C margin',
        };
      default:
        return {
          color: '#68B994',
          status: 'NOMINAL · 720 kW',
          intakeT: '22.1°C',
          pue: '1.14',
          fanRpm: '64%',
          cbfMargin: '+4.9°C margin',
        };
    }
  };

  const thermal = getThermalState();

  return (
    <div className="bg-bg-2/70 border border-line p-4 sm:p-6 relative overflow-hidden">
      {/* Header Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-line">
        <div className="flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" aria-hidden="true" />
          <span className="font-mono text-[11px] text-fg tracking-[0.16em] uppercase">
            Closed-Loop Control Topology
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
          <span className="text-fg-muted mr-1 hidden sm:inline uppercase tracking-wider">Load:</span>
          {(
            [
              { id: 'low', label: '280kW' },
              { id: 'nominal', label: '720kW' },
              { id: 'burst', label: '1.4MW' },
            ] as const
          ).map((lvl) => (
            <button
              key={lvl.id}
              type="button"
              onClick={() => setWorkloadLevel(lvl.id)}
              className={`px-2.5 py-1 border transition-colors cursor-pointer ${
                workloadLevel === lvl.id
                  ? 'bg-accent-soft border-accent text-accent font-semibold'
                  : 'border-line text-fg-muted hover:text-fg hover:border-line-strong'
              }`}
            >
              {lvl.label}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setSignalFlowing(!signalFlowing)}
            title="Toggle animated signal flow"
            aria-label="Toggle animated signal flow"
            className="ml-1 p-1.5 border border-line text-fg-soft hover:text-accent hover:border-accent-line cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${signalFlowing ? 'text-accent' : 'text-fg-muted'}`} />
          </button>
        </div>
      </div>

      {/* SVG Schematic */}
      <div className="w-full overflow-x-auto pb-2">
        <svg
          viewBox="0 0 940 280"
          className="w-full min-w-[680px] h-auto select-none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="ADCTM closed-loop thermal control architecture diagram"
        >
          <defs>
            <linearGradient id="adctmFeedbackLine" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#68B994" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#D8AF5A" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#B4AEA3" stopOpacity="0.5" />
            </linearGradient>
            <marker id="adctm-arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#D8AF5A" />
            </marker>
            <marker id="adctm-arrow-safe" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#68B994" />
            </marker>
          </defs>

          {/* Subtle Drafting Guidelines */}
          <g stroke="rgba(243, 239, 230, 0.04)" strokeWidth="1">
            <line x1="20" y1="45" x2="920" y2="45" />
            <line x1="20" y1="125" x2="920" y2="125" />
            <line x1="20" y1="205" x2="920" y2="205" />
            <line x1="110" y1="20" x2="110" y2="265" />
            <line x1="490" y1="20" x2="490" y2="265" />
            <line x1="865" y1="20" x2="865" y2="265" />
          </g>

          {/* Conduits */}
          <line x1="180" y1="90" x2="230" y2="90" stroke={signalFlowing ? '#D8AF5A' : 'rgba(243,239,230,0.2)'} strokeWidth="1.5" markerEnd="url(#adctm-arrow-accent)" className={signalFlowing ? 'animate-signal-pulse' : ''} />
          <text x="205" y="80" fill="#767067" fontSize="9" fontFamily="monospace" textAnchor="middle">10Hz</text>

          <line x1="370" y1="90" x2="420" y2="90" stroke={signalFlowing ? '#D8AF5A' : 'rgba(243,239,230,0.2)'} strokeWidth="1.5" markerEnd="url(#adctm-arrow-accent)" className={signalFlowing ? 'animate-signal-pulse' : ''} />
          <text x="395" y="80" fill="#767067" fontSize="9" fontFamily="monospace" textAnchor="middle">4.1ms</text>

          <line x1="560" y1="90" x2="610" y2="90" stroke={signalFlowing ? '#D8AF5A' : 'rgba(243,239,230,0.2)'} strokeWidth="1.5" markerEnd="url(#adctm-arrow-accent)" className={signalFlowing ? 'animate-signal-pulse' : ''} />
          <text x="585" y="80" fill="#767067" fontSize="9" fontFamily="monospace" textAnchor="middle">a_raw</text>

          <line x1="750" y1="90" x2="800" y2="90" stroke={signalFlowing ? '#68B994' : 'rgba(243,239,230,0.2)'} strokeWidth="1.5" markerEnd="url(#adctm-arrow-safe)" className={signalFlowing ? 'animate-signal-pulse' : ''} />
          <text x="775" y="80" fill="#68B994" fontSize="9" fontFamily="monospace" textAnchor="middle">u_safe</text>

          {/* Return Feedback Path */}
          <path
            d="M 865 135 L 865 215 L 110 215 L 110 135"
            fill="none"
            stroke="url(#adctmFeedbackLine)"
            strokeWidth="1.5"
            markerEnd="url(#adctm-arrow-accent)"
            className={signalFlowing ? 'animate-signal-pulse-fast' : ''}
          />
          <rect x="360" y="203" width="240" height="24" fill="#07080A" stroke="rgba(243,239,230,0.12)" />
          <text x="480" y="218" fill="#B4AEA3" fontSize="9" fontFamily="monospace" textAnchor="middle">
            ↻ CONVECTIVE HEAT TRANSFER &amp; TRANSPORT LAG
          </text>

          {/* Nodes */}
          {[
            { id: 'sensors', x: 40, w: 140, tag: '00 · INGEST', t1: 'DATA HALL', t2: 'SENSOR GRID', sub: '256 Telemetry Nodes', dot: '#68B994' },
            { id: 'fno', x: 230, w: 140, tag: '01 · SURROGATE', t1: 'FNO NEURAL', t2: 'SURROGATE', sub: '3D Heat Flux · 4.1ms', dot: '#D8AF5A' },
            { id: 'sac', x: 420, w: 140, tag: '02 · POLICY', t1: 'SAFE SOFT', t2: 'ACTOR-CRITIC', sub: 'Proposal · 1.2ms', dot: '#D8AF5A' },
            { id: 'cbf', x: 610, w: 140, tag: '03 · SHIELD', t1: 'BARRIER SHIELD', t2: '(CBF QP)', sub: 'h(x) ≥ 0 · OSQP', dot: '#68B994', signature: true },
            { id: 'actuators', x: 800, w: 130, tag: '04 · ACTUATE', t1: 'VFD & CHILLER', t2: 'DISPATCH', sub: '4-20mA Signal Bus', dot: '#D8AF5A' },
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
                  stroke={isActive ? '#D8AF5A' : n.signature ? 'rgba(216, 175, 90, 0.42)' : 'rgba(243, 239, 230, 0.14)'}
                  strokeWidth={isActive ? '1.75' : '1'}
                />
                <text x={n.x + 12} y="64" fill="#D8AF5A" fontSize="8" fontFamily="monospace" fontWeight="bold">
                  {n.tag}
                </text>
                <text x={n.x + 12} y="82" fill="#F3EFE6" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  {n.t1}
                </text>
                <text x={n.x + 12} y="96" fill="#F3EFE6" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  {n.t2}
                </text>
                <text x={n.x + 12} y="118" fill={n.signature ? '#68B994' : '#B4AEA3'} fontSize="8.5" fontFamily="monospace">
                  {n.sub}
                </text>
                <circle cx={n.x + n.w - 14} cy="60" r="2.8" fill={n.dot} />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Inspector + Live Telemetry Footer */}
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
              <span className="text-fg-muted uppercase tracking-wider">Telemetry</span>
              <span className="flex items-center gap-1.5 font-semibold" style={{ color: thermal.color }}>
                <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: thermal.color }} />
                {thermal.status}
              </span>
            </div>

            <div className="space-y-2.5 font-mono text-xs">
              <div className="flex justify-between items-center">
                <span className="text-fg-soft flex items-center gap-1.5">
                  <Thermometer className="w-3.5 h-3.5 text-accent" /> Intake T:
                </span>
                <span className="font-bold text-fg tabular-nums">{thermal.intakeT}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-fg-soft flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-signal-ok" /> Facility PUE:
                </span>
                <span className="font-bold text-signal-ok tabular-nums">{thermal.pue}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-fg-soft flex items-center gap-1.5">
                  <Wind className="w-3.5 h-3.5 text-accent" /> CRAH Fan:
                </span>
                <span className="font-bold text-fg tabular-nums">{thermal.fanRpm}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-fg-soft flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-accent" /> CBF Margin:
                </span>
                <span className="font-bold text-accent tabular-nums">{thermal.cbfMargin}</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-2.5 border-t border-line text-[10px] font-mono text-fg-muted flex items-center gap-1.5">
            <CheckCircle2 className="w-3 h-3 text-signal-ok shrink-0" />
            <span>ASHRAE A1 envelope verified</span>
          </div>
        </div>
      </div>
    </div>
  );
};
