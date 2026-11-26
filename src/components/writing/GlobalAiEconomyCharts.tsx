'use client';

import React, { useState } from 'react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ReferenceLine,
  Cell,
  LabelList,
} from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import {
  Database,
  BarChart3,
  Sigma,
  Cpu,
  TrendingUp,
  Landmark,
  Zap,
  Coins,
  CheckCircle2,
} from 'lucide-react';
import { cn } from '@/lib/utils';

/* ============================================================================
   1. AI Compute & Cost Scaling (Section 1)
   ============================================================================ */

const SCALING_STEPS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const computeScalingData = SCALING_STEPS.map((x) => ({
  scale: `${x}×`,
  x,
  modeled: Number(Math.pow(x, 1.6986).toFixed(2)),
  linearRef: x,
}));

const costScalingData = SCALING_STEPS.map((x) => ({
  scale: `${x}×`,
  x,
  modeled: Number(Math.pow(x, 0.8255).toFixed(2)),
  linearRef: x,
}));

const scalingChartConfig: ChartConfig = {
  modeled: {
    label: 'Modeled Elasticity Curve',
    color: '#d4af37',
  },
  linearRef: {
    label: 'Linear 1:1 Reference (β = 1.0)',
    color: '#7c8891',
  },
};

export function ComputeCostScalingChart() {
  const [activeMetric, setActiveMetric] = useState<'compute' | 'cost'>('compute');

  const isCompute = activeMetric === 'compute';
  const data = isCompute ? computeScalingData : costScalingData;

  return (
    <div className="my-8 border border-line bg-surface/80 p-5 sm:p-6 corner-brackets">
      {/* Header & Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-5 border-b border-line">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-accent block">
            FIGURE 01 // POWER-LAW SCALING ELASTICITIES
          </span>
          <h4 className="font-display text-base sm:text-lg font-bold text-fg mt-0.5">
            {isCompute
              ? 'Training Compute vs. Model Parameters'
              : 'Training Cost vs. Training Compute'}
          </h4>
        </div>

        <div
          className="inline-flex border border-line bg-bg/60 p-0.5 self-start sm:self-auto"
          role="tablist"
          aria-label="Scaling elasticity metric"
        >
          <button
            type="button"
            role="tab"
            aria-selected={isCompute}
            onClick={() => setActiveMetric('compute')}
            className={cn(
              'px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer',
              isCompute
                ? 'bg-accent text-accent-ink font-semibold'
                : 'text-fg-soft hover:text-fg'
            )}
          >
            Compute (β = 1.6986)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!isCompute}
            onClick={() => setActiveMetric('cost')}
            className={cn(
              'px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer',
              !isCompute
                ? 'bg-accent text-accent-ink font-semibold'
                : 'text-fg-soft hover:text-fg'
            )}
          >
            Cost (β = 0.8255)
          </button>
        </div>
      </div>

      {/* Regression Stats Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        <div className="border border-line bg-bg/50 px-3 py-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted block">
            Elasticity (β)
          </span>
          <span className="font-mono text-sm sm:text-base font-bold text-accent tabular-nums">
            {isCompute ? '1.6986' : '0.8255'}
          </span>
        </div>
        <div className="border border-line bg-bg/50 px-3 py-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted block">
            Fit (R²)
          </span>
          <span className="font-mono text-sm sm:text-base font-bold text-fg tabular-nums">
            {isCompute ? '0.8494' : '0.8624'}
          </span>
        </div>
        <div className="border border-line bg-bg/50 px-3 py-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted block">
            Sample Size (n)
          </span>
          <span className="font-mono text-sm sm:text-base font-bold text-fg tabular-nums">
            {isCompute ? '481 obs' : '178 runs'}
          </span>
        </div>
        <div className="border border-line bg-bg/50 px-3 py-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted block">
            Scaling Regime
          </span>
          <span className="font-mono text-xs sm:text-sm font-semibold text-fg-soft">
            {isCompute ? 'Superlinear (3.25× / 2×)' : 'Sublinear (~17.5% defl.)'}
          </span>
        </div>
      </div>

      {/* Recharts AreaChart */}
      <ChartContainer config={scalingChartConfig} className="h-[270px] sm:h-[310px]">
        <AreaChart data={data} margin={{ top: 12, right: 16, left: 0, bottom: 4 }}>
          <defs>
            <linearGradient id="modeledElasticityFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#d4af37" stopOpacity={0.32} />
              <stop offset="95%" stopColor="#d4af37" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(254,255,255,0.07)" vertical={false} />
          <XAxis
            dataKey="scale"
            tick={{ fill: '#7c8891', fontSize: 11, fontFamily: 'var(--font-mono)' }}
            axisLine={{ stroke: 'rgba(254,255,255,0.14)' }}
            tickLine={false}
          />
          <YAxis
            tickFormatter={(v) => `${v}×`}
            tick={{ fill: '#7c8891', fontSize: 11, fontFamily: 'var(--font-mono)' }}
            axisLine={false}
            tickLine={false}
            width={48}
          />
          <ChartTooltip
            content={
              <ChartTooltipContent
                labelFormatter={(lbl) =>
                  isCompute
                    ? `Parameter Scale: ${lbl} baseline`
                    : `Compute Scale: ${lbl} baseline`
                }
                valueFormatter={(val) => `${val}×`}
              />
            }
          />
          <Area
            type="monotone"
            dataKey="linearRef"
            name="Linear 1:1 Reference (β = 1.0)"
            stroke="#7c8891"
            strokeWidth={1.5}
            strokeDasharray="4 4"
            fill="transparent"
            isAnimationActive={true}
            animationDuration={700}
          />
          <Area
            type="monotone"
            dataKey="modeled"
            name="Modeled Elasticity Curve"
            stroke="#d4af37"
            strokeWidth={2.5}
            fill="url(#modeledElasticityFill)"
            isAnimationActive={true}
            animationDuration={850}
          />
        </AreaChart>
      </ChartContainer>

      {/* Legend & Note */}
      <div className="mt-4 pt-3 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] font-mono text-fg-muted">
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex items-center gap-1.5 text-fg-soft">
            <span className="w-3 h-0.5 bg-accent inline-block" />
            Modeled Elasticity Curve ({isCompute ? 'y = x^1.6986' : 'y = x^0.8255'})
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-0.5 border-t border-dashed border-fg-muted inline-block" />
            Linear 1:1 Reference
          </span>
        </div>
        <span>White HC1 Robust OLS · Normalized Scale</span>
      </div>
    </div>
  );
}

/* ============================================================================
   2. Inference Token Economics (Section 3)
   ============================================================================ */

const inferencePricingData = [
  {
    tier: 'Input Tokens (Baseline)',
    multiplier: 1.0,
    label: '1.0×',
    note: 'Parallel prompt processing',
    fill: '#7c8891',
  },
  {
    tier: 'Output Tokens (Lower Bound)',
    multiplier: 2.6,
    label: '2.6×',
    note: 'High-throughput open-weight',
    fill: '#c29b27',
  },
  {
    tier: 'Output Tokens (Upper Bound)',
    multiplier: 4.7,
    label: '4.7×',
    note: 'Leading proprietary frontier',
    fill: '#d4af37',
  },
];

const inferenceChartConfig: ChartConfig = {
  multiplier: {
    label: 'Relative Price Multiplier (Input = 1.0×)',
    color: '#d4af37',
  },
};

export function InferenceTokenEconomicsChart() {
  return (
    <div className="my-8 border border-line bg-surface/80 p-5 sm:p-6 corner-brackets">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-line">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-accent block">
            FIGURE 02 // INFERENCE TOKEN PRICING ASYMMETRY
          </span>
          <h4 className="font-display text-base sm:text-lg font-bold text-fg mt-0.5">
            Output-to-Input Token Price Premium (2.6×–4.7×)
          </h4>
        </div>
        <span className="font-mono text-[11px] text-fg-muted border border-line px-2.5 py-1 bg-bg/50 self-start sm:self-auto">
          n = 7,099 API endpoints
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        {/* Horizontal Bar Chart */}
        <div className="lg:col-span-2">
          <ChartContainer config={inferenceChartConfig} className="h-[220px]">
            <BarChart
              data={inferencePricingData}
              layout="vertical"
              margin={{ top: 8, right: 44, left: 8, bottom: 8 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(254,255,255,0.07)"
                horizontal={false}
              />
              <XAxis
                type="number"
                domain={[0, 5.5]}
                tickFormatter={(v) => `${v}×`}
                tick={{ fill: '#7c8891', fontSize: 11, fontFamily: 'var(--font-mono)' }}
                axisLine={{ stroke: 'rgba(254,255,255,0.14)' }}
                tickLine={false}
              />
              <YAxis
                type="category"
                dataKey="tier"
                width={175}
                tick={{ fill: '#feffff', fontSize: 11, fontFamily: 'var(--font-mono)' }}
                axisLine={false}
                tickLine={false}
              />
              <ChartTooltip
                cursor={{ fill: 'rgba(254,255,255,0.04)' }}
                content={
                  <ChartTooltipContent
                    valueFormatter={(val) => `${val}× Input Baseline`}
                  />
                }
              />
              <ReferenceLine x={1.0} stroke="rgba(254,255,255,0.25)" strokeDasharray="3 3" />
              <Bar
                dataKey="multiplier"
                name="Price Multiplier"
                barSize={26}
                radius={[0, 2, 2, 0]}
                isAnimationActive={true}
                animationDuration={800}
              >
                {inferencePricingData.map((entry) => (
                  <Cell key={entry.tier} fill={entry.fill} />
                ))}
                <LabelList
                  dataKey="label"
                  position="right"
                  fill="#feffff"
                  fontSize={12}
                  fontFamily="var(--font-mono)"
                  fontWeight={600}
                />
              </Bar>
            </BarChart>
          </ChartContainer>
        </div>

        {/* Callout Stat Card for 2032 Frontier Output-Token Price */}
        <div className="border border-accent/40 bg-accent-soft/60 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
              2032 Base-Case Projection
            </span>
            <Coins className="w-4 h-4 text-accent" />
          </div>
          <div>
            <div className="font-mono text-3xl font-bold text-fg tabular-nums">
              $2.11
            </div>
            <div className="font-mono text-xs text-fg-soft mt-0.5">
              per Million Output Tokens
            </div>
          </div>
          <p className="font-sans text-xs text-fg-soft leading-relaxed border-t border-accent/20 pt-2.5">
            Autoregressive decoding is memory-bandwidth bound, sustaining a{' '}
            <span className="text-fg font-medium">2.6×–4.7×</span> price wedge over
            parallel prompt ingestion even as unit prices deflate.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   3. 2032 Base-Case Market Outlook (Section 5)
   ============================================================================ */

const outlookBaseCaseData = [
  {
    metric: 'Enterprise AI Revenue',
    value: 519.8,
    label: '$519.8B',
    interval80: '$452.2B – $593.6B',
    fill: '#019aa2',
  },
  {
    metric: 'AI Infrastructure CAPEX',
    value: 523.1,
    label: '$523.1B',
    interval80: '$453.0B – $599.8B',
    fill: '#d4af37',
  },
];

const outlookChartConfig: ChartConfig = {
  value: {
    label: '2032 Base-Case Projection ($B)',
    color: '#d4af37',
  },
};

export function MarketOutlook2032Chart() {
  return (
    <div className="my-8 border border-line bg-surface/80 p-5 sm:p-6 corner-brackets space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-line">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-accent block">
            FIGURE 03 // 2032 BASE-CASE MARKET OUTLOOK
          </span>
          <h4 className="font-display text-base sm:text-lg font-bold text-fg mt-0.5">
            Enterprise AI Revenue vs. Infrastructure CAPEX (2032)
          </h4>
        </div>
        <span className="font-mono text-[11px] text-accent border border-accent/35 bg-accent-soft px-2.5 py-1 self-start sm:self-auto">
          CAPEX Lead: +$3.3B
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {/* Side-by-Side Comparison Bar Chart */}
        <div className="lg:col-span-2 flex flex-col justify-between">
          <ChartContainer config={outlookChartConfig} className="h-[250px]">
            <BarChart
              data={outlookBaseCaseData}
              margin={{ top: 24, right: 20, left: 4, bottom: 8 }}
              barCategoryGap="28%"
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(254,255,255,0.07)"
                vertical={false}
              />
              <XAxis
                dataKey="metric"
                tick={{ fill: '#feffff', fontSize: 11, fontFamily: 'var(--font-mono)' }}
                axisLine={{ stroke: 'rgba(254,255,255,0.14)' }}
                tickLine={false}
              />
              <YAxis
                domain={[0, 600]}
                tickFormatter={(v) => `$${v}B`}
                tick={{ fill: '#7c8891', fontSize: 11, fontFamily: 'var(--font-mono)' }}
                axisLine={false}
                tickLine={false}
                width={56}
              />
              <ChartTooltip
                cursor={{ fill: 'rgba(254,255,255,0.04)' }}
                content={
                  <ChartTooltipContent
                    valueFormatter={(val) => `$${val}B USD`}
                  />
                }
              />
              <Bar
                dataKey="value"
                name="2032 Base Case"
                barSize={64}
                radius={[2, 2, 0, 0]}
                isAnimationActive={true}
                animationDuration={850}
              >
                {outlookBaseCaseData.map((entry) => (
                  <Cell key={entry.metric} fill={entry.fill} />
                ))}
                <LabelList
                  dataKey="label"
                  position="top"
                  fill="#feffff"
                  fontSize={13}
                  fontFamily="var(--font-mono)"
                  fontWeight={700}
                />
              </Bar>
            </BarChart>
          </ChartContainer>
        </div>

        {/* Paired Highlight Cards */}
        <div className="flex flex-col justify-between gap-4">
          <div className="border border-line bg-bg/60 p-4 flex-1 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-widest text-fg-muted">
                Data-Centre Electricity
              </span>
              <Zap className="w-4 h-4 text-accent" />
            </div>
            <div className="my-2">
              <span className="font-mono text-2xl sm:text-3xl font-bold text-fg tabular-nums">
                938 TWh
              </span>
            </div>
            <p className="font-mono text-[11px] text-fg-soft">
              ~3.1% of projected global grid supply (80% PI: 835.5–1,047.3 TWh)
            </p>
          </div>

          <div className="border border-line bg-bg/60 p-4 flex-1 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-widest text-fg-muted">
                Frontier Output-Token Price
              </span>
              <Coins className="w-4 h-4 text-accent" />
            </div>
            <div className="my-2">
              <span className="font-mono text-2xl sm:text-3xl font-bold text-accent tabular-nums">
                $2.11
              </span>
              <span className="font-mono text-xs text-fg-soft ml-1.5">/ 1M tokens</span>
            </div>
            <p className="font-mono text-[11px] text-fg-soft">
              Structural deflation 30% → 15% (80% PI: $1.70–$2.60)
            </p>
          </div>
        </div>
      </div>

      <p className="text-xs font-mono text-fg-muted border-t border-line pt-3">
        * Scenario-based probabilistic projections, not guaranteed outcomes.
      </p>
    </div>
  );
}

/* ============================================================================
   4. Disciplines & Methodology Matrix (Conclusion / Methodology Section)
   ============================================================================ */

interface DisciplineItem {
  id: string;
  title: string;
  icon: React.ElementType;
  summary: string;
  methods: string[];
  artifact: string;
}

const DISCIPLINES: DisciplineItem[] = [
  {
    id: 'data-engineering',
    title: 'Data Engineering',
    icon: Database,
    summary:
      'Deduplicated 20,872 raw files (quarantining 82 duplicate pairs) into 19 canonical Parquet tables with standardized schemas.',
    methods: ['DuckDB 2.0 & Polars Pipelines', 'Zero Synthesized Records', 'Schema Normalization'],
    artifact: '19 Canonical Parquet Datasets',
  },
  {
    id: 'statistical-analysis',
    title: 'Statistical Analysis',
    icon: BarChart3,
    summary:
      'Rigorous hypothesis testing, bootstrap confidence verification, and second-stage audits withdrawing unsupported claims.',
    methods: ['Bootstrap Verification', 'Quadratic Curvature Tests', 'Claim-Level Evidence Register'],
    artifact: '170,000+ Primary Observations',
  },
  {
    id: 'econometrics',
    title: 'Econometrics',
    icon: Sigma,
    summary:
      'Log-log elasticity estimation and structural-break diagnostics corrected for heteroskedasticity and non-stationary joins.',
    methods: ['White HC1 Robust SE', 'Breusch–Pagan Diagnostics', 'Chow Structural-Break (Q4 2022)'],
    artifact: 'β = 1.6986 (R² = 0.8494)',
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    icon: Cpu,
    summary:
      'Empirical evaluation of frontier model scaling, benchmark concavity, inference bottlenecks, and autoregressive memory bounds.',
    methods: ['FLOP-to-Parameter Scaling', 'Benchmark Saturation Analysis', 'Inference Regime Profiling'],
    artifact: '1,102 Models · 7,099 Endpoints',
  },
  {
    id: 'forecasting',
    title: 'Forecasting & Monte Carlo Simulation',
    icon: TrendingUp,
    summary:
      '10,000-draw probabilistic simulations calibrated with rolling-origin backtesting and structural growth deceleration.',
    methods: ['10,000-Draw Monte Carlo', '24-Month Rolling Backtest', 'Damped Growth Deceleration'],
    artifact: '2027–2032 Scenario Intervals',
  },
  {
    id: 'tech-economics',
    title: 'Technology Economics',
    icon: Landmark,
    summary:
      'Capital-revenue convergence modeling, hedonic labour compensation regressions, grid energy constraints, and sovereign strategy.',
    methods: ['CAPEX vs. Revenue Lag Models', 'Hedonic Wage Regressions', 'Grid & PUE Constraint Analysis'],
    artifact: '2032 Base Case ($519.8B / $523.1B)',
  },
];

export function DisciplinesMethodologyMatrix() {
  const [selectedId, setSelectedId] = useState<string>(DISCIPLINES[0].id);
  const active = DISCIPLINES.find((d) => d.id === selectedId) ?? DISCIPLINES[0];

  return (
    <div className="my-8 border border-line bg-surface/80 p-5 sm:p-6 corner-brackets space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-line">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-accent block">
            FIGURE 04 // INTERDISCIPLINARY RESEARCH MATRIX
          </span>
          <h4 className="font-display text-base sm:text-lg font-bold text-fg mt-0.5">
            Six Intersecting Disciplines & Verification Architecture
          </h4>
        </div>
        <span className="font-mono text-[11px] text-fg-muted">
          Select a pillar to inspect methods
        </span>
      </div>

      {/* 6-Pillar Interactive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {DISCIPLINES.map((item) => {
          const Icon = item.icon;
          const isSelected = item.id === selectedId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={cn(
                'text-left p-4 border transition-all duration-150 cursor-pointer flex flex-col justify-between gap-3',
                isSelected
                  ? 'border-accent bg-accent-soft/70 shadow-[0_0_20px_var(--accent-glow)]'
                  : 'border-line bg-bg/50 hover:border-line-strong hover:bg-surface-2/60'
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <div
                  className={cn(
                    'w-8 h-8 flex items-center justify-center border',
                    isSelected
                      ? 'border-accent bg-accent text-accent-ink'
                      : 'border-line bg-surface text-accent'
                  )}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
                  {isSelected ? 'ACTIVE' : 'INSPECT'}
                </span>
              </div>
              <div>
                <h5 className="font-display text-sm font-bold text-fg">
                  {item.title}
                </h5>
                <p className="font-mono text-[11px] text-accent mt-1">
                  {item.artifact}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Pillar Detail Panel */}
      <div className="border border-line-strong bg-bg/70 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-accent">
            {active.title} — Applied Protocol
          </span>
          <span className="font-mono text-[11px] text-fg-muted">
            {active.artifact}
          </span>
        </div>
        <p className="font-sans text-sm text-fg-soft leading-relaxed">
          {active.summary}
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          {active.methods.map((method) => (
            <span
              key={method}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-fg bg-surface border border-line px-2.5 py-1"
            >
              <CheckCircle2 className="w-3 h-3 text-accent" />
              {method}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
