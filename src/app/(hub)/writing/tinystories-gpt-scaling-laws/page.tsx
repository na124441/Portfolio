import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowLeft,
  Clock,
  FileDown,
  Activity,
  Cpu,
  Gauge,
  Layers,
  Zap,
  AlertTriangle,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import {
  ReportTableOfContents,
  type TocItem,
} from '@/components/writing/ReportTableOfContents';
import { FigurePlate } from '@/components/writing/tinystories/FigurePlate';
import { PaperMath } from '@/components/writing/tinystories/PaperMath';
import { ScalingInteractiveCharts } from '@/components/writing/tinystories/ScalingInteractiveCharts';
import {
  CollapsibleAppendix,
  CodeModulesExplorer,
} from '@/components/writing/tinystories/CollapsibleAppendix';
import { CopyCommandButton } from '@/components/writing/tinystories/CopyCommandButton';
import {
  SCALING_ASSETS,
  SCALING_RUNS,
  CORPUS_STATS_TABLE,
  ARCHITECTURE_TABLE,
  ANOVA_TABLE,
  POWER_LAW_FITS_TABLE,
  STEP_INTERVAL_TABLE,
  COMPUTE_EFFICIENCY_TABLE,
  PARETO_FRONTIER_2M,
  BASELINES_TABLE,
  HARDWARE_TABLE,
  HYPOTHESES_TABLE,
  ANOMALY_FORENSICS_TABLE,
  ROADMAP_TABLE,
  REFERENCES,
  REPRO_COMMAND,
} from '@/data/writing/tinystories-scaling-laws';
import { cn } from '@/lib/utils';

const PAPER_TITLE =
  'Empirical Scaling Behavior of Byte-Level Pre-LayerNorm GPT Models on TinyStories Under Fixed Compute Budgets';

const PAPER_DESCRIPTION =
  'A controlled 3×3 scaling study of byte-level Pre-LN GPT decoders (462.7K–10.85M params × 100K–2M tokens) on TinyStories. Model capacity explains 99.40% of validation loss variance; reproducible 500K prefix shift traced to byte TV divergence.';

export const metadata: Metadata = {
  title: 'TinyStories Byte-Level GPT Scaling Laws',
  description: PAPER_DESCRIPTION,
  keywords: [
    'Scaling Laws',
    'PyTorch',
    'Transformers',
    'CUDA',
    'TinyStories',
    'Byte-Level GPT',
    'ANOVA',
    'Quadro M2000M',
  ],
  openGraph: {
    type: 'article',
    title: PAPER_TITLE,
    description: PAPER_DESCRIPTION,
    url: '/writing/tinystories-gpt-scaling-laws',
    publishedTime: '2026-12-19T00:00:00Z',
    authors: ['Nayant Srivastava', 'ScalingExperiments Lab'],
    tags: ['Scaling Laws', 'PyTorch', 'Transformers', 'CUDA'],
    images: [
      {
        url: SCALING_ASSETS.fig1Dashboard,
        width: 1600,
        height: 1200,
        alt: 'TinyStories GPT Scaling Laws — 4-Panel Executive Dashboard',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAPER_TITLE,
    description: PAPER_DESCRIPTION,
    images: [SCALING_ASSETS.fig1Dashboard],
  },
};

const TOC_ITEMS: TocItem[] = [
  { id: 'abstract', number: '00', label: 'Abstract' },
  { id: 'hypotheses', number: '01', label: 'Hypotheses & Related Work' },
  { id: 'methodology', number: '02', label: 'Methodology' },
  { id: 'results', number: '03', label: 'Empirical Results' },
  { id: 'anova-power-laws', number: '04', label: 'ANOVA & Power-Law Fits' },
  { id: 'baselines-hardware', number: '05', label: 'Baselines & Hardware' },
  { id: 'hypothesis-eval', number: '06', label: 'Hypothesis Evaluation' },
  { id: 'anomaly-analysis', number: '07', label: '500K Anomaly Forensics' },
  { id: 'limitations', number: '08', label: 'Limitations' },
  { id: 'roadmap', number: '09', label: 'Roadmap & Reproducibility' },
  { id: 'references', number: '10', label: 'Conclusion & References' },
  { id: 'appendix-a', number: 'A', label: 'Checkpoint Archive' },
];

const ARTICLE_TAGS = [
  'Scaling Laws',
  'PyTorch',
  'Transformers',
  'CUDA',
  'TinyStories',
  'ANOVA',
];

function SectionHeading({
  number,
  eyebrow,
  title,
  italic,
}: {
  number: string;
  eyebrow: string;
  title: string;
  italic?: string;
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <span className="font-serif italic text-base sm:text-lg leading-none text-accent tabular-nums">
          {number}
        </span>
        <span className="h-3 w-px bg-line-strong" aria-hidden="true" />
        <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-fg-muted">
          {eyebrow}
        </span>
        <div className="h-px flex-1 bg-line" />
      </div>
      <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-fg leading-tight">
        {title}
        {italic && (
          <>
            {' '}
            <span className="font-serif italic font-normal text-gilded tracking-[-0.01em]">
              {italic}
            </span>
          </>
        )}
      </h2>
    </div>
  );
}

export default function TinyStoriesScalingLawsPage() {
  return (
    <article className="pt-28 sm:pt-32 pb-24 sm:pb-32 max-w-[1280px] mx-auto px-5 sm:px-8">
      {/* Breadcrumb */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/writing"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-fg-soft hover:text-accent transition-colors editorial-link"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Writing &amp; Research
        </Link>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-muted">
          Empirical Research Monograph // No. 02
        </span>
      </div>

      {/* Editorial Hero Header */}
      <header className="border-b border-line pb-9 sm:pb-12 space-y-6">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-fg-muted">
          <Badge variant="gold" size="sm">
            Research Paper — Dec 2026
          </Badge>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-accent" />
            16 min read
          </span>
          <span aria-hidden="true">·</span>
          <span>December 19, 2026</span>
          <span aria-hidden="true">·</span>
          <span className="text-fg-soft">ScalingExperiments Lab</span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-[-0.035em] leading-[1.06] text-fg max-w-5xl">
          Empirical Scaling Behavior of Byte-Level Pre-LayerNorm GPT Models on TinyStories{' '}
          <span className="font-serif italic font-normal text-gilded tracking-[-0.01em]">
            Under Fixed Compute Budgets
          </span>
        </h1>

        <p className="font-sans text-base sm:text-lg text-fg-soft max-w-3xl leading-relaxed">
          Controlled 3 × 3 empirical scaling study across 23.4× in trainable parameters and
          20× in corpus volume on an NVIDIA Quadro M2000M, pairing two-way ANOVA, log-linear
          power-law regressions, Markov entropy calibration, and forensic distribution-shift
          diagnosis.
        </p>

        {/* Artifact metadata strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1 font-mono text-[11px]">
          <div className="border border-line bg-bg-2/60 px-3.5 py-2.5">
            <span className="text-[10px] uppercase tracking-[0.16em] text-fg-muted block">
              Dataset
            </span>
            <span className="text-fg">roneneldan/TinyStories</span>
          </div>
          <div className="border border-line bg-bg-2/60 px-3.5 py-2.5">
            <span className="text-[10px] uppercase tracking-[0.16em] text-fg-muted block">
              Tokenization
            </span>
            <span className="text-fg">UTF-8 Bytes + EOS (vocab=259)</span>
          </div>
          <div className="border border-line bg-bg-2/60 px-3.5 py-2.5">
            <span className="text-[10px] uppercase tracking-[0.16em] text-fg-muted block">
              Primary Hardware
            </span>
            <span className="text-fg">Quadro M2000M (sm_50, 4 GB)</span>
          </div>
          <div className="border border-line bg-bg-2/60 px-3.5 py-2.5">
            <span className="text-[10px] uppercase tracking-[0.16em] text-fg-muted block">
              Replication Stack
            </span>
            <span className="text-fg">x86-64 CPU · PyTorch 2.15.0</span>
          </div>
        </div>

        {/* Tags & Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap gap-2">
            {ARTICLE_TAGS.map((tag) => (
              <Badge key={tag} variant="outline" size="sm">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="#interactive-telemetry"
              className="inline-flex items-center justify-center font-mono text-xs uppercase tracking-[0.14em] px-4 py-2.5 min-h-[42px] border border-line-strong bg-transparent text-fg hover:border-accent hover:text-accent rounded-[2px] transition-colors gap-2"
            >
              <Activity className="w-3.5 h-3.5" />
              Interactive Data
            </a>
            <a
              href={SCALING_ASSETS.pdf}
              download="TinyStories-GPT-Scaling-Laws-PAPER.pdf"
              className="inline-flex items-center justify-center font-mono text-xs uppercase tracking-[0.14em] px-5 py-2.5 min-h-[42px] bg-accent font-semibold text-accent-ink hover:bg-accent-hi border border-accent rounded-[2px] transition-colors gap-2"
            >
              <FileDown className="w-4 h-4" />
              Download PDF
            </a>
          </div>
        </div>
      </header>

      {/* KPI Highlight Strip */}
      <section
        aria-label="Key Experimental Metrics"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-9"
      >
        <div className="bg-bg-2/85 border border-accent-line p-5 corner-brackets flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted">
            <span>Best Val Loss</span>
            <Gauge className="w-4 h-4 text-accent" />
          </div>
          <div className="font-mono text-3xl font-bold text-accent tabular-nums">
            2.3097
          </div>
          <p className="font-mono text-[11px] text-fg-soft">
            Large @ 100K · 3.3321 bpb · PPL 10.07
          </p>
        </div>

        <div className="bg-bg-2/85 border border-line p-5 corner-brackets flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted">
            <span>Model Variance Share</span>
            <Layers className="w-4 h-4 text-accent" />
          </div>
          <div className="font-mono text-3xl font-bold text-fg tabular-nums">
            99.40%
          </div>
          <p className="font-mono text-[11px] text-fg-soft">
            F(2,4) = 1,428.66 · p = 1.95×10⁻⁶
          </p>
        </div>

        <div className="bg-bg-2/85 border border-line p-5 corner-brackets flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted">
            <span>Total Compute</span>
            <Cpu className="w-4 h-4 text-accent" />
          </div>
          <div className="font-mono text-3xl font-bold text-fg tabular-nums">
            161.46T
          </div>
          <p className="font-mono text-[11px] text-fg-soft">
            FLOPs (6ND) · 9 runs · 17.99 min GPU
          </p>
        </div>

        <div className="bg-bg-2/85 border border-line p-5 corner-brackets flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted">
            <span>GPU Speedup</span>
            <Zap className="w-4 h-4 text-accent" />
          </div>
          <div className="font-mono text-3xl font-bold text-signal-ok tabular-nums">
            5.28×
          </div>
          <p className="font-mono text-[11px] text-fg-soft">
            vs. CPU on Quadro M2000M (21.20× Small)
          </p>
        </div>
      </section>

      {/* Main Content Layout: Sticky Desktop TOC + Article Column */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-4">
        {/* Sticky Desktop TOC */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-24 space-y-5">
            <div className="border border-line bg-bg-2/70 p-4">
              <ReportTableOfContents items={TOC_ITEMS} />
            </div>
            <div className="border border-line bg-bg-2/50 p-4 space-y-2.5 font-mono text-[11px]">
              <span className="text-[10px] uppercase tracking-[0.18em] text-fg-muted block">
                Artifact Snapshot
              </span>
              <div className="flex justify-between text-fg-soft">
                <span>Grid</span>
                <span className="text-fg">3 × 3 (9 runs)</span>
              </div>
              <div className="flex justify-between text-fg-soft">
                <span>Horizon</span>
                <span className="text-fg">150 steps</span>
              </div>
              <div className="flex justify-between text-fg-soft">
                <span>Tokens / Run</span>
                <span className="text-fg">614,400</span>
              </div>
              <div className="flex justify-between text-fg-soft">
                <span>Seed</span>
                <span className="text-fg">42</span>
              </div>
              <a
                href={SCALING_ASSETS.pdf}
                download="TinyStories-GPT-Scaling-Laws-PAPER.pdf"
                className="mt-2 pt-2.5 border-t border-line flex items-center justify-between text-accent hover:text-accent-hi transition-colors"
              >
                <span>PAPER.pdf</span>
                <FileDown className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </aside>

        {/* Mobile TOC */}
        <div className="lg:hidden border border-line bg-bg-2/70 p-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent block mb-3">
            Jump to Section
          </span>
          <div className="flex flex-wrap gap-2">
            {TOC_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="font-mono text-[11px] px-2.5 py-1 border border-line bg-bg/70 text-fg-soft hover:text-accent hover:border-accent-line rounded-[2px] transition-colors"
              >
                {item.number}. {item.label}
              </a>
            ))}
          </div>
        </div>

        {/* Main Article Prose */}
        <div className="lg:col-span-9 min-w-0 space-y-16 text-fg-soft font-sans text-[15px] sm:text-base leading-[1.72]">
          {/* 00: ABSTRACT */}
          <section id="abstract" className="scroll-mt-24 space-y-5">
            <SectionHeading
              number="00"
              eyebrow="Abstract"
              title="Executive"
              italic="summary."
            />

            <div className="border-l-2 border-accent bg-bg-2/75 p-5 sm:p-6 space-y-4">
              <p>
                Neural language model scaling laws predict smooth power-law reductions in
                cross-entropy loss as model parameters (<PaperMath inline math="N" />),
                dataset size (<PaperMath inline math="D" />), and training compute (
                <PaperMath inline math="C" />) increase. In this paper, we conduct a
                controlled <PaperMath inline math="3 \times 3" /> empirical scaling study of
                byte-level Pre-LayerNorm GPT decoders spanning{' '}
                <strong className="text-fg">23.4×</strong> in trainable parameters (
                <code className="font-mono text-fg text-sm">Small</code>: 462,720;{' '}
                <code className="font-mono text-fg text-sm">Medium</code>: 3,291,392;{' '}
                <code className="font-mono text-fg text-sm">Large</code>: 10,845,312) and{' '}
                <strong className="text-fg">20×</strong> in unique training corpus volume
                (100K, 500K, and 2M byte tokens) drawn from{' '}
                <code className="font-mono text-fg text-sm">roneneldan/TinyStories</code>,
                under a fixed optimization horizon of 150 steps (614,400 processed tokens
                per run; 161.46T total approximate FLOPs). All nine experiments ran on an
                NVIDIA Quadro M2000M GPU in <strong className="text-fg">17.99 minutes</strong>{' '}
                (5.28× faster than a 94.98-minute CPU baseline that independently replicated
                all qualitative rankings).
              </p>
              <p>
                Across the grid,{' '}
                <strong className="text-fg">model capacity dominates validation loss</strong>,
                accounting for <strong className="text-accent">99.40% of total variance</strong>{' '}
                in a two-way ANOVA (<PaperMath inline math="F(2,4)=1{,}428.66,\; p=1.95\times 10^{-6}" />).
                Joint log-linear OLS yields{' '}
                <PaperMath inline math="\log L = 1.2447 - 0.02528\log N - 0.000032\log D" />{' '}
                (<PaperMath inline math="R^2=0.9547" />), with a highly significant capacity
                exponent (<PaperMath inline math="\alpha_N = 0.02528 \pm 0.00225,\; p=2.95\times 10^{-5}" />)
                and a statistically null data-volume exponent (
                <PaperMath inline math="\alpha_D = 0.000032 \pm 0.002388,\; p=0.990" />).
                Diminishing returns are sharp: scaling{' '}
                <code className="font-mono text-fg text-sm">Small → Medium</code> (7.11× FLOPs)
                cuts 2M loss by 0.1504 nats (0.0531 nats/doubling), vs. only 0.0379 nats
                (0.0220 nats/doubling) for{' '}
                <code className="font-mono text-fg text-sm">Medium → Large</code> (3.30× FLOPs)
                — a <strong className="text-fg">2.41× efficiency drop</strong>.
              </p>
              <p>
                Information-theoretic calibration explains the flat data axis: empirical
                unigram entropy on <code className="font-mono text-fg text-sm">val_100k</code>{' '}
                is 3.0535 nats (62 active bytes out of 259), while a Laplace-smoothed bigram
                model fit on <code className="font-mono text-fg text-sm">train_2M</code>{' '}
                achieves <strong className="text-fg">2.2998 nats</strong>—nearly matching our
                best neural model (<code className="font-mono text-fg text-sm">Large @ 100K</code>:{' '}
                2.3097 nats; <code className="font-mono text-fg text-sm">Large @ 2M</code>:{' '}
                2.3117 nats). Finally, forensic byte analysis explains a reproducible
                non-monotonic dip at 500K (+0.0055 to +0.0214 nats worse than 100K on both
                GPU and CPU): the unshuffled <code className="font-mono text-fg text-sm">100K–500K</code>{' '}
                prefix exhibits the highest unigram Total Variation divergence from validation
                (<PaperMath inline math="\text{TV}=0.03805" /> vs. 0.02918 for 100K and
                0.03229 for 2M).
              </p>
            </div>
          </section>

          {/* 01: HYPOTHESES & RELATED WORK */}
          <section id="hypotheses" className="scroll-mt-24 space-y-6">
            <SectionHeading
              number="01"
              eyebrow="Introduction & Hypotheses"
              title="Experimental framing &"
              italic="hypotheses H1–H4."
            />

            <p>
              While frontier studies map scaling frontiers across billions of parameters and
              trillions of subword tokens, reproducing and dissecting these phenomena in a
              compact, byte-level, single-GPU regime exposes the exact boundaries between{' '}
              <strong className="text-fg">under-trained</strong>,{' '}
              <strong className="text-fg">capacity-limited</strong>,{' '}
              <strong className="text-fg">data-limited</strong>, and{' '}
              <strong className="text-fg">distribution-shifted</strong> behavior.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  id: 'H1',
                  title: 'Capacity Scaling',
                  body: 'Larger models achieve strictly lower validation cross-entropy loss than smaller models across dataset volumes.',
                },
                {
                  id: 'H2',
                  title: 'Data Volume Scaling',
                  body: 'Increasing unique training corpus volume reduces validation loss under the experimental training budget.',
                },
                {
                  id: 'H3',
                  title: 'Data–Capacity Synergy',
                  body: 'Larger models derive disproportionate benefit from sufficient training data (and suffer greater generalization gaps when unique data is scarce).',
                },
                {
                  id: 'H4',
                  title: 'Diminishing Returns to Compute',
                  body: 'Marginal reductions in validation loss decrease as cumulative training compute increases, both across model scales and within optimization runs.',
                },
              ].map((h) => (
                <div
                  key={h.id}
                  className="border border-line bg-bg-2/70 p-4 sm:p-5 space-y-2"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-bold text-accent bg-accent-soft border border-accent-line px-2 py-0.5 rounded-[2px]">
                      {h.id}
                    </span>
                    <h3 className="font-display text-sm sm:text-base font-bold text-fg">
                      {h.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-fg-soft leading-relaxed">
                    {h.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-line pt-5 space-y-3">
              <h3 className="font-display text-lg font-bold text-fg">
                Key Contributions &amp; Literature Context
              </h3>
              <p className="text-sm text-fg-soft">
                Our experiment anchors directly on{' '}
                <strong className="text-fg">Kaplan et al. (2020)</strong> (
                <PaperMath inline math="C \approx 6ND" /> FLOP accounting and early-training
                sample efficiency),{' '}
                <strong className="text-fg">Hoffmann et al. (2022, Chinchilla)</strong> (
                <PaperMath inline math="D \approx 20N" /> compute-optimal scaling),{' '}
                <strong className="text-fg">Eldan &amp; Li (2023)</strong> (TinyStories),
                and the Pre-LayerNorm GPT-2 decoder stack (Radford et al., 2019; Xiong et
                al., 2020; Vaswani et al., 2017; Hendrycks &amp; Gimpel, 2016; Loshchilov
                &amp; Hutter, 2019).
              </p>
              <ul className="space-y-2 text-sm text-fg-soft">
                {[
                  'Controlled 3×3 byte-level scaling matrix executed end-to-end on a workstation Maxwell GPU (Quadro M2000M) with deterministic seeds and Typer + Rich CLI orchestration.',
                  'Formal statistical decomposition via two-way ANOVA, joint log-linear OLS, per-volume power-law fits, and iso-FLOP Pareto frontier analysis.',
                  'Information-theoretic baseline calibration against uniform, unigram, and Laplace-smoothed Markov bigram predictors on val_100k.',
                  'Root-cause diagnosis of a cross-hardware-replicated 500K volume anomaly traced to unshuffled prefix byte distribution shift.',
                  'Hardware benchmark quantifying a 5.28× aggregate speedup (21.20× on Small) via torch==2.5.1+cu118 (sm_50) and GPU-resident batch sampling.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="text-accent font-mono mt-0.5 shrink-0">▸</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 02: METHODOLOGY */}
          <section id="methodology" className="scroll-mt-24 space-y-6">
            <SectionHeading
              number="02"
              eyebrow="Experimental Methodology"
              title="Data, architecture &"
              italic="training protocol."
            />

            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold text-fg">
                2.1 Dataset Construction &amp; Byte-Level Corpus Statistics
              </h3>
              <p>
                Stories are streamed from{' '}
                <code className="font-mono text-fg text-sm">roneneldan/TinyStories</code> via{' '}
                <code className="font-mono text-fg text-sm">data.py</code> and encoded as
                UTF-8 byte integers in <PaperMath inline math="[0, 255]" /> followed by a
                dedicated <code className="font-mono text-fg text-sm">EOS = 256</code> token
                (<code className="font-mono text-fg text-sm">vocab_size = 259</code>; tokens
                257 and 258 reserved). Smaller training splits are exact{' '}
                <strong className="text-fg">nested prefixes</strong> of{' '}
                <code className="font-mono text-fg text-sm">train_2000000.pt</code>:
                <code className="font-mono text-fg text-sm">train_100000.pt ≡ [:100_000]</code>{' '}
                and{' '}
                <code className="font-mono text-fg text-sm">train_500000.pt ≡ [:500_000]</code>.
              </p>

              <PaperMath
                title="Uniform Random Baseline Entropy"
                label="EQ-01"
                math="L_{\text{unif}} = \ln(259) = 5.5568\text{ nats} \quad (8.0168\text{ bits/byte})"
                caption="Theoretical cross-entropy of a uniform predictor over vocab_size = 259, closely matching step-0 random initialization losses (5.5457–5.6334 nats)."
              />

              {/* Table 1 */}
              <div className="space-y-2">
                <div className="overflow-x-auto border border-line bg-bg-2/70">
                  <table className="w-full text-left border-collapse font-mono text-[11px] sm:text-xs min-w-[820px]">
                    <thead>
                      <tr className="border-b border-line bg-surface/60 text-fg-muted uppercase tracking-wider text-[10px]">
                        <th className="py-3 px-3">Split</th>
                        <th className="py-3 px-3 text-right">Tokens</th>
                        <th className="py-3 px-3 text-right">Active (/259)</th>
                        <th className="py-3 px-3 text-right">EOS</th>
                        <th className="py-3 px-3 text-right">Mean Story</th>
                        <th className="py-3 px-3 text-right">Non-ASCII</th>
                        <th className="py-3 px-3 text-right">Unigram H(X)</th>
                        <th className="py-3 px-3 text-right">Bigram H</th>
                        <th className="py-3 px-3 text-right">D_KL(val‖split)</th>
                        <th className="py-3 px-3 text-right">TV(val, split)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line/60 text-fg-soft tabular-nums">
                      {CORPUS_STATS_TABLE.map((row) => (
                        <tr
                          key={row.split}
                          className={cn(
                            'hover:bg-surface/40',
                            row.highlight === 'highTv' && 'bg-signal-warn/10'
                          )}
                        >
                          <td className="py-2.5 px-3 text-fg font-semibold">{row.split}</td>
                          <td className="py-2.5 px-3 text-right">{row.tokens}</td>
                          <td className="py-2.5 px-3 text-right">{row.uniqueBytes}</td>
                          <td className="py-2.5 px-3 text-right">{row.eosCount}</td>
                          <td className="py-2.5 px-3 text-right">{row.meanStoryLen} B</td>
                          <td
                            className={cn(
                              'py-2.5 px-3 text-right',
                              row.highlight === 'val' && 'text-fg font-semibold'
                            )}
                          >
                            {row.nonAscii}
                          </td>
                          <td className="py-2.5 px-3 text-right">{row.unigramEntropy}</td>
                          <td className="py-2.5 px-3 text-right">{row.bigramEntropy}</td>
                          <td
                            className={cn(
                              'py-2.5 px-3 text-right',
                              row.highlight === 'lowKl' && 'text-signal-ok font-semibold'
                            )}
                          >
                            {row.klDiv}
                          </td>
                          <td
                            className={cn(
                              'py-2.5 px-3 text-right font-semibold',
                              row.highlight === 'highTv'
                                ? 'text-signal-warn'
                                : row.highlight === 'lowTv'
                                ? 'text-accent'
                                : 'text-fg'
                            )}
                          >
                            {row.tvDist}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="font-sans text-xs text-fg-muted">
                  Table 1. Empirical byte-level corpus statistics (unigram entropy shown as
                  nats / bits-per-byte). Note <code className="font-mono">val_100k</code>{' '}
                  contains 0.000% non-ASCII bytes and shorter mean stories (704.2 B), while{' '}
                  <code className="font-mono">train_500k</code> has the highest TV distance
                  (0.03805).
                </p>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <h3 className="font-display text-lg font-bold text-fg">
                2.2 Model Architectures &amp; Exact Parameter Accounting
              </h3>
              <p>
                All three architectures instantiate the same{' '}
                <code className="font-mono text-fg text-sm">GPTModel</code> class (
                <code className="font-mono text-fg text-sm">model.py</code>): learned token
                and positional embeddings (<code className="font-mono text-fg text-sm">context_length = 256</code>),
                embedding dropout (0.1), <PaperMath inline math="L" /> Pre-LayerNorm
                Transformer blocks (fused <code className="font-mono text-fg text-sm">qkv</code>{' '}
                linear projection, causal SDPA, residual dropout, and 4× GELU FFN), a final
                LayerNorm, and a bias-free <code className="font-mono text-fg text-sm">lm_head</code>{' '}
                weight-tied to <code className="font-mono text-fg text-sm">token_embedding</code>.
                Weights initialize from <PaperMath inline math="\mathcal{N}(0, 0.02^2)" />.
              </p>

              {/* Table 2 */}
              <div className="space-y-2">
                <div className="overflow-x-auto border border-line bg-bg-2/70">
                  <table className="w-full text-left border-collapse font-mono text-[11px] sm:text-xs min-w-[880px]">
                    <thead>
                      <tr className="border-b border-line bg-surface/60 text-fg-muted uppercase tracking-wider text-[10px]">
                        <th className="py-3 px-3">Model</th>
                        <th className="py-3 px-3 text-right">d_model</th>
                        <th className="py-3 px-3 text-right">L</th>
                        <th className="py-3 px-3 text-right">H</th>
                        <th className="py-3 px-3 text-right">d_h</th>
                        <th className="py-3 px-3 text-right">FFN</th>
                        <th className="py-3 px-3 text-right">Total N</th>
                        <th className="py-3 px-3 text-right">Tok Emb</th>
                        <th className="py-3 px-3 text-right">Pos Emb</th>
                        <th className="py-3 px-3 text-right">Attn</th>
                        <th className="py-3 px-3 text-right">FFN Params</th>
                        <th className="py-3 px-3 text-right">LN</th>
                        <th className="py-3 px-3 text-right">Non-Emb N</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line/60 text-fg-soft tabular-nums">
                      {ARCHITECTURE_TABLE.map((r) => (
                        <tr key={r.model} className="hover:bg-surface/40">
                          <td className="py-2.5 px-3 font-bold text-fg">{r.model}</td>
                          <td className="py-2.5 px-3 text-right">{r.dModel}</td>
                          <td className="py-2.5 px-3 text-right">{r.layers}</td>
                          <td className="py-2.5 px-3 text-right">{r.heads}</td>
                          <td className="py-2.5 px-3 text-right">{r.headDim}</td>
                          <td className="py-2.5 px-3 text-right">{r.ffn}</td>
                          <td className="py-2.5 px-3 text-right font-bold text-accent">
                            {r.totalParams}
                          </td>
                          <td className="py-2.5 px-3 text-right">{r.tokenEmb}</td>
                          <td className="py-2.5 px-3 text-right">{r.posEmb}</td>
                          <td className="py-2.5 px-3 text-right">{r.attn}</td>
                          <td className="py-2.5 px-3 text-right">{r.ffnParams}</td>
                          <td className="py-2.5 px-3 text-right">{r.ln}</td>
                          <td className="py-2.5 px-3 text-right text-fg">{r.nonEmb}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="font-sans text-xs text-fg-muted">
                  Table 2. Exact trainable parameter decomposition (weight-tied{' '}
                  <code className="font-mono">lm_head</code> counted once). Scaling ratios:
                  Small→Medium <strong className="text-fg">7.11×</strong> (7.96× non-emb),
                  Medium→Large <strong className="text-fg">3.30×</strong> (3.37× non-emb),
                  Small→Large <strong className="text-fg">23.44×</strong> (26.83× non-emb).
                </p>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <h3 className="font-display text-lg font-bold text-fg">
                2.3 Training Protocol, Compute Accounting &amp; Coverage
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <li className="border border-line bg-bg-2/60 p-3.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-accent block mb-1">
                    Batching &amp; Horizon
                  </span>
                  Random contiguous windows (<PaperMath inline math="T=256,\; B=16" />, 4,096
                  tok/step) sampled with replacement. <PaperMath inline math="S=150" /> steps
                  yield <strong className="text-fg">614,400 processed tokens/run</strong>{' '}
                  (2,400 windows).
                </li>
                <li className="border border-line bg-bg-2/60 p-3.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-accent block mb-1">
                    Optimizer &amp; Schedule
                  </span>
                  AdamW (<PaperMath inline math="\beta_1=0.9,\; \beta_2=0.999" />, WD = 0.1),
                  15-step linear warmup to <PaperMath inline math="5\times 10^{-4}" />,
                  cosine decay to <PaperMath inline math="5\times 10^{-5}" />, grad clip 1.0,
                  seed 42.
                </li>
                <li className="border border-line bg-bg-2/60 p-3.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-accent block mb-1">
                    Coupon-Collector Coverage
                  </span>
                  <strong className="text-fg">100K:</strong> 6.14× epochs (99.79% unique) ·{' '}
                  <strong className="text-fg">500K:</strong> 1.23× (70.74%) ·{' '}
                  <strong className="text-fg">2M:</strong> 0.31× (26.45%).
                </li>
                <li className="border border-line bg-bg-2/60 p-3.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-accent block mb-1">
                    Distance to Chinchilla (D/N ≈ 20)
                  </span>
                  <strong className="text-fg">Small:</strong> 1.328 (15× under) ·{' '}
                  <strong className="text-fg">Medium:</strong> 0.187 (107× under) ·{' '}
                  <strong className="text-fg">Large:</strong> 0.057 (351× under).
                </li>
              </ul>

              <PaperMath
                title="Compute Accounting (Canonical vs. Attention-Adjusted)"
                label="EQ-02"
                math="C = 6 N D_{\text{proc}}, \qquad C_{\text{attn}} = \left(6 N_{\text{non-emb}} + 12 L d_{\text{model}} T\right) D_{\text{proc}}"
                caption="Logged compute per run: Small 1.706T (1.946T attn-adj, +14.1%), Medium 12.133T (13.580T, +11.9%), Large 39.980T (43.600T, +9.1%)."
              />
            </div>

            <div className="space-y-3 pt-1">
              <h3 className="font-display text-lg font-bold text-fg">
                2.4 Maxwell CUDA Stack &amp; Systems Optimizations
              </h3>
              <p className="text-sm sm:text-base">
                Because PyTorch <code className="font-mono text-fg text-sm">&gt;= 2.7</code>{' '}
                (CUDA 12.6+) dropped precompiled <code className="font-mono text-fg text-sm">sm_50</code>{' '}
                kernels, a dedicated Python 3.11.18 environment was provisioned with{' '}
                <code className="font-mono text-fg text-sm">torch==2.5.1+cu118</code> for the{' '}
                <strong className="text-fg">NVIDIA Quadro M2000M</strong> (4 GB GDDR5, driver
                582.16). Because <code className="font-mono text-fg text-sm">train_2000000.pt</code>{' '}
                is only 16 MB, both train and validation tensors are kept{' '}
                <strong className="text-fg">GPU-resident</strong> with vectorized index
                broadcasting, synchronized timers (<code className="font-mono text-fg text-sm">torch.cuda.synchronize()</code>),
                and explicit VRAM cleanup between runs.
              </p>
            </div>
          </section>

          {/* 03: EMPIRICAL RESULTS */}
          <section id="results" className="scroll-mt-24 space-y-6">
            <SectionHeading
              number="03"
              eyebrow="Empirical Results"
              title="Complete 3 × 3 matrix &"
              italic="training dynamics."
            />

            <p>
              Table 3 reports the authoritative GPU run metrics from{' '}
              <code className="font-mono text-fg text-sm">results/scaling_results.json</code>.
              Per-model summaries reveal extreme flatness along the data axis compared to
              the parameter axis:{' '}
              <strong className="text-fg">Small</strong> mean 2.5041 (SD 0.0045, range 0.0090),{' '}
              <strong className="text-fg">Medium</strong> mean 2.3526 (SD 0.0044, range 0.0080),{' '}
              <strong className="text-fg">Large</strong> mean 2.3175 (SD 0.0118, range 0.0213).
            </p>

            {/* Table 3 */}
            <div className="space-y-2">
              <div className="overflow-x-auto border border-line bg-bg-2/70">
                <table className="w-full text-left border-collapse font-mono text-[11px] sm:text-xs min-w-[940px]">
                  <thead>
                    <tr className="border-b border-line bg-surface/60 text-fg-muted uppercase tracking-wider text-[10px]">
                      <th className="py-3 px-3">Model</th>
                      <th className="py-3 px-3 text-right">Params (N)</th>
                      <th className="py-3 px-3 text-right">Vol (D)</th>
                      <th className="py-3 px-3 text-right">Train</th>
                      <th className="py-3 px-3 text-right">Val Loss</th>
                      <th className="py-3 px-3 text-right">Val−Train</th>
                      <th className="py-3 px-3 text-right">BPB</th>
                      <th className="py-3 px-3 text-right">PPL</th>
                      <th className="py-3 px-3 text-right">Epochs</th>
                      <th className="py-3 px-3 text-right">D_proc/N</th>
                      <th className="py-3 px-3 text-right">FLOPs</th>
                      <th className="py-3 px-3 text-right">Time</th>
                      <th className="py-3 px-3 text-right">Tok/s</th>
                      <th className="py-3 px-3 text-right">GFLOP/s</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line/60 text-fg-soft tabular-nums">
                    {SCALING_RUNS.map((r) => (
                      <tr
                        key={`${r.model}-${r.volumeLabel}`}
                        className={cn(
                          'hover:bg-surface/40',
                          r.isBest && 'bg-accent-soft/55 text-fg'
                        )}
                      >
                        <td className="py-2.5 px-3 font-bold text-fg">{r.model}</td>
                        <td className="py-2.5 px-3 text-right">
                          {r.params.toLocaleString('en-US')}
                        </td>
                        <td className="py-2.5 px-3 text-right">{r.volumeLabel}</td>
                        <td className="py-2.5 px-3 text-right">
                          {r.finalTrainLoss.toFixed(4)}
                        </td>
                        <td
                          className={cn(
                            'py-2.5 px-3 text-right font-bold',
                            r.isBest ? 'text-accent' : 'text-fg'
                          )}
                        >
                          {r.finalValLoss.toFixed(4)}
                          {r.isBest ? ' ★' : ''}
                        </td>
                        <td className="py-2.5 px-3 text-right">
                          {r.valMinusTrain >= 0 ? '+' : ''}
                          {r.valMinusTrain.toFixed(4)}
                        </td>
                        <td className="py-2.5 px-3 text-right">{r.bpb.toFixed(4)}</td>
                        <td className="py-2.5 px-3 text-right">{r.ppl.toFixed(2)}</td>
                        <td className="py-2.5 px-3 text-right">{r.effEpochs}</td>
                        <td className="py-2.5 px-3 text-right">{r.dProcOverN.toFixed(3)}</td>
                        <td className="py-2.5 px-3 text-right">{r.flopsLabel}</td>
                        <td className="py-2.5 px-3 text-right">{r.elapsedSec.toFixed(2)}s</td>
                        <td className="py-2.5 px-3 text-right">
                          {r.tokPerSec.toLocaleString('en-US')}
                        </td>
                        <td className="py-2.5 px-3 text-right">{r.gflopPerSec.toFixed(1)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="font-sans text-xs text-fg-muted">
                Table 3. Full 3×3 Quadro M2000M results at step 150. Best overall validation
                loss (★) is <strong className="text-accent">2.3097</strong> (Large @ 100K,
                3.3321 bpb, byte PPL 10.07). Total wall time: 1,079.56 s (17.99 min); total
                compute: 161.46T FLOPs.
              </p>
            </div>

            {/* Figure 1 */}
            <FigurePlate
              src={SCALING_ASSETS.fig1Dashboard}
              alt="Four-panel executive dashboard for TinyStories GPT scaling laws: heatmap, capacity scaling, compute FLOPs curve, and volume comparison bars."
              figureNumber="Figure 1"
              title="4-Panel Executive Scaling Dashboard"
              caption="(A) 3×3 validation loss heatmap highlighting horizontal capacity banding. (B) Log-scale parameter scaling across all three dataset volumes showing the steep Small→Medium drop and flatter Medium→Large slope. (C) Validation loss vs. cumulative FLOPs (2M runs). (D) Grouped bar comparison confirming near-invariance across volumes with a slight consistent bump at 500K."
            />

            {/* Interactive Recharts Explorer directly from scaling_results.json */}
            <ScalingInteractiveCharts />

            {/* Figure 2 */}
            <FigurePlate
              src={SCALING_ASSETS.fig2Dynamics}
              alt="1x3 panel chart showing training and validation loss trajectories for Small, Medium, and Large models from step 50 to step 150."
              figureNumber="Figure 2"
              title="Training & Validation Loss Trajectories (1×3)"
              caption="Faceted post-initialization (Step ≥ 50) training (dashed) and validation (solid) loss curves across all 9 experiments. Step-0 random initialization losses (5.55–5.63 nats) are annotated in the upper right of each panel to preserve contrast over the active convergence band (2.26–3.00 nats)."
            />

            <p>
              Optimization is heavily front-loaded:{' '}
              <strong className="text-fg">86.9%–95.9%</strong> of total loss reduction occurs
              within the first 50 steps, while the final 50 steps contribute only{' '}
              <strong className="text-fg">0.4%–1.5%</strong>. Notably,{' '}
              <code className="font-mono text-fg text-sm">Large</code> exhibits a{' '}
              <strong className="text-accent">2.5× steeper final tail</strong> (0.0360–0.0431
              nats from step 100→150) than{' '}
              <code className="font-mono text-fg text-sm">Medium</code> (0.0137–0.0174 nats),
              suggesting it is exiting the 1-step bigram plateau just as the 150-step cosine
              schedule expires.
            </p>

            {/* Table 6 */}
            <div className="space-y-2">
              <div className="overflow-x-auto border border-line bg-bg-2/70">
                <table className="w-full text-left border-collapse font-mono text-[11px] sm:text-xs min-w-[760px]">
                  <thead>
                    <tr className="border-b border-line bg-surface/60 text-fg-muted uppercase tracking-wider text-[10px]">
                      <th className="py-3 px-3">Model</th>
                      <th className="py-3 px-3">Volume</th>
                      <th className="py-3 px-3 text-right">Step 0</th>
                      <th className="py-3 px-3 text-right">Δ(0→50)</th>
                      <th className="py-3 px-3 text-right">Δ(50→100)</th>
                      <th className="py-3 px-3 text-right">Δ(100→150)</th>
                      <th className="py-3 px-3 text-right">Δ₀→₅₀ / Δ₁₀₀→₁₅₀</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line/60 text-fg-soft tabular-nums">
                    {STEP_INTERVAL_TABLE.map((r) => (
                      <tr key={`${r.model}-${r.volume}`} className="hover:bg-surface/40">
                        <td className="py-2 px-3 font-semibold text-fg">{r.model}</td>
                        <td className="py-2 px-3">{r.volume}</td>
                        <td className="py-2 px-3 text-right">{r.step0}</td>
                        <td className="py-2 px-3 text-right">{r.d0_50}</td>
                        <td className="py-2 px-3 text-right">{r.d50_100}</td>
                        <td
                          className={cn(
                            'py-2 px-3 text-right',
                            r.model === 'Large' && 'text-accent font-semibold'
                          )}
                        >
                          {r.d100_150}
                        </td>
                        <td className="py-2 px-3 text-right">{r.ratio}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="font-sans text-xs text-fg-muted">
                Table 6. Interval-by-interval validation loss reductions across all 9 runs.
                Generalization gaps (Val − Train) stay bounded within −0.0159 to +0.0268
                nats with zero monotonic overfitting on 100K despite 6.14 effective passes.
              </p>
            </div>
          </section>

          {/* 04: ANOVA & POWER-LAW FITS */}
          <section id="anova-power-laws" className="scroll-mt-24 space-y-6">
            <SectionHeading
              number="04"
              eyebrow="Statistical Decomposition"
              title="ANOVA, power-law fits &"
              italic="Pareto frontier."
            />

            {/* Table 4: ANOVA */}
            <div className="space-y-2">
              <div className="overflow-x-auto border border-line bg-bg-2/70">
                <table className="w-full text-left border-collapse font-mono text-xs min-w-[660px]">
                  <thead>
                    <tr className="border-b border-line bg-surface/60 text-fg-muted uppercase tracking-wider text-[10px]">
                      <th className="py-3 px-4">Source of Variation</th>
                      <th className="py-3 px-4 text-right">Sum of Squares</th>
                      <th className="py-3 px-4 text-right">Share</th>
                      <th className="py-3 px-4 text-right">df</th>
                      <th className="py-3 px-4 text-right">Mean Square</th>
                      <th className="py-3 px-4 text-right">F-Statistic</th>
                      <th className="py-3 px-4 text-right">p-Value</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line/60 text-fg-soft tabular-nums">
                    {ANOVA_TABLE.map((row) => (
                      <tr
                        key={row.source}
                        className={cn(
                          'hover:bg-surface/40',
                          row.accent && 'bg-accent-soft/55 text-fg'
                        )}
                      >
                        <td className="py-2.5 px-4 font-semibold text-fg">{row.source}</td>
                        <td className="py-2.5 px-4 text-right">{row.ss}</td>
                        <td
                          className={cn(
                            'py-2.5 px-4 text-right font-bold',
                            row.accent ? 'text-accent' : 'text-fg'
                          )}
                        >
                          {row.share}
                        </td>
                        <td className="py-2.5 px-4 text-right">{row.df}</td>
                        <td className="py-2.5 px-4 text-right">{row.ms}</td>
                        <td className="py-2.5 px-4 text-right">{row.fStat}</td>
                        <td
                          className={cn(
                            'py-2.5 px-4 text-right',
                            row.accent && 'text-accent font-semibold'
                          )}
                        >
                          {row.pVal}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="font-sans text-xs text-fg-muted">
                Table 4. Two-way ANOVA (without replication) on final validation loss.
                Friedman test across volumes blocked by model yields χ² = 4.667, p = 0.0970.
                Paired t-tests: 100K vs 2M Δ = +0.0009 (p = 0.637); 500K vs 2M Δ up to +0.0193
                (t = 3.36, p = 0.078).
              </p>
            </div>

            {/* Joint OLS Equation */}
            <PaperMath
              title="Joint Log-Linear Power-Law OLS Regression (df = 6)"
              label="EQ-03"
              math="\log L = 1.2447_{(\pm 0.0456)} - 0.02528_{(\pm 0.00225)} \log N - 0.000032_{(\pm 0.002388)} \log D"
              caption="R² = 0.95472 · Adj. R² = 0.93963 · F(2,6) = 63.25 (p = 9.28×10⁻⁵) · RMSE(log L) = 0.00716 · t_N = −11.248 (p = 2.95×10⁻⁵) · t_D = −0.013 (p = 0.990)."
            />

            {/* Table 5: Marginal Fits */}
            <div className="space-y-2">
              <div className="overflow-x-auto border border-line bg-bg-2/70">
                <table className="w-full text-left border-collapse font-mono text-xs min-w-[700px]">
                  <thead>
                    <tr className="border-b border-line bg-surface/60 text-fg-muted uppercase tracking-wider text-[10px]">
                      <th className="py-3 px-4">Subset</th>
                      <th className="py-3 px-4">Fit</th>
                      <th className="py-3 px-4 text-right">Exponent (α)</th>
                      <th className="py-3 px-4 text-right">Prefactor (A)</th>
                      <th className="py-3 px-4 text-right">Log-Log R²</th>
                      <th className="py-3 px-4">Note</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line/60 text-fg-soft tabular-nums">
                    {POWER_LAW_FITS_TABLE.map((row) => (
                      <tr
                        key={row.subset}
                        className={cn(
                          'hover:bg-surface/40',
                          row.highlight && 'bg-accent-soft/50 text-fg'
                        )}
                      >
                        <td className="py-2.5 px-4 font-semibold text-fg">{row.subset}</td>
                        <td className="py-2.5 px-4 whitespace-nowrap">
                          <PaperMath inline math={row.fit} />
                        </td>
                        <td
                          className={cn(
                            'py-2.5 px-4 text-right font-semibold',
                            row.highlight ? 'text-accent' : 'text-fg'
                          )}
                        >
                          {row.alpha}
                        </td>
                        <td className="py-2.5 px-4 text-right">{row.prefactor}</td>
                        <td className="py-2.5 px-4 text-right">{row.r2}</td>
                        <td className="py-2.5 px-4 font-sans text-xs text-fg-muted">
                          {row.note}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="font-sans text-xs text-fg-muted">
                Table 5. Marginal log-log power-law fits. Non-embedding parameters slightly
                improve R² on every volume (0.9480–0.9732), consistent with Kaplan et al.
                (2020). Omitting an irreducible entropy floor E absorbs byte-level entropy
                into a shallower effective exponent (α_N ≈ 0.025).
              </p>
            </div>

            {/* Compute Efficiency Table 7 */}
            <div className="space-y-2 pt-2">
              <h3 className="font-display text-lg font-bold text-fg">
                Compute-Normalized Diminishing Returns &amp; Pareto Frontier
              </h3>
              <div className="overflow-x-auto border border-line bg-bg-2/70">
                <table className="w-full text-left border-collapse font-mono text-xs min-w-[700px]">
                  <thead>
                    <tr className="border-b border-line bg-surface/60 text-fg-muted uppercase tracking-wider text-[10px]">
                      <th className="py-3 px-3">Volume</th>
                      <th className="py-3 px-3">Transition</th>
                      <th className="py-3 px-3 text-right">FLOP Ratio</th>
                      <th className="py-3 px-3 text-right">Δlog₂C</th>
                      <th className="py-3 px-3 text-right">ΔL (nats)</th>
                      <th className="py-3 px-3 text-right">ΔL / Doubling</th>
                      <th className="py-3 px-3 text-right">Efficiency Ratio</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line/60 text-fg-soft tabular-nums">
                    {COMPUTE_EFFICIENCY_TABLE.map((row, idx) => (
                      <tr key={idx} className="hover:bg-surface/40">
                        <td className="py-2 px-3 font-semibold text-fg">{row.volume}</td>
                        <td className="py-2 px-3">{row.transition}</td>
                        <td className="py-2 px-3 text-right">{row.ratio}</td>
                        <td className="py-2 px-3 text-right">{row.dLog2C}</td>
                        <td className="py-2 px-3 text-right">{row.dL}</td>
                        <td className="py-2 px-3 text-right text-fg">{row.perDoubling}</td>
                        <td className="py-2 px-3 text-right font-bold text-accent">
                          {row.effRatio}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="font-sans text-xs text-fg-muted">
                Table 7. Compute-normalized scaling efficiency. Fitting{' '}
                <PaperMath inline math="L(C)=AC^{-\alpha_C}" /> over the 9 non-zero{' '}
                <code className="font-mono">2M</code> checkpoints gives{' '}
                <PaperMath inline math="\alpha_C = 0.04041,\; A = 8.0917,\; R^2 = 0.7561" />{' '}
                (step-150 frontier: <PaperMath inline math="\alpha_C = 0.02550,\; R^2 = 0.9659" />).
              </p>
            </div>

            {/* Figure 4 */}
            <FigurePlate
              src={SCALING_ASSETS.fig4Pareto}
              alt="Two-panel chart showing the iso-FLOP Pareto frontier on 2M token runs and diminishing marginal efficiency bar comparison."
              figureNumber="Figure 4"
              title="Iso-FLOP Pareto Frontier & Diminishing Returns"
              caption="(A) Empirical Pareto frontier over all 9 (model, step) checkpoints on 2M tokens. Three early checkpoints of larger models are dominated — notably Medium @ 150 reaches lower loss (2.3496) at 12.13T FLOPs than Large @ 100 (2.3548) at 26.65T FLOPs (2.2× fewer FLOPs). (B) Marginal loss drop per compute doubling declines 2.26×–3.46× moving from Small→Medium to Medium→Large."
            />

            {/* Table 8: Pareto Table */}
            <div className="space-y-2">
              <div className="overflow-x-auto border border-line bg-bg-2/70">
                <table className="w-full text-left border-collapse font-mono text-xs min-w-[540px]">
                  <thead>
                    <tr className="border-b border-line bg-surface/60 text-fg-muted uppercase tracking-wider text-[10px]">
                      <th className="py-2.5 px-4 text-right">Cumulative FLOPs (6ND)</th>
                      <th className="py-2.5 px-4 text-right">Val Loss (nats)</th>
                      <th className="py-2.5 px-4">Configuration</th>
                      <th className="py-2.5 px-4">Frontier Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line/60 text-fg-soft tabular-nums">
                    {PARETO_FRONTIER_2M.map((p) => (
                      <tr key={p.config} className="hover:bg-surface/40">
                        <td className="py-2 px-4 text-right">{p.flopsLabel}</td>
                        <td className="py-2 px-4 text-right font-semibold text-fg">
                          {p.valLoss.toFixed(4)}
                        </td>
                        <td className="py-2 px-4">{p.config}</td>
                        <td className="py-2 px-4">
                          {p.status === 'PARETO' ? (
                            <span className="text-signal-ok font-semibold">PARETO</span>
                          ) : (
                            <span className="text-signal-warn">
                              Dominated{' '}
                              <span className="text-fg-muted font-sans text-[11px]">
                                ({p.note})
                              </span>
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="font-sans text-xs text-fg-muted">
                Table 8. Sorted iso-FLOP Pareto analysis on 2M tokens.
              </p>
            </div>
          </section>

          {/* 05: BASELINES & HARDWARE */}
          <section id="baselines-hardware" className="scroll-mt-24 space-y-6">
            <SectionHeading
              number="05"
              eyebrow="Calibration & Systems Performance"
              title="Information-theoretic baselines &"
              italic="GPU acceleration."
            />

            <p>
              Benchmarking neural models against classical Markov predictors on{' '}
              <code className="font-mono text-fg text-sm">val_100k</code> pinpoints the
              exact learning regime reached after 150 steps: <code className="font-mono text-fg text-sm">Small</code>{' '}
              and <code className="font-mono text-fg text-sm">Medium</code> still trail a
              1-step byte bigram table, while{' '}
              <code className="font-mono text-fg text-sm">Large</code> has{' '}
              <strong className="text-fg">just crossed bigram parity</strong> (2.3097–2.3117
              nats vs. 2.2998 for <code className="font-mono text-fg text-sm">train_2M</code>{' '}
              Laplace bigram).
            </p>

            {/* Figure 3 */}
            <FigurePlate
              src={SCALING_ASSETS.fig3BaselinesAnova}
              alt="Two-panel chart showing neural model cross-entropy vs Markov baselines on val_100k and the two-way ANOVA variance decomposition."
              figureNumber="Figure 3"
              title="Markov Baselines & Two-Way ANOVA Variance Decomposition"
              caption="(A) Validation cross-entropy of neural models at step 150 contrasted with unigram, Laplace-smoothed bigram (α=0.1), and intrinsic conditional entropy baselines on val_100k. (B) Two-way ANOVA variance share: Model Size explains 99.40% (F=1,428.66, p=1.95×10⁻⁶), Volume explains 0.46% (p=0.0536), and Residual accounts for 0.14%."
            />

            {/* Table 9 */}
            <div className="space-y-2">
              <div className="overflow-x-auto border border-line bg-bg-2/70">
                <table className="w-full text-left border-collapse font-mono text-xs min-w-[660px]">
                  <thead>
                    <tr className="border-b border-line bg-surface/60 text-fg-muted uppercase tracking-wider text-[10px]">
                      <th className="py-2.5 px-4">Predictor</th>
                      <th className="py-2.5 px-4 text-right">Val CE (nats)</th>
                      <th className="py-2.5 px-4 text-right">BPB</th>
                      <th className="py-2.5 px-4">Interpretation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line/60 text-fg-soft tabular-nums">
                    {BASELINES_TABLE.map((row) => (
                      <tr
                        key={row.predictor}
                        className={cn(
                          'hover:bg-surface/40',
                          row.kind === 'best' && 'bg-accent-soft/50 text-fg'
                        )}
                      >
                        <td
                          className={cn(
                            'py-2 px-4',
                            row.kind === 'neural' || row.kind === 'best'
                              ? 'text-fg font-semibold'
                              : ''
                          )}
                        >
                          {row.predictor}
                        </td>
                        <td
                          className={cn(
                            'py-2 px-4 text-right font-semibold',
                            row.kind === 'best'
                              ? 'text-accent'
                              : row.kind === 'floor'
                              ? 'text-signal-ok'
                              : 'text-fg'
                          )}
                        >
                          {row.ce.toFixed(4)}
                        </td>
                        <td className="py-2 px-4 text-right">{row.bpb}</td>
                        <td className="py-2 px-4 font-sans text-xs text-fg-muted">
                          {row.note}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="font-sans text-xs text-fg-muted">
                Table 9. Information-theoretic calibration on{' '}
                <code className="font-mono">val_100k</code>.
              </p>
            </div>

            {/* Table 10: Hardware */}
            <div className="space-y-2 pt-2">
              <h3 className="font-display text-lg font-bold text-fg">
                Cross-Hardware Replication &amp; Quadro M2000M Speedup
              </h3>
              <div className="overflow-x-auto border border-line bg-bg-2/70">
                <table className="w-full text-left border-collapse font-mono text-[11px] sm:text-xs min-w-[820px]">
                  <thead>
                    <tr className="border-b border-line bg-surface/60 text-fg-muted uppercase tracking-wider text-[10px]">
                      <th className="py-3 px-3">Model</th>
                      <th className="py-3 px-3 text-right">CPU Time</th>
                      <th className="py-3 px-3 text-right">GPU Time</th>
                      <th className="py-3 px-3 text-right">Speedup</th>
                      <th className="py-3 px-3 text-right">GPU Tok/s</th>
                      <th className="py-3 px-3 text-right">GFLOP/s</th>
                      <th className="py-3 px-3">CPU Loss (100K/500K/2M)</th>
                      <th className="py-3 px-3">GPU Loss (100K/500K/2M)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line/60 text-fg-soft tabular-nums">
                    {HARDWARE_TABLE.map((row) => (
                      <tr
                        key={row.model}
                        className={cn(
                          'hover:bg-surface/40',
                          row.isTotal && 'bg-accent-soft/40 text-fg font-semibold'
                        )}
                      >
                        <td className="py-2.5 px-3 font-bold text-fg">{row.model}</td>
                        <td className="py-2.5 px-3 text-right">{row.cpuTime}</td>
                        <td className="py-2.5 px-3 text-right text-fg">{row.gpuTime}</td>
                        <td className="py-2.5 px-3 text-right font-bold text-signal-ok">
                          {row.speedup}
                        </td>
                        <td className="py-2.5 px-3 text-right">{row.tokPerSec}</td>
                        <td className="py-2.5 px-3 text-right">{row.gflops}</td>
                        <td className="py-2.5 px-3 text-[11px]">{row.cpuLoss}</td>
                        <td className="py-2.5 px-3 text-[11px]">{row.gpuLoss}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="font-sans text-xs text-fg-muted">
                Table 10. CPU (PyTorch 2.15.0+cpu) vs. NVIDIA Quadro M2000M (PyTorch
                2.5.1+cu118). Speedup scales inversely with model size as the Maxwell GPU
                saturates at ~142–153 GFLOP/s effective FP32 throughput. Every qualitative
                ranking—including the 500K anomaly—replicated identically across both stacks.
              </p>
            </div>
          </section>

          {/* 06: HYPOTHESIS EVALUATION */}
          <section id="hypothesis-eval" className="scroll-mt-24 space-y-6">
            <SectionHeading
              number="06"
              eyebrow="Verdicts"
              title="Formal hypothesis"
              italic="evaluation."
            />

            <div className="space-y-3">
              {HYPOTHESES_TABLE.map((h) => {
                const verdictStyle =
                  h.verdict === 'Supported'
                    ? 'border-signal-ok/45 bg-signal-ok/10 text-signal-ok'
                    : h.verdict === 'Partially Supported'
                    ? 'border-accent-line bg-accent-soft text-accent'
                    : 'border-line-strong bg-surface text-fg-soft';

                return (
                  <div
                    key={h.id}
                    className="border border-line bg-bg-2/75 p-5 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs font-bold text-accent">
                          {h.id}
                        </span>
                        <h3 className="font-display text-base font-bold text-fg">
                          {h.hypothesis}
                        </h3>
                      </div>
                      <span
                        className={cn(
                          'inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 border rounded-[2px]',
                          verdictStyle
                        )}
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        {h.verdict}
                      </span>
                    </div>
                    <p className="font-sans text-xs sm:text-sm text-fg-soft leading-relaxed">
                      {h.evidence}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 07: 500K ANOMALY & DISCUSSION */}
          <section id="anomaly-analysis" className="scroll-mt-24 space-y-6">
            <SectionHeading
              number="07"
              eyebrow="Root-Cause Forensics"
              title="Resolving the reproducible"
              italic="500K anomaly."
            />

            <div className="border border-signal-warn/45 bg-signal-warn/10 p-5 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-signal-warn shrink-0 mt-0.5" />
              <div className="space-y-1.5 text-sm">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-signal-warn block">
                  Cross-Hardware Replicated Anomaly (500K vs. 100K)
                </span>
                <p className="text-fg-soft">
                  For every model on <strong className="text-fg">both</strong> GPU and CPU,
                  the 500K split finished slightly worse than both 100K and 2M —{' '}
                  <strong className="text-fg">GPU:</strong> Small +0.0055, Medium +0.0069,
                  Large +0.0214 nats; <strong className="text-fg">CPU:</strong> Small +0.0053,
                  Medium +0.0145, Large +0.0270 nats.
                </p>
              </div>
            </div>

            <p>
              Because <code className="font-mono text-fg text-sm">data.py</code> builds
              nested unshuffled prefixes, auditing the added slice{' '}
              <code className="font-mono text-fg text-sm">train[100k:500k]</code> (80% of{' '}
              <code className="font-mono text-fg text-sm">train_500k</code>) reveals that{' '}
              <strong className="text-fg">
                every major structural and high-frequency character statistic shifts away from{' '}
                <code className="font-mono">val_100k</code>
              </strong>
              , pushing unigram Total Variation distance up to{' '}
              <strong className="text-signal-warn">0.03805</strong> (Table 12). While 2M
              averages out local pockets (reducing <PaperMath inline math="D_{\text{KL}}" />{' '}
              to 0.00967), the unshuffled 500K prefix sits in the highest-TV pocket—a clear
              lesson on why <strong className="text-fg">story-level shuffling before slicing</strong>{' '}
              is essential in compact scaling experiments.
            </p>

            {/* Figure 5 */}
            <FigurePlate
              src={SCALING_ASSETS.fig5AnomalyHardware}
              alt="Two-panel chart showing the 500K validation offset alongside byte TV distance and CPU vs Quadro M2000M wall-clock speedup."
              figureNumber="Figure 5"
              title="500K Distribution Shift Anomaly & CPU vs. Quadro M2000M Speedup"
              caption="(A) Mean validation loss offset vs. per-model average on both GPU and CPU tracks unigram Total Variation distance TV(val_100k, train_split) directly, peaking at 500K (TV = 0.0381). (B) Wall-clock training time (3 runs per model, log scale): 21.20× speedup on Small, 6.61× on Medium, 4.12× on Large, and 5.28× overall (94.98 min → 17.99 min)."
            />

            {/* Table 12 */}
            <div className="space-y-2">
              <div className="overflow-x-auto border border-line bg-bg-2/70">
                <table className="w-full text-left border-collapse font-mono text-xs min-w-[600px]">
                  <thead>
                    <tr className="border-b border-line bg-surface/60 text-fg-muted uppercase tracking-wider text-[10px]">
                      <th className="py-2.5 px-3">Metric / Byte</th>
                      <th className="py-2.5 px-3 text-right">val_100k</th>
                      <th className="py-2.5 px-3 text-right">train_100k</th>
                      <th className="py-2.5 px-3 text-right">train[100k:500k]</th>
                      <th className="py-2.5 px-3 text-right">train_500k</th>
                      <th className="py-2.5 px-3 text-right">train_2M</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line/60 text-fg-soft tabular-nums">
                    {ANOMALY_FORENSICS_TABLE.map((row) => (
                      <tr
                        key={row.metric}
                        className={cn(
                          'hover:bg-surface/40',
                          row.highlight && 'bg-signal-warn/10 font-semibold text-fg'
                        )}
                      >
                        <td className="py-2 px-3 text-fg font-semibold">{row.metric}</td>
                        <td className="py-2 px-3 text-right">{row.val}</td>
                        <td className="py-2 px-3 text-right">{row.t100}</td>
                        <td className="py-2 px-3 text-right text-signal-warn font-semibold">
                          {row.seg}
                        </td>
                        <td className="py-2 px-3 text-right text-signal-warn font-semibold">
                          {row.t500}
                        </td>
                        <td className="py-2 px-3 text-right">{row.t2m}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="font-sans text-xs text-fg-muted">
                Table 12. Byte-level distribution shift diagnosing the reproducible 500K
                validation penalty.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-sm">
              <div className="border border-line bg-bg-2/60 p-4 space-y-2">
                <h4 className="font-display text-sm font-bold text-fg">
                  Why Data Volume Is Null at 150 Steps
                </h4>
                <p className="text-fg-soft leading-relaxed">
                  Every run sees only 614.4K tokens (never memorizing 500K or 2M), sits
                  15×–351× below Chinchilla (<PaperMath inline math="D_{\text{proc}}/N \ll 20" />),
                  and operates right around 1-step bigram entropy (2.30 nats)—a 62×62 byte
                  transition table already saturated by ~10⁴–10⁵ tokens.
                </p>
              </div>
              <div className="border border-line bg-bg-2/60 p-4 space-y-2">
                <h4 className="font-display text-sm font-bold text-fg">
                  Why Large Still Pulls Ahead
                </h4>
                <p className="text-fg-soft leading-relaxed">
                  Even at <PaperMath inline math="D_{\text{proc}}/N = 0.057" />,{' '}
                  <code className="font-mono text-fg">Large</code> beats{' '}
                  <code className="font-mono text-fg">Medium</code> by 0.038 nats with a 2.5×
                  steeper final slope (0.0431 vs. 0.0174), confirming Kaplan et al.&apos;s
                  (2020) early-training sample-efficiency advantage.
                </p>
              </div>
            </div>
          </section>

          {/* 08: LIMITATIONS */}
          <section id="limitations" className="scroll-mt-24 space-y-5">
            <SectionHeading
              number="08"
              eyebrow="Threats to Validity"
              title="Limitations &"
              italic="scope boundaries."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              {[
                {
                  title: '1. Fixed Under-Trained Horizon (S = 150)',
                  body: 'Leaves Medium and Large 107× and 351× short of Chinchilla optimality; findings characterize early fixed-step scaling, not asymptotic compute-optimal frontiers.',
                },
                {
                  title: '2. Grid Resolution & Single Seed',
                  body: 'Per-volume regressions have df = 1 (n=3; p = 0.11–0.15 per volume vs. 2.95×10⁻⁵ pooled), and seed=42 omits run-to-run variance bars.',
                },
                {
                  title: '3. Unshuffled Nested Prefix Splits',
                  body: 'Slicing train_2M sequentially without story-level shuffling introduced the 500K local distribution-shift pocket documented in Section 7.',
                },
                {
                  title: '4. Sparse Byte Vocabulary (62 / 259 Active)',
                  body: '197 inactive classes inflate step-0 loss (5.56 vs. ln 62 = 4.13) and unused softmax capacity; val_100k also has 0% non-ASCII bytes vs. 0.35%–0.61% in train.',
                },
                {
                  title: '5. Stochastic Validation Sampling',
                  body: '15 random batches with replacement introduce ~0.003–0.010 nats of eval jitter, comparable to the 100K vs. 2M delta.',
                },
                {
                  title: '6. Maxwell Hardware Constraints',
                  body: 'Quadro M2000M (sm_50) lacks Tensor Cores and FlashAttention, using FP32 math-fallback SDPA (~142–153 GFLOP/s effective).',
                },
              ].map((lim) => (
                <div
                  key={lim.title}
                  className="border border-line bg-bg-2/60 p-4 space-y-1.5"
                >
                  <h4 className="font-mono text-xs font-semibold text-fg">
                    {lim.title}
                  </h4>
                  <p className="text-xs sm:text-[13px] text-fg-soft leading-relaxed">
                    {lim.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 09: ROADMAP & REPRODUCIBILITY */}
          <section id="roadmap" className="scroll-mt-24 space-y-6">
            <SectionHeading
              number="09"
              eyebrow="Next Steps & Codebase"
              title="Follow-up roadmap &"
              italic="reproducibility."
            />

            {/* Table 13 */}
            <div className="space-y-2">
              <div className="overflow-x-auto border border-line bg-bg-2/70">
                <table className="w-full text-left border-collapse text-xs min-w-[780px]">
                  <thead>
                    <tr className="border-b border-line bg-surface/60 font-mono text-fg-muted uppercase tracking-wider text-[10px]">
                      <th className="py-3 px-3 text-center">P</th>
                      <th className="py-3 px-3">Experiment</th>
                      <th className="py-3 px-3">Modification</th>
                      <th className="py-3 px-3">Expected Payoff</th>
                      <th className="py-3 px-3">Est. M2000M Runtime</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line/60 text-fg-soft">
                    {ROADMAP_TABLE.map((row) => (
                      <tr key={row.priority} className="hover:bg-surface/40">
                        <td className="py-2.5 px-3 text-center font-mono font-bold text-accent">
                          {row.priority}
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-fg">
                          {row.experiment}
                        </td>
                        <td className="py-2.5 px-3">{row.modification}</td>
                        <td className="py-2.5 px-3">{row.payoff}</td>
                        <td className="py-2.5 px-3 font-mono text-[11px] text-fg">
                          {row.runtime}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="font-sans text-xs text-fg-muted">
                Table 13. Recommended follow-up roadmap with runtimes projected from
                Table 10&apos;s measured Quadro M2000M throughput.
              </p>
            </div>

            {/* Reproducibility CLI block */}
            <div className="border border-line bg-bg-2/80 overflow-hidden">
              <div className="flex items-center justify-between gap-2 px-4 py-2.5 border-b border-line bg-surface/50">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                  Reproduction Commands (PowerShell · CPython 3.11.18)
                </span>
                <CopyCommandButton text={REPRO_COMMAND} label="Copy CLI" />
              </div>
              <pre className="p-4 overflow-x-auto font-mono text-xs leading-relaxed text-fg bg-bg/90">
                <code>{REPRO_COMMAND}</code>
              </pre>
            </div>

            {/* Interactive Source Code Excerpt Drawer */}
            <CodeModulesExplorer />
          </section>

          {/* 10: CONCLUSION & REFERENCES */}
          <section id="references" className="scroll-mt-24 space-y-6">
            <SectionHeading
              number="10"
              eyebrow="Synthesis & Citations"
              title="Conclusion &"
              italic="references."
            />

            <blockquote className="border-l-2 border-accent bg-bg-2/80 p-5 sm:p-6 text-fg font-sans text-sm sm:text-base leading-relaxed">
              In a controlled 3×3 byte-level GPT scaling study on{' '}
              <code className="font-mono text-accent">roneneldan/TinyStories</code> executed
              on an NVIDIA Quadro M2000M GPU (17.99 min, 5.28× CPU speedup),{' '}
              <strong>model capacity accounted for 99.40% of final validation loss variance</strong>{' '}
              (F=1,428.66, p=1.95×10⁻⁶), confirming <strong>H1</strong> (α_N = 0.02528 ±
              0.00225, R² = 0.9547) and <strong>H4</strong> (2.41× diminishing compute
              efficiency at 2M tokens). Dataset volume scaling (<strong>H2</strong>) was
              statistically null because a fixed 614.4K-token budget operates 15×–351× below
              Chinchilla optimality and right at Markov bigram parity (2.30 nats). Scaling
              the horizon 10× with story-shuffled splits is the clearest next step to unlock
              the data-limited and overfitting regimes needed to fully test H2 and H3.
            </blockquote>

            <div className="border-t border-line pt-5 space-y-3">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                <BookOpen className="w-3.5 h-3.5" />
                References
              </div>
              <ol className="space-y-2 text-xs sm:text-sm text-fg-soft list-decimal list-inside leading-relaxed">
                {REFERENCES.map((ref) => (
                  <li key={ref}>{ref}</li>
                ))}
              </ol>
            </div>
          </section>

          {/* APPENDIX A (Collapsible) */}
          <section id="appendix-a" className="scroll-mt-24">
            <CollapsibleAppendix />
          </section>
        </div>
      </div>
    </article>
  );
}
