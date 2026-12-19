export const SCALING_ASSET_BASE = '/research/tinystories-scaling-laws';

export const SCALING_ASSETS = {
  pdf: `${SCALING_ASSET_BASE}/PAPER.pdf`,
  fig1Dashboard: `${SCALING_ASSET_BASE}/scaling_dashboard.png`,
  fig2Dynamics: `${SCALING_ASSET_BASE}/training_dynamics.png`,
  fig3BaselinesAnova: `${SCALING_ASSET_BASE}/paper_fig3_baselines_anova.png`,
  fig4Pareto: `${SCALING_ASSET_BASE}/paper_fig4_pareto_efficiency.png`,
  fig5AnomalyHardware: `${SCALING_ASSET_BASE}/paper_fig5_anomaly_hardware.png`,
} as const;

export interface ScalingHistoryPoint {
  step: number;
  valLoss: number;
  trainLoss?: number;
  flops: number;
}

export interface ScalingRunRecord {
  model: 'Small' | 'Medium' | 'Large';
  params: number;
  volume: 100000 | 500000 | 2000000;
  volumeLabel: '100K' | '500K' | '2M';
  finalTrainLoss: number;
  finalValLoss: number;
  valMinusTrain: number;
  bpb: number;
  ppl: number;
  effEpochs: string;
  dProcOverN: number;
  totalFlops: number;
  flopsLabel: string;
  elapsedSec: number;
  tokPerSec: number;
  gflopPerSec: number;
  isBest?: boolean;
  history: ScalingHistoryPoint[];
}

export const SCALING_RUNS: ScalingRunRecord[] = [
  {
    model: 'Small',
    params: 462720,
    volume: 100000,
    volumeLabel: '100K',
    finalTrainLoss: 2.5194,
    finalValLoss: 2.5035,
    valMinusTrain: -0.0159,
    bpb: 3.6118,
    ppl: 12.23,
    effEpochs: '6.14×',
    dProcOverN: 1.328,
    totalFlops: 1705771008000,
    flopsLabel: '1.71T',
    elapsedSec: 12.08,
    tokPerSec: 50861,
    gflopPerSec: 141.2,
    history: [
      { step: 0, valLoss: 5.561553859710694, flops: 0 },
      { step: 50, valLoss: 2.904262892405192, trainLoss: 2.9259369373321533, flops: 568590336000 },
      { step: 100, valLoss: 2.549119297663371, trainLoss: 2.587317943572998, flops: 1137180672000 },
      { step: 150, valLoss: 2.503501828511556, trainLoss: 2.519444227218628, flops: 1705771008000 },
    ],
  },
  {
    model: 'Small',
    params: 462720,
    volume: 500000,
    volumeLabel: '500K',
    finalTrainLoss: 2.5032,
    finalValLoss: 2.509,
    valMinusTrain: 0.0058,
    bpb: 3.6197,
    ppl: 12.29,
    effEpochs: '1.23×',
    dProcOverN: 1.328,
    totalFlops: 1705771008000,
    flopsLabel: '1.71T',
    elapsedSec: 9.91,
    tokPerSec: 61998,
    gflopPerSec: 172.1,
    history: [
      { step: 0, valLoss: 5.561553859710694, flops: 0 },
      { step: 50, valLoss: 2.891588242848714, trainLoss: 2.9198288917541504, flops: 568590336000 },
      { step: 100, valLoss: 2.550056060155233, trainLoss: 2.560908079147339, flops: 1137180672000 },
      { step: 150, valLoss: 2.5089762369791666, trainLoss: 2.5031611919403076, flops: 1705771008000 },
    ],
  },
  {
    model: 'Small',
    params: 462720,
    volume: 2000000,
    volumeLabel: '2M',
    finalTrainLoss: 2.5039,
    finalValLoss: 2.5,
    valMinusTrain: -0.004,
    bpb: 3.6067,
    ppl: 12.18,
    effEpochs: '0.31×',
    dProcOverN: 1.328,
    totalFlops: 1705771008000,
    flopsLabel: '1.71T',
    elapsedSec: 13.23,
    tokPerSec: 46440,
    gflopPerSec: 128.9,
    history: [
      { step: 0, valLoss: 5.561553859710694, flops: 0 },
      { step: 50, valLoss: 2.89000825881958, trainLoss: 2.934508800506592, flops: 568590336000 },
      { step: 100, valLoss: 2.543294811248779, trainLoss: 2.5752105712890625, flops: 1137180672000 },
      { step: 150, valLoss: 2.4999563852945963, trainLoss: 2.5039150714874268, flops: 1705771008000 },
    ],
  },
  {
    model: 'Medium',
    params: 3291392,
    volume: 100000,
    volumeLabel: '100K',
    finalTrainLoss: 2.3479,
    finalValLoss: 2.3507,
    valMinusTrain: 0.0028,
    bpb: 3.3913,
    ppl: 10.49,
    effEpochs: '6.14×',
    dProcOverN: 0.187,
    totalFlops: 12133387468800,
    flopsLabel: '12.13T',
    elapsedSec: 70.21,
    tokPerSec: 8751,
    gflopPerSec: 172.8,
    history: [
      { step: 0, valLoss: 5.545727475484212, flops: 0 },
      { step: 50, valLoss: 2.5009886741638185, trainLoss: 2.466897487640381, flops: 4044462489600 },
      { step: 100, valLoss: 2.3679601987202963, trainLoss: 2.3751702308654785, flops: 8088924979200 },
      { step: 150, valLoss: 2.350702667236328, trainLoss: 2.3478832244873047, flops: 12133387468800 },
    ],
  },
  {
    model: 'Medium',
    params: 3291392,
    volume: 500000,
    volumeLabel: '500K',
    finalTrainLoss: 2.3433,
    finalValLoss: 2.3576,
    valMinusTrain: 0.0144,
    bpb: 3.4013,
    ppl: 10.57,
    effEpochs: '1.23×',
    dProcOverN: 0.187,
    totalFlops: 12133387468800,
    flopsLabel: '12.13T',
    elapsedSec: 95.59,
    tokPerSec: 6427,
    gflopPerSec: 126.9,
    history: [
      { step: 0, valLoss: 5.545727475484212, flops: 0 },
      { step: 50, valLoss: 2.5054957071940103, trainLoss: 2.5063657760620117, flops: 4044462489600 },
      { step: 100, valLoss: 2.371265443166097, trainLoss: 2.338378429412842, flops: 8088924979200 },
      { step: 150, valLoss: 2.3576128482818604, trainLoss: 2.3432562351226807, flops: 12133387468800 },
    ],
  },
  {
    model: 'Medium',
    params: 3291392,
    volume: 2000000,
    volumeLabel: '2M',
    finalTrainLoss: 2.3228,
    finalValLoss: 2.3496,
    valMinusTrain: 0.0268,
    bpb: 3.3897,
    ppl: 10.48,
    effEpochs: '0.31×',
    dProcOverN: 0.187,
    totalFlops: 12133387468800,
    flopsLabel: '12.13T',
    elapsedSec: 95.78,
    tokPerSec: 6415,
    gflopPerSec: 126.7,
    history: [
      { step: 0, valLoss: 5.545727475484212, flops: 0 },
      { step: 50, valLoss: 2.5031993865966795, trainLoss: 2.501384735107422, flops: 4044462489600 },
      { step: 100, valLoss: 2.366949987411499, trainLoss: 2.423550844192505, flops: 8088924979200 },
      { step: 150, valLoss: 2.3495714823404947, trainLoss: 2.322803258895874, flops: 12133387468800 },
    ],
  },
  {
    model: 'Large',
    params: 10845312,
    volume: 100000,
    volumeLabel: '100K',
    finalTrainLoss: 2.3022,
    finalValLoss: 2.3097,
    valMinusTrain: 0.0075,
    bpb: 3.3321,
    ppl: 10.07,
    effEpochs: '6.14×',
    dProcOverN: 0.057,
    totalFlops: 39980158156800,
    flopsLabel: '39.98T',
    elapsedSec: 258.86,
    tokPerSec: 2373,
    gflopPerSec: 154.4,
    isBest: true,
    history: [
      { step: 0, valLoss: 5.633419259389242, flops: 0 },
      { step: 50, valLoss: 2.4623874028523765, trainLoss: 2.445258140563965, flops: 13326719385600 },
      { step: 100, valLoss: 2.351745939254761, trainLoss: 2.3378636837005615, flops: 26653438771200 },
      { step: 150, valLoss: 2.3096627553304034, trainLoss: 2.3021512031555176, flops: 39980158156800 },
    ],
  },
  {
    model: 'Large',
    params: 10845312,
    volume: 500000,
    volumeLabel: '500K',
    finalTrainLoss: 2.3431,
    finalValLoss: 2.331,
    valMinusTrain: -0.0121,
    bpb: 3.3629,
    ppl: 10.29,
    effEpochs: '1.23×',
    dProcOverN: 0.057,
    totalFlops: 39980158156800,
    flopsLabel: '39.98T',
    elapsedSec: 260.59,
    tokPerSec: 2358,
    gflopPerSec: 153.4,
    history: [
      { step: 0, valLoss: 5.633419259389242, flops: 0 },
      { step: 50, valLoss: 2.4653635183970133, trainLoss: 2.4590187072753906, flops: 13326719385600 },
      { step: 100, valLoss: 2.366997782389323, trainLoss: 2.367340326309204, flops: 26653438771200 },
      { step: 150, valLoss: 2.3310117721557617, trainLoss: 2.3431365489959717, flops: 39980158156800 },
    ],
  },
  {
    model: 'Large',
    params: 10845312,
    volume: 2000000,
    volumeLabel: '2M',
    finalTrainLoss: 2.3271,
    finalValLoss: 2.3117,
    valMinusTrain: -0.0154,
    bpb: 3.3351,
    ppl: 10.09,
    effEpochs: '0.31×',
    dProcOverN: 0.057,
    totalFlops: 39980158156800,
    flopsLabel: '39.98T',
    elapsedSec: 263.31,
    tokPerSec: 2333,
    gflopPerSec: 151.8,
    history: [
      { step: 0, valLoss: 5.633419259389242, flops: 0 },
      { step: 50, valLoss: 2.4517385005950927, trainLoss: 2.451709747314453, flops: 13326719385600 },
      { step: 100, valLoss: 2.354773982365926, trainLoss: 2.3504676818847656, flops: 26653438771200 },
      { step: 150, valLoss: 2.3116810003916424, trainLoss: 2.3271236419677734, flops: 39980158156800 },
    ],
  },
];

export const CORPUS_STATS_TABLE = [
  {
    split: 'val_100k',
    tokens: '100,000',
    uniqueBytes: '62',
    eosCount: '142',
    meanStoryLen: '704.2',
    nonAscii: '0.000%',
    unigramEntropy: '3.0535 / 4.4053',
    bigramEntropy: '2.2675',
    klDiv: '0.000000',
    tvDist: '0.00000',
    highlight: 'val' as const,
  },
  {
    split: 'train_100k',
    tokens: '100,000',
    uniqueBytes: '72',
    eosCount: '127',
    meanStoryLen: '787.4',
    nonAscii: '0.612%',
    unigramEntropy: '3.0928 / 4.4620',
    bigramEntropy: '2.2892',
    klDiv: '0.018118',
    tvDist: '0.02918',
    highlight: 'lowTv' as const,
  },
  {
    split: 'train_500k',
    tokens: '500,000',
    uniqueBytes: '80',
    eosCount: '625',
    meanStoryLen: '800.0',
    nonAscii: '0.577%',
    unigramEntropy: '3.0784 / 4.4412',
    bigramEntropy: '2.2892',
    klDiv: '0.015343',
    tvDist: '0.03805',
    highlight: 'highTv' as const,
  },
  {
    split: 'train_2M',
    tokens: '2,000,000',
    uniqueBytes: '95',
    eosCount: '2,267',
    meanStoryLen: '882.2',
    nonAscii: '0.350%',
    unigramEntropy: '3.0802 / 4.4438',
    bigramEntropy: '2.2917',
    klDiv: '0.009670',
    tvDist: '0.03229',
    highlight: 'lowKl' as const,
  },
];

export const ARCHITECTURE_TABLE = [
  {
    model: 'Small',
    dModel: 128,
    layers: 2,
    heads: 4,
    headDim: 32,
    ffn: 512,
    totalParams: '462,720',
    tokenEmb: '33,152 (7.16%)',
    posEmb: '32,768 (7.08%)',
    attn: '132,096',
    ffnParams: '263,424',
    ln: '1,280',
    nonEmb: '396,800 (85.75%)',
  },
  {
    model: 'Medium',
    dModel: 256,
    layers: 4,
    heads: 4,
    headDim: 64,
    ffn: 1024,
    totalParams: '3,291,392',
    tokenEmb: '66,304 (2.01%)',
    posEmb: '65,536 (1.99%)',
    attn: '1,052,672',
    ffnParams: '2,102,272',
    ln: '4,608',
    nonEmb: '3,159,552 (95.99%)',
  },
  {
    model: 'Large',
    dModel: 384,
    layers: 6,
    heads: 8,
    headDim: 48,
    ffn: 1536,
    totalParams: '10,845,312',
    tokenEmb: '99,456 (0.92%)',
    posEmb: '98,304 (0.91%)',
    attn: '3,548,160',
    ffnParams: '7,089,408',
    ln: '9,984',
    nonEmb: '10,647,552 (98.18%)',
  },
];

export const ANOVA_TABLE = [
  {
    source: 'Model (N)',
    ss: '0.059049',
    share: '99.40%',
    shareNum: 99.4,
    df: '2',
    ms: '0.029524',
    fStat: '1,428.66',
    pVal: '1.95 × 10⁻⁶',
    accent: true,
  },
  {
    source: 'Volume (D)',
    ss: '0.000274',
    share: '0.46%',
    shareNum: 0.46,
    df: '2',
    ms: '0.000137',
    fStat: '6.64',
    pVal: '0.0536',
    accent: false,
  },
  {
    source: 'Residual / Interaction',
    ss: '0.000083',
    share: '0.14%',
    shareNum: 0.14,
    df: '4',
    ms: '0.000021',
    fStat: '—',
    pVal: '—',
    accent: false,
  },
  {
    source: 'Total',
    ss: '0.059406',
    share: '100.00%',
    shareNum: 100,
    df: '8',
    ms: '—',
    fStat: '—',
    pVal: '—',
    accent: false,
  },
];

export const POWER_LAW_FITS_TABLE = [
  {
    subset: 'Vol 100K (n=3)',
    fit: 'L \\propto N^{-\\alpha_N}',
    alpha: '0.02620 ± 0.00461',
    prefactor: '3.5123',
    r2: '0.9699',
    note: 'p = 0.111; non-emb α = 0.02513 (R² = 0.9732)',
  },
  {
    subset: 'Vol 500K (n=3)',
    fit: 'L \\propto N^{-\\alpha_N}',
    alpha: '0.02416 ± 0.00591',
    prefactor: '3.4244',
    r2: '0.9435',
    note: 'p = 0.153; non-emb α = 0.02318 (R² = 0.9480)',
  },
  {
    subset: 'Vol 2M (n=3)',
    fit: 'L \\propto N^{-\\alpha_N}',
    alpha: '0.02550 ± 0.00479',
    prefactor: '3.4749',
    r2: '0.9659',
    note: 'p = 0.118; non-emb α = 0.02446 (R² = 0.9694)',
  },
  {
    subset: 'Pooled (n=9)',
    fit: 'L \\propto N^{-\\alpha_N}',
    alpha: '0.02528',
    prefactor: '3.4704',
    r2: '0.9547',
    note: 'Consistent across all three volumes',
    highlight: true,
  },
  {
    subset: 'Small (n=3)',
    fit: 'L \\propto D^{-\\alpha_D}',
    alpha: '0.00042',
    prefactor: '2.5180',
    r2: '0.1230',
    note: 'Effectively flat',
  },
  {
    subset: 'Medium (n=3)',
    fit: 'L \\propto D^{-\\alpha_D}',
    alpha: '0.00011',
    prefactor: '2.3559',
    r2: '0.0076',
    note: 'Effectively flat',
  },
  {
    subset: 'Large (n=3)',
    fit: 'L \\propto D^{-\\alpha_D}',
    alpha: '-0.00044',
    prefactor: '2.3043',
    r2: '0.0166',
    note: 'Effectively flat (slightly negative slope)',
  },
];

export const STEP_INTERVAL_TABLE = [
  { model: 'Small', volume: '100K', step0: '5.5616', d0_50: '2.6573 (86.9%)', d50_100: '0.3551 (11.6%)', d100_150: '0.0456 (1.5%)', ratio: '58.3×' },
  { model: 'Small', volume: '500K', step0: '5.5616', d0_50: '2.6700 (87.5%)', d50_100: '0.3415 (11.2%)', d100_150: '0.0411 (1.3%)', ratio: '65.0×' },
  { model: 'Small', volume: '2M', step0: '5.5616', d0_50: '2.6715 (87.3%)', d50_100: '0.3467 (11.3%)', d100_150: '0.0433 (1.4%)', ratio: '61.6×' },
  { model: 'Medium', volume: '100K', step0: '5.5457', d0_50: '3.0447 (95.3%)', d50_100: '0.1330 (4.2%)', d100_150: '0.0173 (0.5%)', ratio: '176.4×' },
  { model: 'Medium', volume: '500K', step0: '5.5457', d0_50: '3.0402 (95.4%)', d50_100: '0.1342 (4.2%)', d100_150: '0.0137 (0.4%)', ratio: '222.7×' },
  { model: 'Medium', volume: '2M', step0: '5.5457', d0_50: '3.0425 (95.2%)', d50_100: '0.1362 (4.3%)', d100_150: '0.0174 (0.5%)', ratio: '175.1×' },
  { model: 'Large', volume: '100K', step0: '5.6334', d0_50: '3.1710 (95.4%)', d50_100: '0.1106 (3.3%)', d100_150: '0.0421 (1.3%)', ratio: '75.4×' },
  { model: 'Large', volume: '500K', step0: '5.6334', d0_50: '3.1681 (95.9%)', d50_100: '0.0984 (3.0%)', d100_150: '0.0360 (1.1%)', ratio: '88.0×' },
  { model: 'Large', volume: '2M', step0: '5.6334', d0_50: '3.1817 (95.8%)', d50_100: '0.0970 (2.9%)', d100_150: '0.0431 (1.3%)', ratio: '73.8×' },
];

export const COMPUTE_EFFICIENCY_TABLE = [
  { volume: '100K', transition: 'Small → Medium', ratio: '7.11×', dLog2C: '2.830', dL: '0.1528', perDoubling: '0.0540', effRatio: '2.26×' },
  { volume: '100K', transition: 'Medium → Large', ratio: '3.30×', dLog2C: '1.720', dL: '0.0410', perDoubling: '0.0239', effRatio: '—' },
  { volume: '500K', transition: 'Small → Medium', ratio: '7.11×', dLog2C: '2.830', dL: '0.1514', perDoubling: '0.0535', effRatio: '3.46×' },
  { volume: '500K', transition: 'Medium → Large', ratio: '3.30×', dLog2C: '1.720', dL: '0.0266', perDoubling: '0.0155', effRatio: '—' },
  { volume: '2M', transition: 'Small → Medium', ratio: '7.11×', dLog2C: '2.830', dL: '0.1504', perDoubling: '0.0531', effRatio: '2.41×' },
  { volume: '2M', transition: 'Medium → Large', ratio: '3.30×', dLog2C: '1.720', dL: '0.0379', perDoubling: '0.0220', effRatio: '—' },
];

export const PARETO_FRONTIER_2M = [
  { flopsT: 0.569, flopsLabel: '0.569T', valLoss: 2.89, model: 'Small' as const, step: 50, config: 'Small @ step 50', status: 'PARETO' as const, note: '' },
  { flopsT: 1.137, flopsLabel: '1.137T', valLoss: 2.5433, model: 'Small' as const, step: 100, config: 'Small @ step 100', status: 'PARETO' as const, note: '' },
  { flopsT: 1.706, flopsLabel: '1.706T', valLoss: 2.5, model: 'Small' as const, step: 150, config: 'Small @ step 150', status: 'PARETO' as const, note: '' },
  { flopsT: 4.044, flopsLabel: '4.044T', valLoss: 2.5032, model: 'Medium' as const, step: 50, config: 'Medium @ step 50', status: 'Dominated' as const, note: 'by Small @ 150' },
  { flopsT: 8.089, flopsLabel: '8.089T', valLoss: 2.3669, model: 'Medium' as const, step: 100, config: 'Medium @ step 100', status: 'PARETO' as const, note: '' },
  { flopsT: 12.133, flopsLabel: '12.133T', valLoss: 2.3496, model: 'Medium' as const, step: 150, config: 'Medium @ step 150', status: 'PARETO' as const, note: '' },
  { flopsT: 13.327, flopsLabel: '13.327T', valLoss: 2.4517, model: 'Large' as const, step: 50, config: 'Large @ step 50', status: 'Dominated' as const, note: 'by Medium @ 150' },
  { flopsT: 26.653, flopsLabel: '26.653T', valLoss: 2.3548, model: 'Large' as const, step: 100, config: 'Large @ step 100', status: 'Dominated' as const, note: 'by Medium @ 150' },
  { flopsT: 39.98, flopsLabel: '39.980T', valLoss: 2.3117, model: 'Large' as const, step: 150, config: 'Large @ step 150', status: 'PARETO' as const, note: '' },
];

export const BASELINES_TABLE = [
  { predictor: 'Uniform (vocab_size = 259)', ce: 5.5568, bpb: '8.0168', kind: 'ref' as const, note: 'Matches step-0 random init (5.5457–5.6334)' },
  { predictor: 'val_100k empirical unigram H(X)', ce: 3.0535, bpb: '4.4053', kind: 'stat' as const, note: 'First-order byte frequencies (62 active symbols)' },
  { predictor: 'Small GPT @ 150 steps (2M)', ce: 2.5, bpb: '3.6067', kind: 'neural' as const, note: '+0.200 nats worse than smoothed bigram' },
  { predictor: 'Medium GPT @ 150 steps (2M)', ce: 2.3496, bpb: '3.3897', kind: 'neural' as const, note: '+0.050 nats worse than smoothed bigram' },
  { predictor: 'Laplace bigram (α=0.1) from train_100k', ce: 2.3186, bpb: '3.3450', kind: 'stat' as const, note: '1-step Markov table (context = 1 byte)' },
  { predictor: 'Laplace bigram (α=0.1) from train_500k', ce: 2.3165, bpb: '3.3420', kind: 'stat' as const, note: '1-step Markov table (context = 1 byte)' },
  { predictor: 'Large GPT @ 150 steps (2M)', ce: 2.3117, bpb: '3.3351', kind: 'neural' as const, note: 'Just crossing 1-step bigram parity' },
  { predictor: 'Large GPT @ 150 steps (100K)', ce: 2.3097, bpb: '3.3321', kind: 'best' as const, note: '−0.0089 nats below train_100k bigram' },
  { predictor: 'Laplace bigram (α=0.1) from train_2M', ce: 2.2998, bpb: '3.3180', kind: 'stat' as const, note: 'Best simple Markov baseline tested' },
  { predictor: 'val_100k intrinsic bigram H(Xₜ | Xₜ₋₁)', ce: 2.2675, bpb: '3.2713', kind: 'floor' as const, note: 'In-sample 1-step conditional entropy floor' },
];

export const HARDWARE_TABLE = [
  {
    model: 'Small',
    cpuTime: '746.56 s',
    gpuTime: '35.22 s',
    speedup: '21.20×',
    tokPerSec: '53,100',
    gflops: '147.4',
    cpuLoss: '2.4892 / 2.4945 / 2.4887',
    gpuLoss: '2.5035 / 2.5090 / 2.5000',
  },
  {
    model: 'Medium',
    cpuTime: '1,729.30 s',
    gpuTime: '261.58 s',
    speedup: '6.61×',
    tokPerSec: '7,198',
    gflops: '142.1',
    cpuLoss: '2.3382 / 2.3527 / 2.3429',
    gpuLoss: '2.3507 / 2.3576 / 2.3496',
  },
  {
    model: 'Large',
    cpuTime: '3,223.21 s',
    gpuTime: '782.76 s',
    speedup: '4.12×',
    tokPerSec: '2,355',
    gflops: '153.2',
    cpuLoss: '2.3196 / 2.3466 / 2.3265',
    gpuLoss: '2.3097 / 2.3310 / 2.3117',
  },
  {
    model: 'Total',
    cpuTime: '5,699.07 s (94.98 min)',
    gpuTime: '1,079.56 s (17.99 min)',
    speedup: '5.28×',
    tokPerSec: '—',
    gflops: '—',
    cpuLoss: 'Best: 2.3196 (Large@100K)',
    gpuLoss: 'Best: 2.3097 (Large@100K)',
    isTotal: true,
  },
];

export const HYPOTHESES_TABLE = [
  {
    id: 'H1',
    hypothesis: 'Larger models achieve lower validation loss',
    verdict: 'Supported' as const,
    evidence:
      'Strictly monotonic (Large < Medium < Small) at every volume (100K: Δ = 0.1938; 500K: Δ = 0.1780; 2M: Δ = 0.1883 nats). Two-way ANOVA Model effect: 99.40% variance (F = 1,428.66, p = 1.95×10⁻⁶). Joint OLS: α_N = 0.02528 ± 0.00225 (p = 2.95×10⁻⁵).',
  },
  {
    id: 'H2',
    hypothesis: 'More training data reduces validation loss',
    verdict: 'Budget-Limited / Inconclusive' as const,
    evidence:
      'Joint OLS α_D = 0.000032 ± 0.002388 (t = −0.013, p = 0.990); Volume explains only 0.46% of variance. At 614.4K processed tokens, 100K and 2M differ by only 0.0011–0.0035 nats, and 500K sits slightly higher due to prefix distribution shift.',
  },
  {
    id: 'H3',
    hypothesis: 'Larger models benefit from sufficient training data',
    verdict: 'Partially Supported' as const,
    evidence:
      'Large achieves the lowest loss overall (2.3097), and is the only architecture crossing bigram parity with a steep step-100→150 slope (0.0431 nats at 2M vs. 0.0174 for Medium). However, under 150 steps even Large @ 100K shows negligible overfitting (gen gap +0.0075), so the data-limited regime has not yet been reached.',
  },
  {
    id: 'H4',
    hypothesis: 'Improvements diminish as compute increases',
    verdict: 'Supported' as const,
    evidence:
      'Across models at 2M, Small→Medium (7.11× FLOPs) gains 0.0531 nats/doubling vs. 0.0220 nats/doubling for Medium→Large (3.30× FLOPs)—a 2.41× efficiency decline (2.26× at 100K, 3.46× at 500K). Within runs, step 0→50 delivers 86.9%–95.9% of total gain vs. 0.4%–1.5% in step 100→150.',
  },
];

export const ANOMALY_FORENSICS_TABLE = [
  { metric: 'Uppercase ASCII (A–Z)', val: '2.60%', t100: '2.51%', seg: '2.25%', t500: '2.30%', t2m: '2.69%' },
  { metric: "Space (' ', byte 32)", val: '19.24%', t100: '18.81%', seg: '18.68%', t500: '18.71%', t2m: '18.94%' },
  { metric: 'Quotes (", \')', val: '0.69%', t100: '0.67%', seg: '0.48%', t500: '0.52%', t2m: '0.68%' },
  { metric: "Period ('.', byte 46)", val: '1.71%', t100: '1.62%', seg: '1.57%', t500: '1.58%', t2m: '1.86%' },
  { metric: "Byte 'e' (101)", val: '0.0920', t100: '0.0966', seg: '—', t500: '0.0997', t2m: '0.0970' },
  { metric: "Byte 'y' (121)", val: '0.0261', t100: '0.0201', seg: '—', t500: '0.0193', t2m: '0.0216' },
  { metric: "Byte 'm' (109)", val: '0.0238', t100: '0.0187', seg: '—', t500: '0.0178', t2m: '0.0188' },
  { metric: 'TV(val_100k, split)', val: '0.00000', t100: '0.02918', seg: '—', t500: '0.03805', t2m: '0.03229', highlight: true },
];

export const ROADMAP_TABLE = [
  {
    priority: '1',
    experiment: 'Long-Horizon Data Separation',
    modification: 'steps = 1,500 (6.14M tok/run; 61× epochs on 100K, 3.1× on 2M) with story-shuffled splits & fixed validation batch order',
    payoff: 'Separates H2 & H3 decisively: Large @ 100K should sharply overfit while Large @ 2M pushes well below 1.5–1.8 nats',
    runtime: '~3.0 hr (full 3×3) or ~40 min (Small+Medium)',
  },
  {
    priority: '2',
    experiment: 'Chinchilla-Scaled Small (D=20N)',
    modification: 'Small on 9.25M tokens (2,260 steps)',
    payoff: 'Tests whether a fully trained 463K model beats under-trained Large (2.31 nats) at lower total FLOPs',
    runtime: '~3.0 min (Small @ ~53K tok/s)',
  },
  {
    priority: '3',
    experiment: 'Deterministic Eval + 3 Seeds',
    modification: 'Pre-indexed non-overlapping val_100k sweep; seeds {42, 123, 2026}',
    payoff: 'Eliminates eval jitter and yields error bars for 100K vs. 500K vs. 2M',
    runtime: '~54 min (3× grid @ 150 steps)',
  },
  {
    priority: '4',
    experiment: 'Model-Scaled Learning Rate',
    modification: 'Sweep η_max ∈ {3e−4, 5e−4, 1e−3, 2e−3} (or μP-style scaling)',
    payoff: 'Prevents larger models from being LR-under-optimized relative to Small',
    runtime: '~25 min (Medium+Large sweep)',
  },
  {
    priority: '5',
    experiment: 'Tokenization & ASCII Ablation',
    modification: 'Byte-level (vocab=259) vs. BPE (vocab=4,096) and NFKC/ASCII normalization',
    payoff: 'Eliminates 0.35%–0.61% non-ASCII mismatch and compresses effective sequence horizon by ~3.5×',
    runtime: '~18 min (matches current grid)',
  },
];

export const REFERENCES = [
  'Eldan, R., & Li, Y. (2023). TinyStories: How Small Can Language Models Be and Still Speak Coherent English? arXiv:2305.07759.',
  'Hendrycks, D., & Gimpel, K. (2016). Gaussian Error Linear Units (GELUs). arXiv:1606.08415.',
  'Hoffmann, J., Borgeaud, S., Mensch, A., et al. (2022). Training Compute-Optimal Large Language Models. arXiv:2203.15556.',
  'Kaplan, J., McCandlish, S., Henighan, T., et al. (2020). Scaling Laws for Neural Language Models. arXiv:2001.08361.',
  'Loshchilov, I., & Hutter, F. (2019). Decoupled Weight Decay Regularization. International Conference on Learning Representations (ICLR).',
  'Radford, A., Wu, J., Child, R., Luan, D., Amodei, D., & Sutskever, I. (2019). Language Models are Unsupervised Multitask Learners. OpenAI Technical Report.',
  'Vaswani, A., Shazeer, N., Parmar, N., et al. (2017). Attention Is All You Need. Advances in Neural Information Processing Systems (NeurIPS).',
  'Xiong, R., Yang, Y., He, D., et al. (2020). On Layer Normalization in the Transformer Architecture. International Conference on Machine Learning (ICML).',
];

export const REPRO_COMMAND = `# Re-prepare datasets, inspect GPU/cache status, execute 3x3 GPU scaling run, and rebuild reports
.venv\\Scripts\\python.exe cli.py status
.venv\\Scripts\\python.exe cli.py prepare
.venv\\Scripts\\python.exe cli.py run --device cuda --steps 150 --report
.venv\\Scripts\\python.exe cli.py report --open`;

export interface CodeModuleExcerpt {
  file: string;
  role: string;
  lines: string;
  code: string;
}

export const CODE_MODULES: CodeModuleExcerpt[] = [
  {
    file: 'model.py',
    role: 'Pre-LN GPTModel (weight-tied lm_head, causal SDPA, 3 scaling tiers)',
    lines: 'GPTBlock, GPTModel & MODEL_CONFIGS',
    code: `class GPTBlock(nn.Module):
    def __init__(self, config):
        super().__init__()
        self.ln1 = nn.LayerNorm(config.embed_dim)
        self.attention = CausalSelfAttention(config)
        self.ln2 = nn.LayerNorm(config.embed_dim)
        self.ffn = FeedForward(config)

    def forward(self, x):
        x = x + self.attention(self.ln1(x))   # Pre-LN + Residual
        x = x + self.ffn(self.ln2(x))         # Pre-LN + Residual
        return x

MODEL_CONFIGS = {
    "Small":  GPTConfig(embed_dim=128, num_layers=2, num_heads=4),  # 462,720 params
    "Medium": GPTConfig(embed_dim=256, num_layers=4, num_heads=4),  # 3,291,392 params
    "Large":  GPTConfig(embed_dim=384, num_layers=6, num_heads=8),  # 10,845,312 params
}`,
  },
  {
    file: 'data.py',
    role: 'TinyStories UTF-8 byte-level + EOS streaming & nested prefix caching',
    lines: 'encode_text & prepare_datasets',
    code: `EOS_TOKEN = 256
DATA_VOLUMES = [100_000, 500_000, 2_000_000]
VAL_TOKENS = 100_000

def encode_text(text: str) -> list[int]:
    """Byte-level UTF-8 encoding (0-255) followed by EOS token (256)."""
    return list(text.encode("utf-8")) + [EOS_TOKEN]

# Smaller splits are nested prefixes of train_2000000.pt
for vol in DATA_VOLUMES:
    subset = full_train[:vol].clone()
    torch.save(subset, vol_path)`,
  },
  {
    file: 'train.py',
    role: 'GPU-resident batching, cosine LR schedule, 6ND FLOPs accounting',
    lines: 'get_batch, get_lr & run_experiment',
    code: `def get_batch(data: torch.Tensor, batch_size: int, context_length: int, device: str):
    max_idx = len(data) - context_length - 1
    ix = torch.randint(0, max_idx, (batch_size,), device=data.device)
    offsets = torch.arange(context_length, device=data.device)
    x = data[ix.unsqueeze(1) + offsets]
    y = data[ix.unsqueeze(1) + offsets + 1]
    if x.device.type != device.split(":")[0]:
        x = x.to(device, non_blocking=True)
        y = y.to(device, non_blocking=True)
    return x, y

tokens_per_step = cfg.batch_size * cfg.context_length   # 16 × 256 = 4,096
flops_per_step = 6 * n_params * tokens_per_step`,
  },
  {
    file: 'cli.py',
    role: 'Typer + Rich CLI orchestration (status, prepare, run, report)',
    lines: 'run & _render_report_terminal',
    code: `# .venv\\Scripts\\python.exe cli.py run --device cuda --steps 150 --report
app = typer.Typer(
    name="scaling-lab",
    help="TinyStories GPT Scaling Laws CLI — prepare data, run 3x3 scaling experiments, and build visual reports.",
)
# Tracks live Rich Progress bars, incremental JSON persistence, VRAM hygiene,
# and automated dashboard/HTML/Markdown generation after completion.`,
  },
  {
    file: 'report.py',
    role: 'Automated Matplotlib dashboard, training dynamics & HTML/MD reports',
    lines: 'compute_analysis & generate_all_reports',
    code: `# Computes H1–H4 verdicts directly from results/scaling_results.json
# Exports:
#   - scaling_dashboard.png  (4-panel Executive Dashboard)
#   - training_dynamics.png  (1×3 post-init trajectories)
#   - report.html            (self-contained base64 report)
#   - REPORT.md              (concise Markdown summary)`,
  },
];

export interface AppendixCheckpoint {
  model: 'Small' | 'Medium' | 'Large';
  volumeLabel: '100K' | '500K' | '2M';
  volumeFormatted: string;
  step: number;
  flopsLabel: string;
  trainLoss: string;
  valLoss: string;
}

function formatFlopsT(flops: number): string {
  if (flops === 0) return '0';
  return `${(flops / 1e12).toFixed(3)}T`;
}

export const APPENDIX_CHECKPOINTS: AppendixCheckpoint[] = SCALING_RUNS.flatMap((run) =>
  run.history.map((pt) => ({
    model: run.model,
    volumeLabel: run.volumeLabel,
    volumeFormatted: run.volume.toLocaleString('en-US'),
    step: pt.step,
    flopsLabel: formatFlopsT(pt.flops),
    trainLoss: pt.trainLoss !== undefined ? pt.trainLoss.toFixed(4) : '—',
    valLoss: pt.valLoss.toFixed(4),
  }))
);
