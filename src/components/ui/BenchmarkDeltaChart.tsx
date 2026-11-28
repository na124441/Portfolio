'use client';

import React, { useState } from 'react';

interface BenchmarkDeltaChartProps {
  projectSlug: string;
}

export const BenchmarkDeltaChart: React.FC<BenchmarkDeltaChartProps> = ({ projectSlug }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  if (projectSlug === 'adctm') {
    const data = [
      { hour: '00:00', pid: 1.44, adctm: 1.12, delta: '-22.2%' },
      { hour: '04:00', pid: 1.41, adctm: 1.10, delta: '-22.0%' },
      { hour: '08:00', pid: 1.49, adctm: 1.14, delta: '-23.5%' },
      { hour: '12:00', pid: 1.58, adctm: 1.16, delta: '-26.6%' },
      { hour: '14:00', pid: 1.62, adctm: 1.16, delta: '-28.4%' },
      { hour: '16:00', pid: 1.57, adctm: 1.15, delta: '-26.8%' },
      { hour: '20:00', pid: 1.48, adctm: 1.13, delta: '-23.6%' },
      { hour: '23:59', pid: 1.45, adctm: 1.11, delta: '-23.4%' },
    ];

    return (
      <div className="bg-bg-2 p-5 sm:p-7 my-8 border border-line">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-line">
          <div>
            <span className="font-mono text-[10px] text-accent uppercase tracking-wider block">
              EMPIRICAL BENCHMARK // 24-HOUR TELEMETRY SWEEP
            </span>
            <h4 className="font-mono text-sm sm:text-base font-bold text-fg mt-0.5">
              Power Usage Effectiveness (PUE) vs. Traditional Reactive PID
            </h4>
          </div>
          <div className="flex items-center gap-4 font-mono text-xs">
            <span className="flex items-center gap-1.5 text-fg-muted">
              <span className="w-3 h-0.5 bg-fg-muted inline-block" />
              Baseline PID (Mean: 1.51)
            </span>
            <span className="flex items-center gap-1.5 text-accent">
              <span className="w-3 h-0.5 bg-accent inline-block" />
              Safe-SAC + FNO (Mean: 1.14)
            </span>
          </div>
        </div>

        <div className="w-full overflow-x-auto">
          <svg viewBox="0 0 760 260" className="w-full min-w-[620px] h-auto select-none">
            <defs>
              <linearGradient id="pueDeltaFill" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#70B7FF" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#70B7FF" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
              <line x1="60" y1="30" x2="730" y2="30" />
              <line x1="60" y1="80" x2="730" y2="80" />
              <line x1="60" y1="130" x2="730" y2="130" />
              <line x1="60" y1="180" x2="730" y2="180" />
              <line x1="60" y1="220" x2="730" y2="220" stroke="rgba(255,255,255,0.14)" />
            </g>

            <text x="50" y="34" fill="#69788E" fontSize="9" fontFamily="monospace" textAnchor="end">1.70</text>
            <text x="50" y="84" fill="#69788E" fontSize="9" fontFamily="monospace" textAnchor="end">1.50</text>
            <text x="50" y="134" fill="#69788E" fontSize="9" fontFamily="monospace" textAnchor="end">1.30</text>
            <text x="50" y="184" fill="#69788E" fontSize="9" fontFamily="monospace" textAnchor="end">1.10</text>
            <text x="50" y="224" fill="#69788E" fontSize="9" fontFamily="monospace" textAnchor="end">1.00</text>

            <polygon
              points="70,95 160,102 250,82 340,60 430,50 520,62 610,85 700,92 700,172 610,168 520,163 430,160 340,160 250,165 160,175 70,170"
              fill="url(#pueDeltaFill)"
            />

            <polyline
              points="70,95 160,102 250,82 340,60 430,50 520,62 610,85 700,92"
              fill="none"
              stroke="#69788E"
              strokeWidth="2"
              strokeDasharray="4 4"
            />

            <polyline
              points="70,170 160,175 250,165 340,160 430,160 520,163 610,168 700,172"
              fill="none"
              stroke="#70B7FF"
              strokeWidth="2.5"
            />

            {data.map((d, i) => {
              const x = 70 + i * 90;
              const yAdctm = [170, 175, 165, 160, 160, 163, 168, 172][i];
              const yPid = [95, 102, 82, 60, 50, 62, 85, 92][i];

              return (
                <g
                  key={d.hour}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  {hoveredIndex === i && (
                    <line x1={x} y1={30} x2={x} y2={220} stroke="#70B7FF" strokeWidth="1" strokeDasharray="2 2" />
                  )}
                  <circle cx={x} cy={yAdctm} r={hoveredIndex === i ? '5' : '3.5'} fill="#70B7FF" />
                  <circle cx={x} cy={yPid} r="3" fill="#A0AEC0" />
                  <text x={x} y="240" fill="#69788E" fontSize="9" fontFamily="monospace" textAnchor="middle">
                    {d.hour}
                  </text>
                </g>
              );
            })}

            <g transform="translate(430, 30)">
              <rect x="-65" y="-12" width="130" height="22" fill="#080B12" stroke="#70B7FF" strokeWidth="1" />
              <text x="0" y="3" fill="#70B7FF" fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                PEAK DELTA: -28.4%
              </text>
            </g>
          </svg>
        </div>

        <div className="mt-4 pt-3 border-t border-line flex flex-wrap items-center justify-between font-mono text-xs text-fg-soft">
          <div className="flex items-center gap-2">
            <span className="text-fg-muted">SELECTED INTERVAL:</span>
            <span className="text-fg font-semibold">
              {hoveredIndex !== null ? data[hoveredIndex].hour : '14:00 (Peak Compute Load)'}
            </span>
          </div>
          <div className="flex items-center gap-6">
            <span>
              Baseline PUE: <strong className="text-fg">{hoveredIndex !== null ? data[hoveredIndex].pid : '1.62'}</strong>
            </span>
            <span>
              ADCTM PUE: <strong className="text-accent">{hoveredIndex !== null ? data[hoveredIndex].adctm : '1.16'}</strong>
            </span>
            <span>
              Cooling Energy Saved: <strong className="text-emerald-400">{hoveredIndex !== null ? data[hoveredIndex].delta : '-28.4%'}</strong>
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (projectSlug === 'self-aware-spacecraft') {
    return (
      <div className="bg-bg-2 p-5 sm:p-7 my-8 border border-line">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-line">
          <div>
            <span className="font-mono text-[10px] text-accent uppercase tracking-wider block">
              PARETO FRONTIER // LATENCY VS ACCURACY
            </span>
            <h4 className="font-mono text-sm sm:text-base font-bold text-fg mt-0.5">
              Anomaly Isolation Latency vs. Diagnostic Precision
            </h4>
          </div>
          <span className="text-[11px] font-mono text-fg-muted">RAD-HARD MCU FOOTPRINT (&lt;64KB SRAM)</span>
        </div>

        <div className="w-full overflow-x-auto">
          <svg viewBox="0 0 720 250" className="w-full min-w-[580px] h-auto select-none">
            <defs>
              <linearGradient id="paretoGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#69788E" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#70B7FF" stopOpacity="0.9" />
              </linearGradient>
            </defs>

            <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
              <line x1="60" y1="30" x2="680" y2="30" />
              <line x1="60" y1="80" x2="680" y2="80" />
              <line x1="60" y1="130" x2="680" y2="130" />
              <line x1="60" y1="180" x2="680" y2="180" />
              <line x1="60" y1="210" x2="680" y2="210" stroke="rgba(255,255,255,0.14)" />
            </g>

            <text x="50" y="34" fill="#69788E" fontSize="9" fontFamily="monospace" textAnchor="end">100%</text>
            <text x="50" y="84" fill="#69788E" fontSize="9" fontFamily="monospace" textAnchor="end">90%</text>
            <text x="50" y="134" fill="#69788E" fontSize="9" fontFamily="monospace" textAnchor="end">80%</text>
            <text x="50" y="184" fill="#69788E" fontSize="9" fontFamily="monospace" textAnchor="end">70%</text>

            <line x1="380" y1="20" x2="380" y2="210" stroke="#F87171" strokeWidth="1" strokeDasharray="3 3" />
            <text x="385" y="40" fill="#F87171" fontSize="8" fontFamily="monospace">
              HARD 10ms DEADLINE
            </text>

            <path
              d="M 120 180 Q 220 50 620 40"
              fill="none"
              stroke="url(#paretoGrad)"
              strokeWidth="2"
              strokeDasharray="4 4"
            />

            <circle cx="120" cy="180" r="4.5" fill="#A0AEC0" />
            <text x="130" y="183" fill="#A0AEC0" fontSize="9" fontFamily="monospace">
              Fixed Threshold (0.4ms, 71.4%)
            </text>

            <circle cx="280" cy="48" r="6" fill="#70B7FF" stroke="#080B12" strokeWidth="2" />
            <rect x="230" y="60" width="165" height="34" fill="#080B12" stroke="#70B7FF" strokeWidth="1" />
            <text x="240" y="74" fill="#70B7FF" fontSize="9" fontFamily="monospace" fontWeight="bold">
              ★ T-GNN (4.2ms, 99.1%)
            </text>
            <text x="240" y="87" fill="#A0AEC0" fontSize="8" fontFamily="monospace">
              48KB SRAM · RAD-HARD
            </text>

            <circle cx="620" cy="40" r="4.5" fill="#69788E" />
            <text x="520" y="28" fill="#69788E" fontSize="9" fontFamily="monospace">
              FP32 Dense GNN (148ms, 99.4%)
            </text>

            <text x="120" y="225" fill="#69788E" fontSize="9" fontFamily="monospace" textAnchor="middle">0.4ms</text>
            <text x="280" y="225" fill="#70B7FF" fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="middle">4.2ms</text>
            <text x="380" y="225" fill="#F87171" fontSize="9" fontFamily="monospace" textAnchor="middle">10.0ms</text>
            <text x="620" y="225" fill="#69788E" fontSize="9" fontFamily="monospace" textAnchor="middle">150ms</text>
          </svg>
        </div>
      </div>
    );
  }

  return null;
};
