'use client';

import React, { useMemo, useState } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  ReferenceLine,
  Cell,
  LabelList,
  ZAxis,
} from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import {
  SCALING_RUNS,
  PARETO_FRONTIER_2M,
  ANOVA_TABLE,
} from '@/data/writing/tinystories-scaling-laws';
import { cn } from '@/lib/utils';

type VolumeFilter = '100K' | '500K' | '2M';
type ViewTab = 'trajectories' | 'pareto' | 'anova';

const MODEL_COLORS = {
  Small: '#7FA7D6',
  Medium: '#D8AF5A',
  Large: '#68B994',
} as const;

const trajectoryConfig: ChartConfig = {
  Small: { label: 'Small (462.7K)', color: MODEL_COLORS.Small },
  Medium: { label: 'Medium (3.29M)', color: MODEL_COLORS.Medium },
  Large: { label: 'Large (10.85M)', color: MODEL_COLORS.Large },
};

const anovaConfig: ChartConfig = {
  shareNum: { label: 'Variance Share (%)', color: '#D8AF5A' },
};

const paretoConfig: ChartConfig = {
  valLoss: { label: 'Val Loss (nats)', color: '#D8AF5A' },
};

export function ScalingInteractiveCharts() {
  const [activeTab, setActiveTab] = useState<ViewTab>('trajectories');
  const [volume, setVolume] = useState<VolumeFilter>('2M');
  const [zoomPostInit, setZoomPostInit] = useState<boolean>(true);

  const trajectoryData = useMemo(() => {
    const steps = zoomPostInit ? [50, 100, 150] : [0, 50, 100, 150];
    return steps.map((step) => {
      const row: Record<string, number | string> = { step: `Step ${step}` };
      for (const model of ['Small', 'Medium', 'Large'] as const) {
        const run = SCALING_RUNS.find((r) => r.model === model && r.volumeLabel === volume);
        const pt = run?.history.find((h) => h.step === step);
        if (pt) {
          row[model] = Number(pt.valLoss.toFixed(4));
        }
      }
      return row;
    });
  }, [volume, zoomPostInit]);

  const paretoPoints = useMemo(
    () =>
      PARETO_FRONTIER_2M.filter((p) => p.status === 'PARETO').map((p) => ({
        x: p.flopsT,
        y: p.valLoss,
        label: `${p.model[0]}@${p.step}`,
        config: p.config,
        model: p.model,
        flopsLabel: p.flopsLabel,
        status: p.status,
      })),
    []
  );

  const dominatedPoints = useMemo(
    () =>
      PARETO_FRONTIER_2M.filter((p) => p.status === 'Dominated').map((p) => ({
        x: p.flopsT,
        y: p.valLoss,
        label: `${p.model[0]}@${p.step}`,
        config: `${p.config} (dom. ${p.note})`,
        model: p.model,
        flopsLabel: p.flopsLabel,
        status: p.status,
      })),
    []
  );

  const anovaData = useMemo(
    () =>
      ANOVA_TABLE.filter((row) => row.source !== 'Total').map((row) => ({
        source: row.source,
        shareNum: row.shareNum,
        label: row.share,
        stat: row.fStat !== '—' ? `F = ${row.fStat}, p = ${row.pVal}` : `SS = ${row.ss}`,
      })),
    []
  );

  return (
    <div
      id="interactive-telemetry"
      className="my-8 scroll-mt-24 border border-line bg-bg-2/85 p-5 sm:p-6 corner-brackets"
    >
      {/* Header & Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 mb-5 border-b border-line">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent block">
            Interactive Telemetry // scaling_results.json
          </span>
          <h4 className="font-display text-base sm:text-lg font-bold text-fg mt-0.5">
            {activeTab === 'trajectories' && 'Validation Loss Trajectories by Model & Corpus Volume'}
            {activeTab === 'pareto' && 'Iso-FLOP Pareto Frontier (2M Token Runs)'}
            {activeTab === 'anova' && 'Two-Way ANOVA Variance Decomposition'}
          </h4>
        </div>

        <div
          className="inline-flex flex-wrap border border-line bg-bg p-0.5 self-start lg:self-auto"
          role="tablist"
          aria-label="Interactive scaling telemetry views"
        >
          {(
            [
              { id: 'trajectories', label: 'Trajectories' },
              { id: 'pareto', label: 'Iso-FLOP Pareto' },
              { id: 'anova', label: 'ANOVA Share' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer rounded-[1px]',
                activeTab === tab.id
                  ? 'bg-accent text-accent-ink font-semibold'
                  : 'text-fg-soft hover:text-fg'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Controls for Trajectory view */}
      {activeTab === 'trajectories' && (
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-1.5 font-mono text-[11px]">
            <span className="text-fg-muted uppercase tracking-wider text-[10px] mr-1">
              Volume:
            </span>
            {(['100K', '500K', '2M'] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setVolume(v)}
                className={cn(
                  'px-2.5 py-1 border rounded-[2px] transition-colors cursor-pointer',
                  volume === v
                    ? 'border-accent bg-accent-soft text-accent font-semibold'
                    : 'border-line text-fg-soft hover:text-fg hover:border-line-strong'
                )}
              >
                {v}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setZoomPostInit((prev) => !prev)}
            className={cn(
              'px-2.5 py-1 border rounded-[2px] font-mono text-[10px] uppercase tracking-[0.12em] transition-colors cursor-pointer',
              zoomPostInit
                ? 'border-accent-line bg-accent-soft text-accent'
                : 'border-line text-fg-soft hover:text-fg'
            )}
          >
            {zoomPostInit ? 'Zoomed: Step ≥ 50' : 'Full: Step 0–150'}
          </button>
        </div>
      )}

      {/* Charts */}
      {activeTab === 'trajectories' && (
        <ChartContainer config={trajectoryConfig} className="h-[290px] sm:h-[320px]">
          <LineChart data={trajectoryData} margin={{ top: 14, right: 20, left: 4, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(243,239,230,0.08)" vertical={false} />
            <XAxis
              dataKey="step"
              tick={{ fill: '#767067', fontSize: 11, fontFamily: 'var(--font-mono)' }}
              axisLine={{ stroke: 'rgba(243,239,230,0.16)' }}
              tickLine={false}
            />
            <YAxis
              domain={zoomPostInit ? [2.25, 2.96] : [2.1, 5.8]}
              tickFormatter={(v) => Number(v).toFixed(2)}
              tick={{ fill: '#767067', fontSize: 11, fontFamily: 'var(--font-mono)' }}
              axisLine={false}
              tickLine={false}
              width={48}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  labelFormatter={(lbl) => `${lbl} · ${volume} corpus`}
                  valueFormatter={(val) => `${Number(val).toFixed(4)} nats`}
                />
              }
            />
            {zoomPostInit && (
              <ReferenceLine
                y={2.2998}
                stroke="rgba(243,239,230,0.28)"
                strokeDasharray="4 4"
                label={{
                  value: 'train_2M bigram (2.300)',
                  position: 'insideBottomRight',
                  fill: '#B4AEA3',
                  fontSize: 10,
                  fontFamily: 'var(--font-mono)',
                }}
              />
            )}
            <Line
              type="monotone"
              dataKey="Small"
              stroke={MODEL_COLORS.Small}
              strokeWidth={2.2}
              dot={{ r: 4, fill: MODEL_COLORS.Small, strokeWidth: 0 }}
              activeDot={{ r: 6 }}
              isAnimationActive={true}
              animationDuration={650}
            />
            <Line
              type="monotone"
              dataKey="Medium"
              stroke={MODEL_COLORS.Medium}
              strokeWidth={2.2}
              dot={{ r: 4, fill: MODEL_COLORS.Medium, strokeWidth: 0 }}
              activeDot={{ r: 6 }}
              isAnimationActive={true}
              animationDuration={750}
            />
            <Line
              type="monotone"
              dataKey="Large"
              stroke={MODEL_COLORS.Large}
              strokeWidth={2.4}
              dot={{ r: 4, fill: MODEL_COLORS.Large, strokeWidth: 0 }}
              activeDot={{ r: 6 }}
              isAnimationActive={true}
              animationDuration={850}
            />
          </LineChart>
        </ChartContainer>
      )}

      {activeTab === 'pareto' && (
        <ChartContainer config={paretoConfig} className="h-[290px] sm:h-[320px]">
          <ScatterChart margin={{ top: 18, right: 26, left: 6, bottom: 12 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(243,239,230,0.08)" />
            <XAxis
              type="number"
              dataKey="x"
              name="Compute"
              scale="log"
              domain={[0.4, 52]}
              ticks={[0.5, 1, 2, 5, 10, 20, 40]}
              tickFormatter={(v) => `${v}T`}
              tick={{ fill: '#767067', fontSize: 11, fontFamily: 'var(--font-mono)' }}
              axisLine={{ stroke: 'rgba(243,239,230,0.16)' }}
              tickLine={false}
            />
            <YAxis
              type="number"
              dataKey="y"
              name="Val Loss"
              domain={[2.28, 2.95]}
              tickFormatter={(v) => Number(v).toFixed(2)}
              tick={{ fill: '#767067', fontSize: 11, fontFamily: 'var(--font-mono)' }}
              axisLine={false}
              tickLine={false}
              width={48}
            />
            <ZAxis range={[90, 90]} />
            <ChartTooltip
              cursor={{ strokeDasharray: '3 3', stroke: 'rgba(243,239,230,0.2)' }}
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const d = payload[0].payload as {
                  config: string;
                  flopsLabel: string;
                  y: number;
                  status: string;
                };
                return (
                  <div className="min-w-[12rem] border border-line-strong bg-bg/95 backdrop-blur-md px-3 py-2.5 text-xs shadow-[0_8px_28px_rgba(0,0,0,0.65)]">
                    <div className="font-mono text-[11px] font-semibold text-fg border-b border-line pb-1 mb-1.5">
                      {d.config}
                    </div>
                    <div className="space-y-1 font-mono text-[11px]">
                      <div className="flex justify-between gap-4">
                        <span className="text-fg-muted">Compute</span>
                        <span className="text-fg tabular-nums">{d.flopsLabel} FLOPs</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-fg-muted">Val Loss</span>
                        <span className="text-accent font-semibold tabular-nums">
                          {d.y.toFixed(4)} nats
                        </span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-fg-muted">Status</span>
                        <span
                          className={
                            d.status === 'PARETO' ? 'text-signal-ok' : 'text-signal-warn'
                          }
                        >
                          {d.status}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              }}
            />
            <Scatter
              name="Pareto Frontier"
              data={paretoPoints}
              line={{ stroke: '#D8AF5A', strokeWidth: 2, strokeDasharray: '5 4' }}
              fill="#D8AF5A"
              isAnimationActive={true}
              animationDuration={750}
            >
              {paretoPoints.map((pt) => (
                <Cell key={pt.label} fill={MODEL_COLORS[pt.model]} />
              ))}
              <LabelList
                dataKey="label"
                position="top"
                offset={9}
                fill="#F3EFE6"
                fontSize={10}
                fontFamily="var(--font-mono)"
              />
            </Scatter>
            <Scatter
              name="Dominated Checkpoints"
              data={dominatedPoints}
              fill="#07080A"
              stroke="#E2855C"
              strokeWidth={2}
              isAnimationActive={true}
              animationDuration={750}
            >
              <LabelList
                dataKey="label"
                position="top"
                offset={9}
                fill="#E2855C"
                fontSize={10}
                fontFamily="var(--font-mono)"
              />
            </Scatter>
          </ScatterChart>
        </ChartContainer>
      )}

      {activeTab === 'anova' && (
        <ChartContainer config={anovaConfig} className="h-[260px] sm:h-[290px]">
          <BarChart
            data={anovaData}
            margin={{ top: 24, right: 20, left: 4, bottom: 8 }}
            barCategoryGap="30%"
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(243,239,230,0.08)" vertical={false} />
            <XAxis
              dataKey="source"
              tick={{ fill: '#F3EFE6', fontSize: 11, fontFamily: 'var(--font-mono)' }}
              axisLine={{ stroke: 'rgba(243,239,230,0.16)' }}
              tickLine={false}
            />
            <YAxis
              domain={[0, 112]}
              tickFormatter={(v) => `${v}%`}
              tick={{ fill: '#767067', fontSize: 11, fontFamily: 'var(--font-mono)' }}
              axisLine={false}
              tickLine={false}
              width={48}
            />
            <ChartTooltip
              cursor={{ fill: 'rgba(243,239,230,0.04)' }}
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const d = payload[0].payload as {
                  source: string;
                  label: string;
                  stat: string;
                };
                return (
                  <div className="border border-line-strong bg-bg/95 px-3 py-2.5 text-xs shadow-[0_8px_28px_rgba(0,0,0,0.65)] font-mono">
                    <div className="text-fg font-semibold mb-1">{d.source}</div>
                    <div className="text-accent font-bold">{d.label} variance share</div>
                    <div className="text-fg-muted text-[11px] mt-0.5">{d.stat}</div>
                  </div>
                );
              }}
            />
            <Bar
              dataKey="shareNum"
              barSize={68}
              radius={[2, 2, 0, 0]}
              isAnimationActive={true}
              animationDuration={800}
            >
              {anovaData.map((entry, idx) => (
                <Cell
                  key={entry.source}
                  fill={idx === 0 ? '#D8AF5A' : idx === 1 ? '#7FA7D6' : '#767067'}
                />
              ))}
              <LabelList
                dataKey="label"
                position="top"
                fill="#F3EFE6"
                fontSize={12}
                fontFamily="var(--font-mono)"
                fontWeight={600}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      )}

      {/* Legend / Footer */}
      <div className="mt-4 pt-3 border-t border-line flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-fg-muted">
        <div className="flex flex-wrap items-center gap-4">
          {activeTab === 'anova' ? (
            <span>Joint OLS: R² = 0.9547 · α_N = 0.02528 (p = 2.95×10⁻⁵) · α_D = 0.000032 (p = 0.990)</span>
          ) : (
            <>
              <span className="inline-flex items-center gap-1.5 text-fg-soft">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: MODEL_COLORS.Small }} />
                Small (462.7K)
              </span>
              <span className="inline-flex items-center gap-1.5 text-fg-soft">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: MODEL_COLORS.Medium }} />
                Medium (3.29M)
              </span>
              <span className="inline-flex items-center gap-1.5 text-fg-soft">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: MODEL_COLORS.Large }} />
                Large (10.85M)
              </span>
              {activeTab === 'pareto' && (
                <span className="inline-flex items-center gap-1.5 text-signal-warn">
                  <span className="w-2.5 h-2.5 rounded-full border-2 border-signal-warn" />
                  Dominated
                </span>
              )}
            </>
          )}
        </div>
        <span>Source: results/scaling_results.json (seed = 42, CUDA)</span>
      </div>
    </div>
  );
}
