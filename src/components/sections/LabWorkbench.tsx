'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Sparkles } from 'lucide-react';

type LabModuleId = 'optimization' | 'geometry' | 'diffusion' | 'systems';

interface LabModuleMeta {
  id: LabModuleId;
  index: string;
  domain: string;
  title: string;
  formula: string;
  summary: string;
}

const LAB_MODULES: readonly LabModuleMeta[] = [
  {
    id: 'optimization',
    index: '01',
    domain: 'AI / ML & NUMERICAL OPT',
    title: 'Momentum Gradient Descent Manifold',
    formula: 'v_{t+1} = β v_t − η ∇L(θ_t)',
    summary:
      'Click any coordinate on the non-convex loss field to drop an optimizer trajectory. Tune learning rate and momentum to observe saddle escape vs. oscillation.',
  },
  {
    id: 'geometry',
    index: '02',
    domain: 'COMPUTATIONAL MATH & GEOMETRY',
    title: 'Centroidal Voronoi Tessellation (Lloyd)',
    formula: 'x_i ← ∫_{V_i} x ρ(x) dx / ∫_{V_i} ρ(x) dx',
    summary:
      'Click the Euclidean plane to inject generator seeds, then step Lloyd relaxation to watch polygonal partition cells converge toward uniform spatial variance.',
  },
  {
    id: 'diffusion',
    index: '03',
    domain: 'GRAPHICS, SHADERS & PDEs',
    title: '2D Discrete Laplacian Thermal Solver',
    formula: 'u^{n+1}_{i,j} = u^n_{i,j} + α Δt (∇² u^n_{i,j})',
    summary:
      'Finite-difference 5-point stencil integrating heat diffusion on a 44×26 nodal lattice. Click or drag across the domain to inject localized thermal impulses.',
  },
  {
    id: 'systems',
    index: '04',
    domain: 'SYSTEMS & RENDERING PIPELINE',
    title: 'Lock-Free SPSC Ring & Frame Queue',
    formula: 'occ(t) = (head − tail) mod N,  p99 ≤ τ_budget',
    summary:
      'Deterministic discrete-tick model of a single-producer/single-consumer command ring feeding a Vulkan indirect draw queue. Stress batching and worker cadence.',
  },
];

// Non-convex continuous test surface f(x, y) over [-2.4, 2.4] x [-1.8, 1.8]
function lossValue(x: number, y: number): number {
  const basin1 = 0.32 * ((x + 1.05) ** 2 + (y - 0.55) ** 2);
  const basin2 = 0.22 * ((x - 1.15) ** 2 + (y + 0.65) ** 2);
  const ripple = 0.48 * Math.sin(1.7 * x) * Math.cos(1.7 * y);
  const quartic = 0.045 * (x ** 4 + y ** 4);
  return 1.2 + Math.min(basin1, basin2 + 0.14) + ripple + quartic;
}

function lossGradient(x: number, y: number): [number, number] {
  const h = 0.002;
  const dx = (lossValue(x + h, y) - lossValue(x - h, y)) / (2 * h);
  const dy = (lossValue(x, y + h) - lossValue(x, y - h)) / (2 * h);
  return [dx, dy];
}

interface VoronoiSite {
  x: number;
  y: number;
}

const DEFAULT_VORONOI_SITES: VoronoiSite[] = [
  { x: 0.18, y: 0.24 },
  { x: 0.44, y: 0.19 },
  { x: 0.76, y: 0.26 },
  { x: 0.27, y: 0.56 },
  { x: 0.54, y: 0.51 },
  { x: 0.83, y: 0.58 },
  { x: 0.19, y: 0.83 },
  { x: 0.49, y: 0.81 },
  { x: 0.78, y: 0.84 },
];

const DIFF_COLS = 44;
const DIFF_ROWS = 26;

function buildInitialDiffusionGrid(): Float32Array {
  const grid = new Float32Array(DIFF_COLS * DIFF_ROWS);
  const cy = Math.floor(DIFF_ROWS / 2);
  const c1x = Math.floor(DIFF_COLS * 0.34);
  const c2x = Math.floor(DIFF_COLS * 0.68);
  for (let r = 0; r < DIFF_ROWS; r++) {
    for (let c = 0; c < DIFF_COLS; c++) {
      const d1 = (c - c1x) ** 2 + (r - cy + 2) ** 2;
      const d2 = (c - c2x) ** 2 + (r - cy - 2) ** 2;
      grid[r * DIFF_COLS + c] =
        0.92 * Math.exp(-d1 / 14) + 0.68 * Math.exp(-d2 / 18);
    }
  }
  return grid;
}

export function LabWorkbench() {
  const [activeModule, setActiveModule] = useState<LabModuleId>('optimization');
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [isInView, setIsInView] = useState<boolean>(true);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  // Module 01: Gradient Descent state
  const [learningRate, setLearningRate] = useState<number>(0.08);
  const [momentum, setMomentum] = useState<number>(0.72);
  const gdStateRef = useRef<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    trail: Array<[number, number]>;
    step: number;
  }>({
    x: -1.85,
    y: -1.15,
    vx: 0,
    vy: 0,
    trail: [[-1.85, -1.15]],
    step: 0,
  });
  const [gdTelemetry, setGdTelemetry] = useState<{
    x: number;
    y: number;
    loss: number;
    gradNorm: number;
    step: number;
  }>({
    x: -1.85,
    y: -1.15,
    loss: lossValue(-1.85, -1.15),
    gradNorm: Math.hypot(...lossGradient(-1.85, -1.15)),
    step: 0,
  });

  // Module 02: Voronoi state
  const voronoiSitesRef = useRef<VoronoiSite[]>(
    DEFAULT_VORONOI_SITES.map((s) => ({ ...s }))
  );
  const [voronoiStats, setVoronoiStats] = useState<{
    sites: number;
    iterations: number;
    meanRadius: number;
  }>({
    sites: DEFAULT_VORONOI_SITES.length,
    iterations: 0,
    meanRadius: 0.162,
  });

  // Module 03: Thermal diffusion state
  const [diffusivity, setDiffusivity] = useState<number>(0.18);
  const diffGridRef = useRef<Float32Array>(buildInitialDiffusionGrid());
  const diffBufferRef = useRef<Float32Array>(new Float32Array(DIFF_COLS * DIFF_ROWS));
  const pointerDownRef = useRef<boolean>(false);
  const [diffStats, setDiffStats] = useState<{
    peak: number;
    mean: number;
    steps: number;
  }>({ peak: 0.94, mean: 0.11, steps: 0 });

  // Module 04: Lock-Free Ring & Vulkan Queue state
  const [producerRate, setProducerRate] = useState<number>(6);
  const [consumerDrain, setConsumerDrain] = useState<number>(5);
  const RING_CAP = 32;
  const ringRef = useRef<{
    head: number;
    tail: number;
    slots: Float32Array;
    dropped: number;
    dispatched: number;
    tick: number;
  }>({
    head: 8,
    tail: 0,
    slots: new Float32Array(RING_CAP).fill(0.45),
    dropped: 0,
    dispatched: 0,
    tick: 0,
  });
  const [ringStats, setRingStats] = useState<{
    occupancy: number;
    dispatched: number;
    dropped: number;
    frameLatencyMs: number;
  }>({
    occupancy: 8,
    dispatched: 0,
    dropped: 0,
    frameLatencyMs: 1.42,
  });

  const rootRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const contourCacheRef = useRef<HTMLCanvasElement | null>(null);

  const currentMeta = useMemo(
    () => LAB_MODULES.find((m) => m.id === activeModule) ?? LAB_MODULES[0],
    [activeModule]
  );

  // Detect reduced motion preference
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) setIsRunning(false);
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  // Pause simulation when offscreen
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setIsInView(entry.isIntersecting);
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Build static contour backdrop for optimization module once
  const getContourCanvas = useCallback((w: number, h: number): HTMLCanvasElement => {
    const cached = contourCacheRef.current;
    if (cached && cached.width === w && cached.height === h) return cached;

    const off = document.createElement('canvas');
    off.width = w;
    off.height = h;
    const octx = off.getContext('2d');
    if (!octx) return off;

    const img = octx.createImageData(w, h);
    const data = img.data;
    for (let py = 0; py < h; py++) {
      const y = ((py / h) - 0.5) * 3.6;
      for (let px = 0; px < w; px++) {
        const x = ((px / w) - 0.5) * 4.8;
        const val = lossValue(x, y);
        const t = Math.max(0, Math.min(1, (val - 0.55) / 2.6));
        // Iso-contour line detection
        const phase = (val * 5.2) % 1;
        const contour = phase < 0.065 || phase > 0.935 ? 1 : 0;

        const r = Math.round(7 + (1 - t) * 28 + contour * 64);
        const g = Math.round(8 + (1 - t) * 21 + contour * 49);
        const b = Math.round(10 + (1 - t) * 9 + contour * 22);

        const idx = (py * w + px) * 4;
        data[idx] = r;
        data[idx + 1] = g;
        data[idx + 2] = b;
        data[idx + 3] = 255;
      }
    }
    octx.putImageData(img, 0, 0);

    // Subtle coordinate grid overlay
    octx.strokeStyle = 'rgba(243, 239, 230, 0.045)';
    octx.lineWidth = 1;
    for (let i = 1; i < 6; i++) {
      const gx = (w / 6) * i;
      octx.beginPath();
      octx.moveTo(gx, 0);
      octx.lineTo(gx, h);
      octx.stroke();
    }
    for (let j = 1; j < 4; j++) {
      const gy = (h / 4) * j;
      octx.beginPath();
      octx.moveTo(0, gy);
      octx.lineTo(w, gy);
      octx.stroke();
    }

    contourCacheRef.current = off;
    return off;
  }, []);

  // Step helpers for single-frame advance or reset
  const stepOptimization = useCallback(() => {
    const st = gdStateRef.current;
    const [gx, gy] = lossGradient(st.x, st.y);
    const norm = Math.hypot(gx, gy);
    if (norm < 0.008 && Math.hypot(st.vx, st.vy) < 0.004) return;

    st.vx = momentum * st.vx - learningRate * gx;
    st.vy = momentum * st.vy - learningRate * gy;
    st.x = Math.max(-2.35, Math.min(2.35, st.x + st.vx));
    st.y = Math.max(-1.75, Math.min(1.75, st.y + st.vy));
    st.step += 1;
    st.trail.push([st.x, st.y]);
    if (st.trail.length > 140) st.trail.shift();

    setGdTelemetry({
      x: st.x,
      y: st.y,
      loss: lossValue(st.x, st.y),
      gradNorm: norm,
      step: st.step,
    });
  }, [learningRate, momentum]);

  const stepVoronoi = useCallback(() => {
    const sites = voronoiSitesRef.current;
    if (sites.length === 0) return;

    const sw = 80;
    const sh = 50;
    const sumX = new Float64Array(sites.length);
    const sumY = new Float64Array(sites.length);
    const counts = new Float64Array(sites.length);
    let distSum = 0;

    for (let py = 0; py < sh; py++) {
      const ny = (py + 0.5) / sh;
      for (let px = 0; px < sw; px++) {
        const nx = (px + 0.5) / sw;
        let best = 0;
        let bestD2 = Infinity;
        for (let k = 0; k < sites.length; k++) {
          const s = sites[k];
          if (!s) continue;
          const dx = nx - s.x;
          const dy = ny - s.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < bestD2) {
            bestD2 = d2;
            best = k;
          }
        }
        sumX[best] = (sumX[best] ?? 0) + nx;
        sumY[best] = (sumY[best] ?? 0) + ny;
        counts[best] = (counts[best] ?? 0) + 1;
        distSum += Math.sqrt(bestD2);
      }
    }

    for (let k = 0; k < sites.length; k++) {
      const cnt = counts[k] ?? 0;
      const s = sites[k];
      if (cnt > 0 && s) {
        const cx = (sumX[k] ?? s.x) / cnt;
        const cy = (sumY[k] ?? s.y) / cnt;
        s.x += (cx - s.x) * 0.25;
        s.y += (cy - s.y) * 0.25;
      }
    }

    setVoronoiStats((prev) => ({
      sites: sites.length,
      iterations: prev.iterations + 1,
      meanRadius: distSum / (sw * sh),
    }));
  }, []);

  const stepDiffusion = useCallback(() => {
    const curr = diffGridRef.current;
    const next = diffBufferRef.current;
    const alpha = Math.min(0.24, Math.max(0.02, diffusivity));
    let peak = 0;
    let sum = 0;

    for (let r = 0; r < DIFF_ROWS; r++) {
      const rUp = Math.max(0, r - 1);
      const rDn = Math.min(DIFF_ROWS - 1, r + 1);
      for (let c = 0; c < DIFF_COLS; c++) {
        const cLt = Math.max(0, c - 1);
        const cRt = Math.min(DIFF_COLS - 1, c + 1);
        const idx = r * DIFF_COLS + c;
        const center = curr[idx] ?? 0;
        const laplacian =
          (curr[rUp * DIFF_COLS + c] ?? 0) +
          (curr[rDn * DIFF_COLS + c] ?? 0) +
          (curr[r * DIFF_COLS + cLt] ?? 0) +
          (curr[r * DIFF_COLS + cRt] ?? 0) -
          4 * center;
        const updated = Math.max(0, Math.min(1.5, (center + alpha * laplacian) * 0.9965));
        next[idx] = updated;
        if (updated > peak) peak = updated;
        sum += updated;
      }
    }

    curr.set(next);
    setDiffStats((prev) => ({
      peak,
      mean: sum / (DIFF_COLS * DIFF_ROWS),
      steps: prev.steps + 1,
    }));
  }, [diffusivity]);

  const stepRingBuffer = useCallback(() => {
    const r = ringRef.current;
    r.tick += 1;

    // Enqueue commands
    const enqueueCount = producerRate + (r.tick % 4 === 0 ? 1 : 0);
    for (let i = 0; i < enqueueCount; i++) {
      const occ = (r.head - r.tail + RING_CAP) % RING_CAP;
      if (occ >= RING_CAP - 1) {
        r.dropped += 1;
      } else {
        r.slots[r.head % RING_CAP] = 0.55 + 0.45 * Math.sin((r.tick + i) * 0.7);
        r.head = (r.head + 1) % RING_CAP;
      }
    }

    // Drain to Vulkan draw queue
    for (let j = 0; j < consumerDrain; j++) {
      if (r.tail === r.head) break;
      r.slots[r.tail % RING_CAP] = 0;
      r.tail = (r.tail + 1) % RING_CAP;
      r.dispatched += 1;
    }

    const occupancy = (r.head - r.tail + RING_CAP) % RING_CAP;
    const latency = 0.78 + (occupancy / RING_CAP) * 2.4 + (r.dropped > 0 ? 0.65 : 0);
    setRingStats({
      occupancy,
      dispatched: r.dispatched,
      dropped: r.dropped,
      frameLatencyMs: Number(latency.toFixed(2)),
    });
  }, [consumerDrain, producerRate]);

  // Draw active simulation onto canvas
  const drawFrame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    if (activeModule === 'optimization') {
      const backdrop = getContourCanvas(w, h);
      ctx.drawImage(backdrop, 0, 0);

      const st = gdStateRef.current;
      const toPx = (x: number, y: number): [number, number] => [
        ((x + 2.4) / 4.8) * w,
        ((y + 1.8) / 3.6) * h,
      ];

      // Draw trajectory path
      if (st.trail.length > 1) {
        ctx.beginPath();
        st.trail.forEach((pt, idx) => {
          const [px, py] = toPx(pt[0], pt[1]);
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.strokeStyle = '#D8AF5A';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Trail sample nodes
        st.trail.forEach((pt, idx) => {
          if (idx % 3 !== 0) return;
          const [px, py] = toPx(pt[0], pt[1]);
          ctx.fillStyle = 'rgba(216, 175, 90, 0.58)';
          ctx.beginPath();
          ctx.arc(px, py, 2, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // Draw minima markers
      const minima: Array<[number, number, string]> = [
        [-1.05, 0.55, 'GLOBAL MIN'],
        [1.15, -0.65, 'LOCAL BASIN'],
      ];
      minima.forEach(([mx, my, label]) => {
        const [px, py] = toPx(mx, my);
        ctx.strokeStyle = 'rgba(243, 239, 230, 0.35)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(px - 6, py);
        ctx.lineTo(px + 6, py);
        ctx.moveTo(px, py - 6);
        ctx.lineTo(px, py + 6);
        ctx.stroke();

        ctx.fillStyle = 'rgba(180, 174, 163, 0.78)';
        ctx.font = '10px monospace';
        ctx.fillText(label, px + 8, py + 3);
      });

      // Draw current optimizer particle
      const [cx, cy] = toPx(st.x, st.y);
      ctx.fillStyle = 'rgba(216, 175, 90, 0.24)';
      ctx.beginPath();
      ctx.arc(cx, cy, 11, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#F3EFE6';
      ctx.strokeStyle = '#D8AF5A';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (activeModule === 'geometry') {
      const sites = voronoiSitesRef.current;
      // Low-res Voronoi cell rasterization
      const cellW = 140;
      const cellH = 84;
      const off = document.createElement('canvas');
      off.width = cellW;
      off.height = cellH;
      const octx = off.getContext('2d');
      if (octx && sites.length > 0) {
        const img = octx.createImageData(cellW, cellH);
        const data = img.data;
        const owner = new Int16Array(cellW * cellH);

        for (let py = 0; py < cellH; py++) {
          const ny = py / cellH;
          for (let px = 0; px < cellW; px++) {
            const nx = px / cellW;
            let best = 0;
            let bestD2 = Infinity;
            for (let k = 0; k < sites.length; k++) {
              const s = sites[k];
              if (!s) continue;
              const d2 = (nx - s.x) ** 2 + (ny - s.y) ** 2;
              if (d2 < bestD2) {
                bestD2 = d2;
                best = k;
              }
            }
            owner[py * cellW + px] = best;
          }
        }

        for (let py = 0; py < cellH; py++) {
          for (let px = 0; px < cellW; px++) {
            const id = owner[py * cellW + px] ?? 0;
            const right = px + 1 < cellW ? (owner[py * cellW + px + 1] ?? id) : id;
            const down = py + 1 < cellH ? (owner[(py + 1) * cellW + px] ?? id) : id;
            const isEdge = id !== right || id !== down;

            const shade = (id % 5) * 4;
            const idx = (py * cellW + px) * 4;
            if (isEdge) {
              data[idx] = 216;
              data[idx + 1] = 175;
              data[idx + 2] = 90;
              data[idx + 3] = 185;
            } else {
              data[idx] = 10 + shade;
              data[idx + 1] = 11 + shade;
              data[idx + 2] = 14 + shade;
              data[idx + 3] = 255;
            }
          }
        }
        octx.putImageData(img, 0, 0);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(off, 0, 0, w, h);
        ctx.imageSmoothingEnabled = true;
      }

      // Draw Delaunay-like neighbor chords & generator nodes
      ctx.strokeStyle = 'rgba(243, 239, 230, 0.08)';
      ctx.lineWidth = 1;
      for (let i = 0; i < sites.length; i++) {
        for (let j = i + 1; j < sites.length; j++) {
          const a = sites[i];
          const b = sites[j];
          if (!a || !b) continue;
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 0.34) {
            ctx.beginPath();
            ctx.moveTo(a.x * w, a.y * h);
            ctx.lineTo(b.x * w, b.y * h);
            ctx.stroke();
          }
        }
      }

      sites.forEach((s, i) => {
        const sx = s.x * w;
        const sy = s.y * h;
        ctx.fillStyle = '#F3EFE6';
        ctx.strokeStyle = '#D8AF5A';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(sx, sy, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = 'rgba(180, 174, 163, 0.85)';
        ctx.font = '10px monospace';
        ctx.fillText(`S${i}`, sx + 7, sy + 3);
      });
    } else if (activeModule === 'diffusion') {
      const grid = diffGridRef.current;
      const cw = w / DIFF_COLS;
      const ch = h / DIFF_ROWS;

      ctx.fillStyle = '#07080A';
      ctx.fillRect(0, 0, w, h);

      for (let r = 0; r < DIFF_ROWS; r++) {
        for (let c = 0; c < DIFF_COLS; c++) {
          const u = Math.max(0, Math.min(1, grid[r * DIFF_COLS + c] ?? 0));
          const x = c * cw;
          const y = r * ch;

          // Thermal field u -> Obsidian (#0A0B0E) -> Bronze (#8C6A27) -> Gilded Amber (#D8AF5A) -> Incandescent Bone (#FFF7E2)
          const rr = Math.round(10 + u * 212 + (u > 0.7 ? (u - 0.7) * 110 : 0));
          const gg = Math.round(11 + u * 165 + (u > 0.7 ? (u - 0.7) * 235 : 0));
          const bb = Math.round(14 + u * 74 + (u > 0.7 ? (u - 0.7) * 450 : 0));

          ctx.fillStyle = `rgb(${Math.min(255, rr)}, ${Math.min(247, gg)}, ${Math.min(226, bb)})`;
          ctx.fillRect(x + 0.5, y + 0.5, cw - 1, ch - 1);
        }
      }
    } else if (activeModule === 'systems') {
      const r = ringRef.current;
      ctx.fillStyle = '#07080A';
      ctx.fillRect(0, 0, w, h);

      // Subtle schematic grid
      ctx.strokeStyle = 'rgba(243, 239, 230, 0.04)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 32) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }

      // Draw circular ring visualization on left & bar telemetry on right
      const cx = w * 0.34;
      const cy = h * 0.52;
      const outerR = Math.min(w * 0.25, h * 0.38);
      const innerR = outerR * 0.62;

      for (let i = 0; i < RING_CAP; i++) {
        const a0 = (i / RING_CAP) * Math.PI * 2 - Math.PI / 2;
        const a1 = ((i + 0.82) / RING_CAP) * Math.PI * 2 - Math.PI / 2;
        const val = r.slots[i] ?? 0;

        ctx.beginPath();
        ctx.arc(cx, cy, outerR, a0, a1);
        ctx.arc(cx, cy, innerR, a1, a0, true);
        ctx.closePath();

        if (val > 0.05) {
          ctx.fillStyle = 'rgba(216, 175, 90, 0.86)';
        } else {
          ctx.fillStyle = '#13161C';
        }
        ctx.fill();
        ctx.strokeStyle = 'rgba(243, 239, 230, 0.1)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Head / Tail pointers
      const drawPtr = (slotIdx: number, color: string, label: string, radiusMult: number) => {
        const ang = ((slotIdx + 0.4) / RING_CAP) * Math.PI * 2 - Math.PI / 2;
        const px = cx + Math.cos(ang) * (outerR * radiusMult);
        const py = cy + Math.sin(ang) * (outerR * radiusMult);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(px, py, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = '10px monospace';
        ctx.fillText(label, px + 6, py + 3);
      };

      drawPtr(r.head, '#D8AF5A', 'HEAD', 1.15);
      drawPtr(r.tail, '#F3EFE6', 'TAIL', 0.45);

      // Center occupancy readout
      const occ = (r.head - r.tail + RING_CAP) % RING_CAP;
      ctx.fillStyle = '#F3EFE6';
      ctx.font = 'bold 20px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${occ}/${RING_CAP}`, cx, cy + 4);
      ctx.fillStyle = '#767067';
      ctx.font = '10px monospace';
      ctx.fillText('RING SLOTS', cx, cy + 19);
      ctx.textAlign = 'left';

      // Pipeline stage boxes on right half
      const stages = [
        { title: 'PRODUCER THREAD', metric: `+${producerRate} cmd/tick`, active: true },
        { title: 'ATOMIC CAS FENCE', metric: 'memory_order_acq_rel', active: occ > 0 },
        { title: 'INDIRECT DRAW QUEUE', metric: `-${consumerDrain} draw/tick`, active: occ > 0 },
        { title: 'DROP GUARD', metric: `${r.dropped} overflows`, active: r.dropped > 0 },
      ];
      const bx = w * 0.63;
      const bw = w * 0.31;
      const bh = 44;
      stages.forEach((st, idx) => {
        const by = 42 + idx * 58;
        ctx.fillStyle = '#0D0F13';
        ctx.fillRect(bx, by, bw, bh);
        ctx.strokeStyle = st.active ? 'rgba(216, 175, 90, 0.45)' : 'rgba(243, 239, 230, 0.09)';
        ctx.lineWidth = 1;
        ctx.strokeRect(bx, by, bw, bh);

        ctx.fillStyle = '#767067';
        ctx.font = '9px monospace';
        ctx.fillText(st.title, bx + 10, by + 16);

        ctx.fillStyle = '#F3EFE6';
        ctx.font = '11px monospace';
        ctx.fillText(st.metric, bx + 10, by + 33);
      });
    }
  }, [activeModule, consumerDrain, getContourCanvas, producerRate]);

  // Animation loop
  useEffect(() => {
    drawFrame();
    if (!isRunning || !isInView || reducedMotion) return;

    let rafId = 0;
    let lastTick = 0;
    const intervalMs = activeModule === 'systems' ? 240 : activeModule === 'geometry' ? 120 : 50;

    const loop = (now: number) => {
      if (!document.hidden && now - lastTick >= intervalMs) {
        lastTick = now;
        if (activeModule === 'optimization') stepOptimization();
        else if (activeModule === 'geometry') stepVoronoi();
        else if (activeModule === 'diffusion') stepDiffusion();
        else if (activeModule === 'systems') stepRingBuffer();
        drawFrame();
      }
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [
    activeModule,
    drawFrame,
    isInView,
    isRunning,
    reducedMotion,
    stepDiffusion,
    stepOptimization,
    stepRingBuffer,
    stepVoronoi,
  ]);

  // Pointer interaction on canvas
  const handleCanvasInteract = (e: React.PointerEvent<HTMLCanvasElement>, isClick: boolean) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const nx = Math.max(0.02, Math.min(0.98, (e.clientX - rect.left) / rect.width));
    const ny = Math.max(0.02, Math.min(0.98, (e.clientY - rect.top) / rect.height));

    if (activeModule === 'optimization' && isClick) {
      const x = (nx - 0.5) * 4.8;
      const y = (ny - 0.5) * 3.6;
      gdStateRef.current = {
        x,
        y,
        vx: 0,
        vy: 0,
        trail: [[x, y]],
        step: 0,
      };
      setGdTelemetry({
        x,
        y,
        loss: lossValue(x, y),
        gradNorm: Math.hypot(...lossGradient(x, y)),
        step: 0,
      });
      drawFrame();
    } else if (activeModule === 'geometry' && isClick) {
      if (voronoiSitesRef.current.length >= 24) {
        voronoiSitesRef.current.shift();
      }
      voronoiSitesRef.current.push({ x: nx, y: ny });
      setVoronoiStats((prev) => ({ ...prev, sites: voronoiSitesRef.current.length }));
      drawFrame();
    } else if (activeModule === 'diffusion') {
      const cc = Math.floor(nx * DIFF_COLS);
      const rr = Math.floor(ny * DIFF_ROWS);
      const grid = diffGridRef.current;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const r = rr + dr;
          const c = cc + dc;
          if (r >= 0 && r < DIFF_ROWS && c >= 0 && c < DIFF_COLS) {
            const falloff = Math.exp(-(dr * dr + dc * dc) / 2.2);
            const idx = r * DIFF_COLS + c;
            grid[idx] = Math.min(1.4, (grid[idx] ?? 0) + 0.65 * falloff);
          }
        }
      }
      drawFrame();
    }
  };

  const handleReset = () => {
    if (activeModule === 'optimization') {
      gdStateRef.current = {
        x: -1.85,
        y: -1.15,
        vx: 0,
        vy: 0,
        trail: [[-1.85, -1.15]],
        step: 0,
      };
      setGdTelemetry({
        x: -1.85,
        y: -1.15,
        loss: lossValue(-1.85, -1.15),
        gradNorm: Math.hypot(...lossGradient(-1.85, -1.15)),
        step: 0,
      });
    } else if (activeModule === 'geometry') {
      voronoiSitesRef.current = DEFAULT_VORONOI_SITES.map((s) => ({ ...s }));
      setVoronoiStats({ sites: DEFAULT_VORONOI_SITES.length, iterations: 0, meanRadius: 0.162 });
    } else if (activeModule === 'diffusion') {
      diffGridRef.current = buildInitialDiffusionGrid();
      setDiffStats({ peak: 0.94, mean: 0.11, steps: 0 });
    } else if (activeModule === 'systems') {
      ringRef.current = {
        head: 8,
        tail: 0,
        slots: new Float32Array(RING_CAP).fill(0.45),
        dropped: 0,
        dispatched: 0,
        tick: 0,
      };
      setRingStats({ occupancy: 8, dispatched: 0, dropped: 0, frameLatencyMs: 1.42 });
    }
    drawFrame();
  };

  const handleSingleStep = () => {
    if (activeModule === 'optimization') stepOptimization();
    else if (activeModule === 'geometry') stepVoronoi();
    else if (activeModule === 'diffusion') stepDiffusion();
    else if (activeModule === 'systems') stepRingBuffer();
    drawFrame();
  };

  return (
    <div
      ref={rootRef}
      className="border border-line bg-bg rounded-[3px] overflow-hidden"
    >
      {/* Top Instrument Selector Bar */}
      <div className="border-b border-line bg-surface/60 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Laboratory Computational Modules">
          {LAB_MODULES.map((mod) => {
            const active = mod.id === activeModule;
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveModule(mod.id)}
                className={`px-3 py-1.5 rounded-[2px] font-mono text-[11px] uppercase tracking-wider transition-colors border cursor-pointer ${
                  active
                    ? 'bg-accent/12 border-accent/55 text-accent font-semibold'
                    : 'bg-bg border-line text-fg-muted hover:text-fg hover:border-line-strong'
                }`}
              >
                <span className="opacity-60 mr-1.5">{mod.index}</span>
                {mod.id === 'optimization'
                  ? 'Optimization'
                  : mod.id === 'geometry'
                  ? 'Voronoi'
                  : mod.id === 'diffusion'
                  ? 'Laplacian PDE'
                  : 'Lock-Free Ring'}
              </button>
            );
          })}
        </div>

        {/* Simulation Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsRunning((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] border border-line bg-bg font-mono text-[11px] text-fg-soft hover:text-fg hover:border-line-strong transition-colors cursor-pointer"
          >
            {isRunning ? <Pause className="w-3 h-3 text-accent" /> : <Play className="w-3 h-3 text-accent" />}
            {isRunning ? 'Pause' : 'Run'}
          </button>
          <button
            type="button"
            onClick={handleSingleStep}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] border border-line bg-bg font-mono text-[11px] text-fg-soft hover:text-fg hover:border-line-strong transition-colors cursor-pointer"
          >
            <Sparkles className="w-3 h-3" />
            Step
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[2px] border border-line bg-bg font-mono text-[11px] text-fg-muted hover:text-fg hover:border-line-strong transition-colors cursor-pointer"
            aria-label="Reset current simulation"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        </div>
      </div>

      {/* Main Split Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Interactive Canvas Viewport */}
        <div className="lg:col-span-8 p-4 sm:p-5 border-b lg:border-b-0 lg:border-r border-line bg-[#050608]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted">
              {currentMeta.domain}
            </span>
            <span className="font-mono text-[11px] text-accent">
              {currentMeta.formula}
            </span>
          </div>

          <div className="relative aspect-[16/10] w-full border border-line rounded-[2px] overflow-hidden bg-bg">
            <canvas
              ref={canvasRef}
              width={640}
              height={400}
              onPointerDown={(e) => {
                pointerDownRef.current = true;
                handleCanvasInteract(e, true);
              }}
              onPointerMove={(e) => {
                if (pointerDownRef.current && activeModule === 'diffusion') {
                  handleCanvasInteract(e, false);
                }
              }}
              onPointerUp={() => {
                pointerDownRef.current = false;
              }}
              onPointerLeave={() => {
                pointerDownRef.current = false;
              }}
              aria-label={`${currentMeta.title} interactive simulation canvas`}
              className="w-full h-full block cursor-crosshair touch-none"
            />
          </div>
        </div>

        {/* Right: Equations, Parameter Controls & Live Telemetry */}
        <div className="lg:col-span-4 p-5 sm:p-6 flex flex-col justify-between bg-bg-2/70">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent mb-2">
              Instrument {currentMeta.index} / 04
            </div>
            <h3 className="font-display text-lg font-semibold text-fg leading-snug mb-2">
              {currentMeta.title}
            </h3>
            <p className="text-xs text-fg-soft leading-relaxed mb-5">
              {currentMeta.summary}
            </p>

            {/* Module-specific Parameter Sliders */}
            <div className="space-y-4 pt-4 border-t border-line">
              {activeModule === 'optimization' && (
                <>
                  <label className="block">
                    <div className="flex justify-between font-mono text-[11px] mb-1.5">
                      <span className="text-fg-muted">Learning Rate (η)</span>
                      <span className="text-fg">{learningRate.toFixed(2)}</span>
                    </div>
                    <input
                      type="range"
                      min={0.02}
                      max={0.22}
                      step={0.01}
                      value={learningRate}
                      onChange={(e) => setLearningRate(parseFloat(e.target.value))}
                      className="w-full accent-accent cursor-pointer"
                    />
                  </label>
                  <label className="block">
                    <div className="flex justify-between font-mono text-[11px] mb-1.5">
                      <span className="text-fg-muted">Momentum (β)</span>
                      <span className="text-fg">{momentum.toFixed(2)}</span>
                    </div>
                    <input
                      type="range"
                      min={0.0}
                      max={0.94}
                      step={0.02}
                      value={momentum}
                      onChange={(e) => setMomentum(parseFloat(e.target.value))}
                      className="w-full accent-accent cursor-pointer"
                    />
                  </label>
                </>
              )}

              {activeModule === 'geometry' && (
                <div className="space-y-2.5 text-xs text-fg-soft font-mono">
                  <div className="p-3 bg-bg border border-line rounded-[2px]">
                    Click inside the canvas to insert a Euclidean generator seed (up to 24 active sites).
                  </div>
                </div>
              )}

              {activeModule === 'diffusion' && (
                <label className="block">
                  <div className="flex justify-between font-mono text-[11px] mb-1.5">
                    <span className="text-fg-muted">Thermal Diffusivity (α Δt)</span>
                    <span className="text-fg">{diffusivity.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min={0.04}
                    max={0.24}
                    step={0.01}
                    value={diffusivity}
                    onChange={(e) => setDiffusivity(parseFloat(e.target.value))}
                    className="w-full accent-accent cursor-pointer"
                  />
                </label>
              )}

              {activeModule === 'systems' && (
                <>
                  <label className="block">
                    <div className="flex justify-between font-mono text-[11px] mb-1.5">
                      <span className="text-fg-muted">Producer Enqueue / Tick</span>
                      <span className="text-fg">{producerRate} cmds</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={10}
                      step={1}
                      value={producerRate}
                      onChange={(e) => setProducerRate(parseInt(e.target.value, 10))}
                      className="w-full accent-accent cursor-pointer"
                    />
                  </label>
                  <label className="block">
                    <div className="flex justify-between font-mono text-[11px] mb-1.5">
                      <span className="text-fg-muted">Consumer Drain / Tick</span>
                      <span className="text-fg">{consumerDrain} draws</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={10}
                      step={1}
                      value={consumerDrain}
                      onChange={(e) => setConsumerDrain(parseInt(e.target.value, 10))}
                      className="w-full accent-accent cursor-pointer"
                    />
                  </label>
                </>
              )}
            </div>
          </div>

          {/* Live Readout Telemetry */}
          <div className="mt-6 pt-4 border-t border-line">
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted mb-3">
              Solver State
            </div>
            {activeModule === 'optimization' && (
              <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
                <div className="bg-bg border border-line rounded-[2px] p-2.5">
                  <div className="text-[10px] text-fg-muted">LOSS L(θ)</div>
                  <div className="text-fg font-semibold mt-0.5">{gdTelemetry.loss.toFixed(4)}</div>
                </div>
                <div className="bg-bg border border-line rounded-[2px] p-2.5">
                  <div className="text-[10px] text-fg-muted">||∇L||</div>
                  <div className="text-accent font-semibold mt-0.5">{gdTelemetry.gradNorm.toFixed(3)}</div>
                </div>
                <div className="bg-bg border border-line rounded-[2px] p-2.5">
                  <div className="text-[10px] text-fg-muted">COORDS (x, y)</div>
                  <div className="text-fg-soft mt-0.5">
                    {gdTelemetry.x.toFixed(2)}, {gdTelemetry.y.toFixed(2)}
                  </div>
                </div>
                <div className="bg-bg border border-line rounded-[2px] p-2.5">
                  <div className="text-[10px] text-fg-muted">ITERATIONS</div>
                  <div className="text-fg-soft mt-0.5">{gdTelemetry.step}</div>
                </div>
              </div>
            )}

            {activeModule === 'geometry' && (
              <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
                <div className="bg-bg border border-line rounded-[2px] p-2.5">
                  <div className="text-[10px] text-fg-muted">ACTIVE SEEDS</div>
                  <div className="text-accent font-semibold mt-0.5">{voronoiStats.sites}</div>
                </div>
                <div className="bg-bg border border-line rounded-[2px] p-2.5">
                  <div className="text-[10px] text-fg-muted">LLOYD STEPS</div>
                  <div className="text-fg font-semibold mt-0.5">{voronoiStats.iterations}</div>
                </div>
                <div className="col-span-2 bg-bg border border-line rounded-[2px] p-2.5">
                  <div className="text-[10px] text-fg-muted">MEAN CELL RADIUS</div>
                  <div className="text-fg-soft mt-0.5">{voronoiStats.meanRadius.toFixed(4)} norm</div>
                </div>
              </div>
            )}

            {activeModule === 'diffusion' && (
              <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
                <div className="bg-bg border border-line rounded-[2px] p-2.5">
                  <div className="text-[10px] text-fg-muted">PEAK U_MAX</div>
                  <div className="text-accent font-semibold mt-0.5">{diffStats.peak.toFixed(3)}</div>
                </div>
                <div className="bg-bg border border-line rounded-[2px] p-2.5">
                  <div className="text-[10px] text-fg-muted">MEAN FIELD</div>
                  <div className="text-fg font-semibold mt-0.5">{diffStats.mean.toFixed(3)}</div>
                </div>
                <div className="col-span-2 bg-bg border border-line rounded-[2px] p-2.5">
                  <div className="text-[10px] text-fg-muted">STENCIL INTEGRATIONS</div>
                  <div className="text-fg-soft mt-0.5">{diffStats.steps} ticks (44×26 lattice)</div>
                </div>
              </div>
            )}

            {activeModule === 'systems' && (
              <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
                <div className="bg-bg border border-line rounded-[2px] p-2.5">
                  <div className="text-[10px] text-fg-muted">QUEUE LATENCY</div>
                  <div className="text-accent font-semibold mt-0.5">{ringStats.frameLatencyMs} ms</div>
                </div>
                <div className="bg-bg border border-line rounded-[2px] p-2.5">
                  <div className="text-[10px] text-fg-muted">DISPATCHED</div>
                  <div className="text-fg font-semibold mt-0.5">{ringStats.dispatched}</div>
                </div>
                <div className="bg-bg border border-line rounded-[2px] p-2.5">
                  <div className="text-[10px] text-fg-muted">OCCUPANCY</div>
                  <div className="text-fg-soft mt-0.5">{ringStats.occupancy} / {RING_CAP}</div>
                </div>
                <div className="bg-bg border border-line rounded-[2px] p-2.5">
                  <div className="text-[10px] text-fg-muted">DROPPED</div>
                  <div className={`mt-0.5 ${ringStats.dropped > 0 ? 'text-signal-warn' : 'text-signal-ok'}`}>
                    {ringStats.dropped}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
