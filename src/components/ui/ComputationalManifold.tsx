'use client';

import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

type GeometryMode = 'torus' | 'geodesic' | 'attractor';

interface ComputationalManifoldProps {
  className?: string;
  reducedMotion?: boolean;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

const MODE_LABELS: { id: GeometryMode; code: string; label: string; equation: string }[] = [
  {
    id: 'torus',
    code: '01',
    label: 'Spectral Torus',
    equation: 'F⁻¹(R · F(vₜ))',
  },
  {
    id: 'geodesic',
    code: '02',
    label: 'Harmonic Mesh',
    equation: '∇²u + λu = 0',
  },
  {
    id: 'attractor',
    code: '03',
    label: 'Phase Trajectory',
    equation: 'dx/dt = f(x, u)',
  },
];

function buildIcosahedronMesh(): { vertices: Vec3[]; edges: [number, number][] } {
  const t = (1 + Math.sqrt(5)) / 2;
  const raw: Vec3[] = [
    { x: -1, y: t, z: 0 },
    { x: 1, y: t, z: 0 },
    { x: -1, y: -t, z: 0 },
    { x: 1, y: -t, z: 0 },
    { x: 0, y: -1, z: t },
    { x: 0, y: 1, z: t },
    { x: 0, y: -1, z: -t },
    { x: 0, y: 1, z: -t },
    { x: t, y: 0, z: -1 },
    { x: t, y: 0, z: 1 },
    { x: -t, y: 0, z: -1 },
    { x: -t, y: 0, z: 1 },
  ];

  const normalize = (v: Vec3): Vec3 => {
    const len = Math.hypot(v.x, v.y, v.z) || 1;
    return { x: v.x / len, y: v.y / len, z: v.z / len };
  };

  const vertices = raw.map(normalize);
  let faces: [number, number, number][] = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ];

  for (let sub = 0; sub < 2; sub++) {
    const midpointCache = new Map<string, number>();
    const nextFaces: [number, number, number][] = [];

    const getMid = (a: number, b: number): number => {
      const key = a < b ? `${a}_${b}` : `${b}_${a}`;
      const cached = midpointCache.get(key);
      if (cached !== undefined) return cached;
      const va = vertices[a];
      const vb = vertices[b];
      const mid = normalize({
        x: (va.x + vb.x) * 0.5,
        y: (va.y + vb.y) * 0.5,
        z: (va.z + vb.z) * 0.5,
      });
      const idx = vertices.length;
      vertices.push(mid);
      midpointCache.set(key, idx);
      return idx;
    };

    for (const [a, b, c] of faces) {
      const ab = getMid(a, b);
      const bc = getMid(b, c);
      const ca = getMid(c, a);
      nextFaces.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]);
    }
    faces = nextFaces;
  }

  const edgeSet = new Set<string>();
  const edges: [number, number][] = [];
  const addEdge = (u: number, v: number) => {
    const key = u < v ? `${u}_${v}` : `${v}_${u}`;
    if (!edgeSet.has(key)) {
      edgeSet.add(key);
      edges.push([u, v]);
    }
  };

  for (const [a, b, c] of faces) {
    addEdge(a, b);
    addEdge(b, c);
    addEdge(c, a);
  }

  return { vertices, edges };
}

function buildLorenzTrajectory(count = 720): Vec3[] {
  const pts: Vec3[] = [];
  let x = 0.1;
  let y = 0.0;
  let z = 0.0;
  const sigma = 10;
  const rho = 28;
  const beta = 8 / 3;
  const dt = 0.0065;

  const deriv = (px: number, py: number, pz: number): Vec3 => ({
    x: sigma * (py - px),
    y: px * (rho - pz) - py,
    z: px * py - beta * pz,
  });

  for (let i = 0; i < count; i++) {
    const k1 = deriv(x, y, z);
    const k2 = deriv(x + k1.x * dt * 0.5, y + k1.y * dt * 0.5, z + k1.z * dt * 0.5);
    const k3 = deriv(x + k2.x * dt * 0.5, y + k2.y * dt * 0.5, z + k2.z * dt * 0.5);
    const k4 = deriv(x + k3.x * dt, y + k3.y * dt, z + k3.z * dt);

    x += (dt / 6) * (k1.x + 2 * k2.x + 2 * k3.x + k4.x);
    y += (dt / 6) * (k1.y + 2 * k2.y + 2 * k3.y + k4.y);
    z += (dt / 6) * (k1.z + 2 * k2.z + 2 * k3.z + k4.z);

    if (i > 40) {
      pts.push({ x: x * 0.045, y: (z - 25) * 0.045, z: y * 0.045 });
    }
  }
  return pts;
}

export const ComputationalManifold: React.FC<ComputationalManifoldProps> = ({
  className,
  reducedMotion = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [mode, setMode] = useState<GeometryMode>('torus');
  const [telemetryAngle, setTelemetryAngle] = useState<{ rx: string; ry: string }>({
    rx: '22.4',
    ry: '38.0',
  });

  const pointerRef = useRef<{ targetX: number; targetY: number; curX: number; curY: number }>({
    targetX: 0,
    targetY: 0,
    curX: 0,
    curY: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const geodesic = buildIcosahedronMesh();
    const lorenzPts = buildLorenzTrajectory(760);

    let width = 380;
    let height = 380;
    let dpr = 1;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(240, rect.width);
      height = Math.max(240, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    resize();
    const resizeObs = new ResizeObserver(resize);
    resizeObs.observe(container);

    let isVisible = true;
    let rafId = 0;
    let time = 0;
    let frameCounter = 0;

    const project = (
      v: Vec3,
      cosY: number,
      sinY: number,
      cosX: number,
      sinX: number,
      scaleBase: number
    ) => {
      const x1 = v.x * cosY + v.z * sinY;
      const z1 = -v.x * sinY + v.z * cosY;
      const y2 = v.y * cosX - z1 * sinX;
      const z2 = v.y * sinX + z1 * cosX;

      const camDist = 3.6;
      const persp = camDist / (camDist + z2);
      return {
        sx: width * 0.5 + x1 * scaleBase * persp,
        sy: height * 0.5 + y2 * scaleBase * persp,
        depth: (1 - z2) * 0.5,
      };
    };

    const drawFrame = () => {
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const p = pointerRef.current;
      p.curX += (p.targetX - p.curX) * 0.08;
      p.curY += (p.targetY - p.curY) * 0.08;

      const ry = (reducedMotion ? 0.66 : time * 0.28) + p.curX * 0.55;
      const rx = (reducedMotion ? 0.39 : 0.38 + Math.sin(time * 0.4) * 0.08) + p.curY * 0.45;
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const scaleBase = Math.min(width, height) * 0.36;

      // Polar calibration ring
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(width * 0.5, height * 0.5, scaleBase * 1.18, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(112, 183, 255, 0.12)';
      ctx.setLineDash([2, 6]);
      ctx.beginPath();
      ctx.arc(width * 0.5, height * 0.5, scaleBase * 0.88, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      const ringR = scaleBase * 1.18;
      for (let a = 0; a < 12; a++) {
        const ang = (a / 12) * Math.PI * 2;
        const inner = ringR - 4;
        const outer = ringR + 4;
        ctx.strokeStyle = a % 3 === 0 ? 'rgba(112, 183, 255, 0.32)' : 'rgba(255, 255, 255, 0.08)';
        ctx.beginPath();
        ctx.moveTo(width * 0.5 + Math.cos(ang) * inner, height * 0.5 + Math.sin(ang) * inner);
        ctx.lineTo(width * 0.5 + Math.cos(ang) * outer, height * 0.5 + Math.sin(ang) * outer);
        ctx.stroke();
      }

      if (mode === 'torus') {
        const uSteps = 28;
        const vSteps = 16;
        const R = 0.86;
        const r = 0.33;
        const grid: { sx: number; sy: number; depth: number; energy: number }[][] = [];

        for (let i = 0; i < uSteps; i++) {
          const u = (i / uSteps) * Math.PI * 2;
          const row: { sx: number; sy: number; depth: number; energy: number }[] = [];
          for (let j = 0; j < vSteps; j++) {
            const v = (j / vSteps) * Math.PI * 2;
            const wave = Math.sin(u * 3 - time * 1.6) * Math.cos(v * 2 + time * 1.1);
            const rMod = r + wave * 0.035;
            const pt: Vec3 = {
              x: (R + rMod * Math.cos(v)) * Math.cos(u),
              y: rMod * Math.sin(v),
              z: (R + rMod * Math.cos(v)) * Math.sin(u),
            };
            const proj = project(pt, cosY, sinY, cosX, sinX, scaleBase);
            const phaseWave = 0.5 + 0.5 * Math.cos(u - time * 1.1);
            row.push({ sx: proj.sx, sy: proj.sy, depth: proj.depth, energy: phaseWave });
          }
          grid.push(row);
        }

        for (let i = 0; i < uSteps; i++) {
          const nextI = (i + 1) % uSteps;
          for (let j = 0; j < vSteps; j++) {
            const nextJ = (j + 1) % vSteps;
            const a = grid[i][j];
            const b = grid[nextI][j];
            const c = grid[i][nextJ];

            const dAlpha = Math.max(0.06, Math.min(0.62, a.depth * 0.58));
            const highlight = a.energy > 0.82 && a.depth > 0.5;

            ctx.strokeStyle = highlight
              ? `rgba(112, 183, 255, ${(dAlpha * 0.95).toFixed(3)})`
              : `rgba(160, 174, 192, ${(dAlpha * 0.45).toFixed(3)})`;
            ctx.lineWidth = highlight ? 1.15 : 0.7;

            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();

            if (i % 2 === 0) {
              ctx.beginPath();
              ctx.moveTo(a.sx, a.sy);
              ctx.lineTo(c.sx, c.sy);
              ctx.stroke();
            }

            if (a.depth > 0.45 && (i + j) % 2 === 0) {
              ctx.fillStyle = highlight
                ? `rgba(112, 183, 255, ${Math.min(0.95, a.depth + 0.2).toFixed(3)})`
                : `rgba(245, 247, 252, ${(a.depth * 0.55).toFixed(3)})`;
              ctx.fillRect(a.sx - 1, a.sy - 1, highlight ? 2.4 : 1.6, highlight ? 2.4 : 1.6);
            }
          }
        }
      } else if (mode === 'geodesic') {
        const projected = geodesic.vertices.map((v, idx) => {
          const harmonic =
            1 +
            0.12 *
              Math.sin(v.x * 4.2 + time * 1.4) *
              Math.cos(v.y * 4.2 - time * 1.1) +
            0.06 * Math.sin(v.z * 5.0 + time * 0.9);
          const pt = {
            x: v.x * harmonic * 1.04,
            y: v.y * harmonic * 1.04,
            z: v.z * harmonic * 1.04,
          };
          const proj = project(pt, cosY, sinY, cosX, sinX, scaleBase);
          return { ...proj, harmonic, idx };
        });

        for (const [u, v] of geodesic.edges) {
          const a = projected[u];
          const b = projected[v];
          const avgDepth = (a.depth + b.depth) * 0.5;
          if (avgDepth < 0.12) continue;

          const avgHarm = (a.harmonic + b.harmonic) * 0.5;
          const isCrest = avgHarm > 1.05 && avgDepth > 0.48;
          ctx.strokeStyle = isCrest
            ? `rgba(112, 183, 255, ${Math.min(0.85, avgDepth * 0.85).toFixed(3)})`
            : `rgba(160, 174, 192, ${(avgDepth * 0.42).toFixed(3)})`;
          ctx.lineWidth = isCrest ? 1.2 : 0.7;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }

        for (const v of projected) {
          if (v.depth < 0.42) continue;
          const isPeak = v.harmonic > 1.07;
          ctx.fillStyle = isPeak
            ? 'rgba(112, 183, 255, 0.95)'
            : `rgba(245, 247, 252, ${(v.depth * 0.65).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(v.sx, v.sy, isPeak ? 2.1 : 1.3, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        const projected = lorenzPts.map((pt) =>
          project(
            { x: pt.x * 1.05, y: pt.y * 1.05, z: pt.z * 1.05 },
            cosY,
            sinY,
            cosX,
            sinX,
            scaleBase
          )
        );
        const total = projected.length;
        const headIdx = reducedMotion ? Math.floor(total * 0.72) : Math.floor((time * 95) % total);

        for (let i = 1; i < total; i++) {
          const prev = projected[i - 1];
          const curr = projected[i];
          const distFromHead = (headIdx - i + total) % total;
          const isPulse = distFromHead < 42;
          const baseAlpha = Math.max(0.08, Math.min(0.42, curr.depth * 0.45));

          ctx.strokeStyle = isPulse
            ? `rgba(112, 183, 255, ${(0.95 - distFromHead / 46).toFixed(3)})`
            : `rgba(160, 174, 192, ${baseAlpha.toFixed(3)})`;
          ctx.lineWidth = isPulse ? 1.7 : 0.85;
          ctx.beginPath();
          ctx.moveTo(prev.sx, prev.sy);
          ctx.lineTo(curr.sx, curr.sy);
          ctx.stroke();
        }

        const headPt = projected[headIdx];
        if (headPt) {
          ctx.fillStyle = '#70B7FF';
          ctx.beginPath();
          ctx.arc(headPt.sx, headPt.sy, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();

      frameCounter++;
      if (frameCounter % 12 === 0 && !reducedMotion) {
        const degX = (((rx * 180) / Math.PI) % 360).toFixed(1);
        const degY = (((ry * 180) / Math.PI) % 360).toFixed(1);
        setTelemetryAngle({ rx: degX, ry: degY });
      }
    };

    const tick = () => {
      if (!isVisible || document.hidden || reducedMotion) {
        rafId = 0;
        return;
      }
      time += 0.016;
      drawFrame();
      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible && !reducedMotion && !rafId) {
        rafId = requestAnimationFrame(tick);
      } else if (!isVisible && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    });
    observer.observe(canvas);

    const onVisChange = () => {
      if (!document.hidden && isVisible && !reducedMotion && !rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };
    document.addEventListener('visibilitychange', onVisChange);

    drawFrame();
    if (!reducedMotion) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      resizeObs.disconnect();
      document.removeEventListener('visibilitychange', onVisChange);
    };
  }, [mode, reducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerRef.current.targetX = nx;
    pointerRef.current.targetY = ny;
  };

  const handlePointerLeave = () => {
    pointerRef.current.targetX = 0;
    pointerRef.current.targetY = 0;
  };

  const activeMeta = MODE_LABELS.find((m) => m.id === mode) ?? MODE_LABELS[0];

  return (
    <div
      className={cn(
        'bg-bg-2/90 border border-line corner-brackets flex flex-col overflow-hidden select-none',
        className
      )}
    >
      {/* Top Instrument Bar */}
      <div className="px-3.5 py-2.5 border-b border-line bg-surface/60 flex items-center justify-between gap-2 font-mono text-[10px]">
        <div className="flex items-center gap-2 text-fg-soft">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
          <span className="uppercase tracking-[0.16em]">COMPUTATIONAL FIELD</span>
        </div>
        <span className="text-accent tracking-[0.12em]">{activeMeta.equation}</span>
      </div>

      {/* Viewport */}
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative w-full h-[270px] sm:h-[320px] lg:h-[360px] flex items-center justify-center bg-bg/70 overflow-hidden cursor-crosshair"
        aria-label={`Interactive 3D ${activeMeta.label} computational visualization`}
      >
        {/* Fine Cartesian Crosshair Overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-35"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
          aria-hidden="true"
        />

        <canvas ref={canvasRef} className="relative z-10 block" />

        {/* Corner Coordinate Readouts */}
        <div className="absolute top-3 left-3.5 font-mono text-[10px] text-fg-muted pointer-events-none tabular-nums">
          <div>θx {telemetryAngle.rx}°</div>
          <div>φy {telemetryAngle.ry}°</div>
        </div>
        <div className="absolute bottom-3 right-3.5 font-mono text-[10px] text-fg-muted pointer-events-none text-right">
          <div>{reducedMotion ? 'STATIC PROJECTION' : 'LIVE PROJECTION'}</div>
          <div className="text-accent/80">{activeMeta.label.toUpperCase()}</div>
        </div>
      </div>

      {/* Mode Selector Strip */}
      <div
        className="grid grid-cols-3 border-t border-line bg-bg-2 font-mono text-[10px]"
        role="tablist"
        aria-label="Computational visualization modes"
      >
        {MODE_LABELS.map((item) => {
          const isSelected = item.id === mode;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setMode(item.id)}
              className={cn(
                'px-2.5 py-2.5 text-left border-r last:border-r-0 border-line transition-colors cursor-pointer',
                isSelected
                  ? 'bg-accent-soft text-accent font-semibold'
                  : 'text-fg-muted hover:text-fg hover:bg-surface/50'
              )}
            >
              <span className="block text-[9px] opacity-75">{item.code}</span>
              <span className="block truncate mt-0.5">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
