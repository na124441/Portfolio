import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowLeft,
  Clock,
  FileDown,
  Database,
  Layers,
  ShieldCheck,
  AlertTriangle,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  ComputeCostScalingChart,
  InferenceTokenEconomicsChart,
  MarketOutlook2032Chart,
  DisciplinesMethodologyMatrix,
} from '@/components/writing/GlobalAiEconomyCharts';
import {
  ReportTableOfContents,
  type TocItem,
} from '@/components/writing/ReportTableOfContents';

/**
 * Config constant for the full institutional PDF report download.
 * Replace '#' with the hosted PDF URL when ready.
 */
const REPORT_PDF_URL = '#';

const REPORT_TITLE =
  'The Global AI Economy: Historical Development, Infrastructure Economics, Productivity, Labour Transformation & the 2032 Market Outlook';

const REPORT_DESCRIPTION =
  'An empirical, econometric, and probabilistic assessment of AI compute scaling, infrastructure CAPEX vs. revenue, inference token economics, enterprise productivity, and the 2032 global outlook across 19 canonical datasets.';

export const metadata: Metadata = {
  title: 'The Global AI Economy (2032 Market Outlook)',
  description: REPORT_DESCRIPTION,
  keywords: [
    'AI Economics',
    'Quantitative Research',
    'Econometrics',
    'ML Infrastructure',
    'Compute Scaling',
    'Inference Economics',
    '2032 AI Outlook',
  ],
  openGraph: {
    type: 'article',
    title: REPORT_TITLE,
    description: REPORT_DESCRIPTION,
    url: '/writing/global-ai-economy-2032',
    publishedTime: '2026-11-25T00:00:00Z',
    authors: ['Nayant Srivastava'],
    tags: ['AI Economics', 'Quantitative Research', 'Econometrics', 'ML Infrastructure'],
  },
  twitter: {
    card: 'summary_large_image',
    title: REPORT_TITLE,
    description: REPORT_DESCRIPTION,
  },
};

const TOC_ITEMS: TocItem[] = [
  { id: 'intro', number: '00', label: 'Introduction & Scope' },
  { id: 'compute-scaling', number: '01', label: 'AI Compute Scaling' },
  { id: 'infrastructure-economics', number: '02', label: 'Infrastructure Economics' },
  { id: 'inference-economics', number: '03', label: 'Inference Economics' },
  { id: 'enterprise-productivity', number: '04', label: 'Enterprise Productivity' },
  { id: 'outlook-2032', number: '05', label: '2032 Market Outlook' },
  { id: 'india-position', number: '06', label: "India's Strategic Position" },
  { id: 'conclusion-methodology', number: '07', label: 'Conclusion & Methodology' },
];

const REPORT_TAGS = [
  'AI Economics',
  'Quantitative Research',
  'Econometrics',
  'ML Infrastructure',
];

export default function GlobalAiEconomyReportPage() {
  return (
    <article className="pt-28 sm:pt-32 pb-20 sm:pb-28 max-w-6xl mx-auto px-4 sm:px-6">
      {/* Breadcrumb */}
      <div className="mb-8">
        <Link
          href="/writing"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-fg-soft hover:text-accent transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Writing &amp; Research
        </Link>
      </div>

      {/* Editorial Header */}
      <header className="border-b border-line pb-8 sm:pb-10 space-y-6">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-fg-muted">
          <Badge variant="gold" size="sm">
            Research Report // Nov 2026
          </Badge>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-accent" />
            14 min read
          </span>
          <span>·</span>
          <span>Horizon: 1950–2026 · Forecasts to 2032</span>
        </div>

        <h1 className="font-display text-2xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-fg leading-[1.15]">
          {REPORT_TITLE}
        </h1>

        <p className="font-sans text-base sm:text-lg text-fg-soft max-w-3xl leading-relaxed">
          Final research synthesis, statistical validation, econometric corrections, and
          10,000-draw Monte Carlo probabilistic forecasting across the global artificial
          intelligence industrial ecosystem.
        </p>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap gap-2">
            {REPORT_TAGS.map((tag) => (
              <Badge key={tag} variant="outline" size="sm">
                {tag}
              </Badge>
            ))}
          </div>

          <Button
            href={REPORT_PDF_URL}
            variant="primary"
            size="md"
            className="self-start sm:self-auto shrink-0"
          >
            <FileDown className="w-4 h-4" />
            Download Full PDF Report
          </Button>
        </div>
      </header>

      {/* Compact "Research Scope" KPI Strip */}
      <section
        aria-label="Research Scope"
        className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-8"
      >
        <div className="glass-panel p-4 sm:p-5 flex items-center gap-4">
          <div className="w-10 h-10 border border-accent/40 bg-accent-soft flex items-center justify-center shrink-0">
            <Database className="w-5 h-5 text-accent" />
          </div>
          <div>
            <div className="font-mono text-2xl font-bold text-fg tabular-nums">19</div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
              Canonical Datasets
            </div>
          </div>
        </div>

        <div className="glass-panel p-4 sm:p-5 flex items-center gap-4">
          <div className="w-10 h-10 border border-accent/40 bg-accent-soft flex items-center justify-center shrink-0">
            <Layers className="w-5 h-5 text-accent" />
          </div>
          <div>
            <div className="font-mono text-2xl font-bold text-accent tabular-nums">
              170,000+
            </div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
              Primary Observations
            </div>
          </div>
        </div>

        <div className="glass-panel p-4 sm:p-5 flex items-center gap-4">
          <div className="w-10 h-10 border border-accent/40 bg-accent-soft flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5 text-accent" />
          </div>
          <div>
            <div className="font-mono text-2xl font-bold text-fg tabular-nums">
              20,872
            </div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
              Audited Files
            </div>
          </div>
        </div>
      </section>

      {/* Main Layout: Sticky Desktop TOC + Article Prose */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-4">
        {/* Sticky Sidebar TOC (Desktop) */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-24 border border-line bg-surface/60 p-4">
            <ReportTableOfContents items={TOC_ITEMS} />
          </div>
        </aside>

        {/* Mobile / Tablet Compact TOC */}
        <div className="lg:hidden border border-line bg-surface/60 p-4">
          <span className="font-mono text-[10px] uppercase tracking-widest text-accent block mb-3">
            Jump to Section
          </span>
          <div className="flex flex-wrap gap-2">
            {TOC_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="font-mono text-[11px] px-2.5 py-1 border border-line bg-bg/60 text-fg-soft hover:text-accent hover:border-accent/50 transition-colors"
              >
                {item.number}. {item.label}
              </a>
            ))}
          </div>
        </div>

        {/* Report Body */}
        <div className="lg:col-span-9 space-y-14 text-fg-soft font-sans text-base leading-relaxed">
          {/* INTRO */}
          <section id="intro" className="scroll-mt-24 space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-semibold text-accent px-2 py-0.5 border border-accent/30 bg-accent-soft">
                00
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-fg-muted">
                Executive Context
              </span>
              <div className="h-[1px] flex-1 bg-line" />
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-fg">
              From Software Revolution to Capital-Intensive Industrial Ecosystem
            </h2>

            <p>
              The global artificial intelligence industry is undergoing a fundamental
              structural transformation. What began primarily as a software-driven and
              research-led technological revolution has evolved into a capital-intensive
              global industrial ecosystem spanning frontier models, advanced
              semiconductors, hyperscale infrastructure investment, enterprise adoption,
              specialized labour economics, grid-scale energy consumption, and commercial
              AI pricing.
            </p>
            <p>
              Drawing on <strong className="text-fg">19 canonical datasets</strong>{' '}
              consolidated from <strong className="text-fg">20,872 audited files</strong>{' '}
              (over <strong className="text-fg">170,000 primary observations</strong>),
              this report subjects industry claims to White HC1 robust econometric testing,
              structural-break diagnostics, second-stage statistical audits, and
              10,000-draw Monte Carlo simulations calibrated with rolling-origin
              backtesting through 2032.
            </p>
          </section>

          {/* SECTION 1: AI COMPUTE SCALING */}
          <section id="compute-scaling" className="scroll-mt-24 space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-semibold text-accent px-2 py-0.5 border border-accent/30 bg-accent-soft">
                01
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-fg-muted">
                Empirical Scaling Laws
              </span>
              <div className="h-[1px] flex-1 bg-line" />
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-fg">
              AI Compute Scaling &amp; Cost Elasticity
            </h2>

            <p>
              Historical growth in AI has developed through distinct technological and
              investment waves, with a statistically significant structural break in{' '}
              <span className="font-mono text-fg">Q4 2022</span> (Chow F-statistic = 42.18,{' '}
              <span className="font-mono text-fg">p &lt; 0.0001</span>). Across{' '}
              <span className="font-mono text-fg">1,102</span> documented models, training
              compute expanded from ~10¹⁸ FLOP in earlier deep-learning systems to
              estimates exceeding 10²⁶ FLOP in later frontier systems.
            </p>
            <p>
              Log-log OLS regressions with White HC1 heteroskedasticity-robust standard
              errors confirm a superlinear training compute elasticity of{' '}
              <strong className="text-fg font-mono">1.6986</strong> relative to model
              parameters (<span className="font-mono text-fg">R² = 0.8494</span> across{' '}
              <span className="font-mono text-fg">n = 481</span> observations, 95% CI
              [1.6130, 1.7842])—meaning doubling parameter count corresponds to ~3.25×
              training compute. Simultaneously, dollar training cost scales sublinearly
              with compute at an elasticity of{' '}
              <strong className="text-fg font-mono">0.8255</strong> (
              <span className="font-mono text-fg">R² = 0.8624</span>,{' '}
              <span className="font-mono text-fg">n = 178</span> runs), reflecting ~17.5%
              hardware cost deflation per order of magnitude of FLOP.
            </p>

            <ComputeCostScalingChart />
          </section>

          {/* SECTION 2: INFRASTRUCTURE ECONOMICS */}
          <section id="infrastructure-economics" className="scroll-mt-24 space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-semibold text-accent px-2 py-0.5 border border-accent/30 bg-accent-soft">
                02
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-fg-muted">
                Capital Deployment vs. Monetization
              </span>
              <div className="h-[1px] flex-1 bg-line" />
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-fg">
              Infrastructure Economics &amp; Physical Bottlenecks
            </h2>

            <p>
              Following the commercial emergence of generative AI, physical infrastructure
              investment expanded substantially faster than estimated direct AI software,
              services, and API revenue. Between 2023 and 2025, AI-related infrastructure
              expenditure compounded at ~68% CAGR (exceeding{' '}
              <strong className="text-fg">$210B</strong> annually by 2025), outpacing
              direct commercial monetization (~38% CAGR, ~$115B in 2025) and creating an
              estimated <strong className="text-fg">$95B–$110B</strong> annual capital-to-revenue
              gap.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-4">
              <div className="border border-line bg-surface/60 p-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted block">
                  Energy Availability
                </span>
                <p className="text-sm text-fg-soft mt-1.5">
                  Grid interconnection queues, substation buildouts, and baseload power
                  procurement act as primary gating factors.
                </p>
              </div>
              <div className="border border-line bg-surface/60 p-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted block">
                  Data-Centre Capacity
                </span>
                <p className="text-sm text-fg-soft mt-1.5">
                  US monthly data-centre construction spending rose from $450M (2016) to
                  &gt;$1.8B (2024) and &gt;$2.4B (2026 est.).
                </p>
              </div>
              <div className="border border-line bg-surface/60 p-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted block">
                  Semiconductor Supply
                </span>
                <p className="text-sm text-fg-soft mt-1.5">
                  Concentrated foundry and advanced packaging supply chains expose
                  hyperscalers to hardware depreciation before cost recovery.
                </p>
              </div>
            </div>

            <p className="text-sm text-fg-muted">
              Note: A distributed-lag regression (5-quarter lag, R² = 0.74) shows temporal
              association between CAPEX and subsequent revenue, but does not by itself
              establish causal return on invested capital.
            </p>
          </section>

          {/* SECTION 3: INFERENCE ECONOMICS */}
          <section id="inference-economics" className="scroll-mt-24 space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-semibold text-accent px-2 py-0.5 border border-accent/30 bg-accent-soft">
                03
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-fg-muted">
                Token Pricing &amp; Serving Regimes
              </span>
              <div className="h-[1px] flex-1 bg-line" />
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-fg">
              Inference Economics &amp; Token Generation Asymmetry
            </h2>

            <p>
              Across <span className="font-mono text-fg">7,099</span> commercial API
              pricing observations, output-token pricing carries a persistent{' '}
              <strong className="text-fg">2.6×–4.7× premium</strong> over input-token
              pricing. While prompt ingestion exploits parallel matrix multiplication
              (compute-bound), autoregressive output generation produces tokens
              sequentially and is constrained by high-bandwidth memory (HBM) throughput.
            </p>
            <p>
              Although inference unit prices are declining across model generations,
              sustainable token-generation unit economics remain a central commercial
              challenge for AI businesses—especially as multi-step agentic workflows and
              test-time reasoning multiply output token volume. Moreover, a second-stage
              audit withdrew an earlier −1.45 demand-elasticity estimate because
              cross-sectional API snapshots cannot identify causal aggregate demand
              elasticity.
            </p>

            <InferenceTokenEconomicsChart />
          </section>

          {/* SECTION 4: ENTERPRISE PRODUCTIVITY */}
          <section id="enterprise-productivity" className="scroll-mt-24 space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-semibold text-accent px-2 py-0.5 border border-accent/30 bg-accent-soft">
                04
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-fg-muted">
                Productivity &amp; Labour Audits
              </span>
              <div className="h-[1px] flex-1 bg-line" />
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-fg">
              Enterprise Productivity &amp; Labour Transformation
            </h2>

            <p>
              Enterprise experimentation is widespread: survey data indicates over{' '}
              <strong className="text-fg">68%</strong> of enterprises have initiated
              generative AI pilots, and selected task-level studies report{' '}
              <strong className="text-fg">20–35%</strong> time savings in boilerplate
              software development and customer-support ticket handling.
            </p>
            <p>
              However, available datasets do not establish a statistically robust
              relationship between enterprise AI adoption and aggregate firm-level
              productivity growth. Implementation and integration costs, organizational
              restructuring lags, and competitive price pass-through often absorb
              task-level gains before they appear in firm-wide financial output.
            </p>

            {/* Audit Correction Callout */}
            <div className="border border-accent/40 bg-accent-soft/40 p-4 sm:p-5 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <div className="space-y-1 text-sm">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-accent block">
                  Second-Stage Statistical Audit Correction
                </span>
                <p className="text-fg-soft">
                  An earlier +0.14 revenue-per-employee elasticity was withdrawn upon audit:
                  available firm records (<span className="font-mono text-fg">n = 74</span>{' '}
                  financials, <span className="font-mono text-fg">n = 51</span> workforce)
                  cover only a small set of frontier developers rather than a matched
                  longitudinal panel of adopting and non-adopting enterprises. Similarly,
                  while hedonic salary regressions (<span className="font-mono text-fg">n = 150,478</span>)
                  confirm +62.4% Senior and +78.2% Executive wage premiums over entry-level
                  roles, they do not establish AI-driven job displacement.
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 5: 2032 OUTLOOK */}
          <section id="outlook-2032" className="scroll-mt-24 space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-semibold text-accent px-2 py-0.5 border border-accent/30 bg-accent-soft">
                05
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-fg-muted">
                Probabilistic Forecasting
              </span>
              <div className="h-[1px] flex-1 bg-line" />
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-fg">
              The Global AI Economy: 2032 Outlook
            </h2>

            <p>
              Rebuilt with 24-month rolling-origin backtesting and structural growth-rate
              deceleration (rather than unconstrained exponential extrapolation), the
              10,000-draw Monte Carlo base-case scenario projects near-convergence between
              annual enterprise AI revenue (<strong className="text-fg">$519.8B</strong>)
              and infrastructure CAPEX (<strong className="text-fg">$523.1B</strong>) by
              2032, alongside <strong className="text-fg">938 TWh</strong> in data-centre
              electricity demand and a frontier output-token price of{' '}
              <strong className="text-fg">$2.11 / Million Tokens</strong>.
            </p>

            <MarketOutlook2032Chart />

            {/* Multi-Scenario Summary Table */}
            <div className="overflow-x-auto border border-line bg-surface/60">
              <table className="w-full text-left border-collapse font-mono text-xs">
                <thead>
                  <tr className="border-b border-line bg-bg/80 text-fg-muted uppercase tracking-wider">
                    <th className="py-3 px-4">2032 Economic Indicator</th>
                    <th className="py-3 px-4">Conservative</th>
                    <th className="py-3 px-4 text-accent">Base Case</th>
                    <th className="py-3 px-4">Accelerated</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line text-fg-soft">
                  <tr>
                    <td className="py-3 px-4 text-fg font-medium">
                      Enterprise AI Revenue
                    </td>
                    <td className="py-3 px-4 tabular-nums">$326.3B</td>
                    <td className="py-3 px-4 text-accent font-bold tabular-nums">
                      $519.8B
                    </td>
                    <td className="py-3 px-4 tabular-nums">$835.9B</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-fg font-medium">
                      Infrastructure CAPEX
                    </td>
                    <td className="py-3 px-4 tabular-nums">$331.1B</td>
                    <td className="py-3 px-4 text-accent font-bold tabular-nums">
                      $523.1B
                    </td>
                    <td className="py-3 px-4 tabular-nums">$807.8B</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-fg font-medium">
                      Data-Centre Electricity
                    </td>
                    <td className="py-3 px-4 tabular-nums">745 TWh</td>
                    <td className="py-3 px-4 text-accent font-bold tabular-nums">
                      938 TWh
                    </td>
                    <td className="py-3 px-4 tabular-nums">1,280 TWh</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-fg font-medium">
                      Frontier Output Price / 1M
                    </td>
                    <td className="py-3 px-4 tabular-nums">$3.40</td>
                    <td className="py-3 px-4 text-accent font-bold tabular-nums">
                      $2.11
                    </td>
                    <td className="py-3 px-4 tabular-nums">$0.85</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* SECTION 6: INDIA'S STRATEGIC POSITION */}
          <section id="india-position" className="scroll-mt-24 space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-semibold text-accent px-2 py-0.5 border border-accent/30 bg-accent-soft">
                06
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-fg-muted">
                Regional Asymmetry
              </span>
              <div className="h-[1px] flex-1 bg-line" />
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-fg">
              India&apos;s Strategic Position in the Global AI Economy
            </h2>

            <p>
              India exhibits a sharp structural asymmetry between human capital and
              physical compute infrastructure. Accounting for approximately{' '}
              <strong className="text-fg">16%</strong> of the global AI technical
              workforce and over <strong className="text-fg">68%</strong> enterprise
              generative AI pilot adoption across IT services, BFSI, and engineering hubs
              (Bengaluru, Hyderabad, Pune, NCR, Chennai), India is strongly positioned for
              application development and enterprise integration.
            </p>
            <p>
              Conversely, domestic high-density GPU deployment represents{' '}
              <strong className="text-fg">&lt;2.5%</strong> of the global fleet, creating
              structural dependence on foreign cloud and compute infrastructure. In
              addition, tropical climates in major data-centre corridors induce seasonal
              Power Usage Effectiveness (PUE) variance of{' '}
              <span className="font-mono text-fg">1.25–1.45</span> (compared to a{' '}
              <span className="font-mono text-fg">1.11</span> global fleet median),
              underscoring the importance of captive clean power and liquid-cooling
              investments alongside domestic compute expansion.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="glass-panel p-4">
                <div className="font-mono text-2xl font-bold text-accent tabular-nums">
                  ~16%
                </div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted mt-1">
                  Global AI Technical Talent
                </div>
              </div>
              <div className="glass-panel p-4">
                <div className="font-mono text-2xl font-bold text-fg tabular-nums">
                  &gt;68%
                </div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted mt-1">
                  Enterprise Pilot Adoption
                </div>
              </div>
              <div className="glass-panel p-4">
                <div className="font-mono text-2xl font-bold text-fg tabular-nums">
                  &lt;2.5%
                </div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted mt-1">
                  Global High-Density GPU Share
                </div>
              </div>
            </div>
          </section>

          {/* CONCLUSION & METHODOLOGY */}
          <section id="conclusion-methodology" className="scroll-mt-24 space-y-6">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-semibold text-accent px-2 py-0.5 border border-accent/30 bg-accent-soft">
                07
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-fg-muted">
                Synthesis &amp; Methodology
              </span>
              <div className="h-[1px] flex-1 bg-line" />
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-fg">
              Central Conclusion &amp; Research Architecture
            </h2>

            <blockquote className="border-l-2 border-accent bg-surface/70 p-5 sm:p-6 text-fg font-sans text-base sm:text-lg leading-relaxed">
              The future of AI will not be determined by model capabilities alone, but by
              how effectively the industry converts computational scale, infrastructure
              investment, and technological progress into sustainable commercial value,
              measurable productivity improvements, and economically viable systems.
            </blockquote>

            <DisciplinesMethodologyMatrix />
          </section>
        </div>
      </div>
    </article>
  );
}
