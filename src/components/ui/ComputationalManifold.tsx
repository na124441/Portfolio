'use client';

import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

type OpticalMode = 'portrait' | 'torus' | 'geodesic' | 'attractor';

interface ComputationalManifoldProps {
  className?: string;
  reducedMotion?: boolean;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

const MODE_LABELS: {
  id: OpticalMode;
  code: string;
  label: string;
  equation: string;
}[] = [
  {
    id: 'portrait',
    code: '00',
    label: 'Plate',
    equation: 'NAYANT · OBSIDIAN HALFTONE',
  },
  {
    id: 'torus',
    code: '01',
    label: 'Torus',
    equation: 'F⁻¹(R · F(vₜ))',
  },
  {
    id: 'geodesic',
    code: '02',
    label: 'Harmonic',
    equation: '∇²u + λu = 0',
  },
  {
    id: 'attractor',
    code: '03',
    label: 'Lorenz',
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

function buildLorenzTrajectory(count = 760): Vec3[] {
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
  const portraitWrapRef = useRef<HTMLDivElement | null>(null);

  const [mode, setMode] = useState<OpticalMode>('portrait');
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

    // Subtle orbital particle field for Portrait Plate mode
    const orbitNodes = Array.from({ length: 42 }, (_, idx) => ({
      angle: (idx / 42) * Math.PI * 2,
      radiusMult: 0.92 + (idx % 5) * 0.085,
      speed: (0.14 + (idx % 4) * 0.04) * (idx % 2 === 0 ? 1 : -0.7),
      size: idx % 4 === 0 ? 2.1 : 1.2,
      bright: idx % 6 === 0,
    }));

    let width = 440;
    let height = 440;
    let dpr = 1;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(260, rect.width);
      height = Math.max(260, rect.height);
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

      if (portraitWrapRef.current && mode === 'portrait' && !reducedMotion) {
        portraitWrapRef.current.style.transform = `translate3d(${(p.curX * 8).toFixed(2)}px, ${(p.curY * 8).toFixed(2)}px, 0)`;
      } else if (portraitWrapRef.current) {
        portraitWrapRef.current.style.transform = 'translate3d(0, 0, 0)';
      }

      const ry = (reducedMotion ? 0.66 : time * 0.25) + p.curX * 0.55;
      const rx = (reducedMotion ? 0.39 : 0.36 + Math.sin(time * 0.38) * 0.08) + p.curY * 0.45;
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const scaleBase = Math.min(width, height) * 0.36;

      // Precision azimuth optical rings (Warm Bone + Gilded Amber)
      const cx = width * 0.5;
      const cy = height * 0.5;
      const outerR = scaleBase * 1.2;

      ctx.strokeStyle = 'rgba(243, 239, 230, 0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
      ctx.stroke();

      // Slowly rotating gilded arc segments
      const arcRot = reducedMotion ? 0.4 : time * 0.16 + p.curX * 0.25;
      ctx.strokeStyle = 'rgba(216, 175, 90, 0.42)';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(cx, cy, outerR, arcRot, arcRot + Math.PI * 0.38);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, outerR, arcRot + Math.PI, arcRot + Math.PI * 1.38);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(216, 175, 90, 0.14)';
      ctx.setLineDash([2, 6]);
      ctx.beginPath();
      ctx.arc(cx, cy, scaleBase * 0.94, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // 24 subtle degree ticks around outer reticle
      for (let a = 0; a < 24; a++) {
        const ang = (a / 24) * Math.PI * 2;
        const isMajor = a % 6 === 0;
        const inner = outerR - (isMajor ? 6 : 3);
        const outer = outerR + (isMajor ? 6 : 3);
        ctx.strokeStyle = isMajor ? 'rgba(216, 175, 90, 0.48)' : 'rgba(243, 239, 230, 0.10)';
        ctx.lineWidth = isMajor ? 1.2 : 0.8;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * inner, cy + Math.sin(ang) * inner);
        ctx.lineTo(cx + Math.cos(ang) * outer, cy + Math.sin(ang) * outer);
        ctx.stroke();
      }

      if (mode === 'portrait') {
        // Warm gilded aura behind halftone portrait
        const glow = ctx.createRadialGradient(
          cx + p.curX * 16,
          cy + p.curY * 16,
          scaleBase * 0.15,
          cx,
          cy,
          outerR * 1.15
        );
        glow.addColorStop(0, 'rgba(216, 175, 90, 0.13)');
        glow.addColorStop(0.55, 'rgba(216, 175, 90, 0.04)');
        glow.addColorStop(1, 'rgba(7, 8, 10, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);

        // Orbiting telemetry dust around portrait perimeter
        for (const node of orbitNodes) {
          const theta = node.angle + (reducedMotion ? 0 : time * node.speed) + p.curX * 0.25;
          const r = scaleBase * node.radiusMult;
          const nx = cx + Math.cos(theta) * r;
          const ny = cy + Math.sin(theta) * r * 0.94;
          ctx.fillStyle = node.bright
            ? 'rgba(216, 175, 90, 0.85)'
            : 'rgba(243, 239, 230, 0.28)';
          ctx.beginPath();
          ctx.arc(nx, ny, node.size, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (mode === 'torus') {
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

            const dAlpha = Math.max(0.08, Math.min(0.68, a.depth * 0.62));
            const highlight = a.energy > 0.78 && a.depth > 0.48;

            ctx.strokeStyle = highlight
              ? `rgba(216, 175, 90, ${(dAlpha * 0.96).toFixed(3)})`
              : `rgba(180, 174, 163, ${(dAlpha * 0.42).toFixed(3)})`;
            ctx.lineWidth = highlight ? 1.25 : 0.7;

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
                ? `rgba(238, 202, 125, ${Math.min(0.98, a.depth + 0.22).toFixed(3)})`
                : `rgba(243, 239, 230, ${(a.depth * 0.5).toFixed(3)})`;
              ctx.fillRect(a.sx - 1, a.sy - 1, highlight ? 2.5 : 1.5, highlight ? 2.5 : 1.5);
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
            ? `rgba(216, 175, 90, ${Math.min(0.9, avgDepth * 0.88).toFixed(3)})`
            : `rgba(180, 174, 163, ${(avgDepth * 0.4).toFixed(3)})`;
          ctx.lineWidth = isCrest ? 1.25 : 0.7;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }

        for (const v of projected) {
          if (v.depth < 0.42) continue;
          const isPeak = v.harmonic > 1.07;
          ctx.fillStyle = isPeak
            ? 'rgba(238, 202, 125, 0.95)'
            : `rgba(243, 239, 230, ${(v.depth * 0.62).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(v.sx, v.sy, isPeak ? 2.2 : 1.3, 0, Math.PI * 2);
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
          const isPulse = distFromHead < 46;
          const baseAlpha = Math.max(0.09, Math.min(0.45, curr.depth * 0.45));

          ctx.strokeStyle = isPulse
            ? `rgba(216, 175, 90, ${(0.98 - distFromHead / 48).toFixed(3)})`
            : `rgba(180, 174, 163, ${baseAlpha.toFixed(3)})`;
          ctx.lineWidth = isPulse ? 1.85 : 0.85;
          ctx.beginPath();
          ctx.moveTo(prev.sx, prev.sy);
          ctx.lineTo(curr.sx, curr.sy);
          ctx.stroke();
        }

        const headPt = projected[headIdx];
        if (headPt) {
          ctx.fillStyle = '#F3EFE6';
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
    <div className={cn('relative flex flex-col select-none', className)}>
      {/* Borderless Optical Stage */}
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative w-full h-[350px] sm:h-[420px] lg:h-[480px] flex items-center justify-center overflow-hidden cursor-crosshair"
        aria-label={`Interactive ${activeMeta.label} stage`}
      >
        <canvas ref={canvasRef} className="absolute inset-0 z-10 block" />

        {/* Halftone Portrait Plate floating seamlessly inside the gilded orbital reticle */}
        <div
          ref={portraitWrapRef}
          className={cn(
            'relative z-20 w-[230px] h-[230px] sm:w-[275px] sm:h-[275px] lg:w-[310px] lg:h-[310px] flex items-center justify-center pointer-events-none transition-all duration-500 will-change-transform',
            mode === 'portrait'
              ? 'opacity-100 scale-100'
              : 'opacity-0 scale-95'
          )}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/nayant-portrait-clean.png"
            alt="Nayant Srivastava halftone editorial portrait"
            className="w-full h-full object-contain drop-shadow-[0_18px_40px_rgba(0,0,0,0.85)]"
            style={{
              maskImage: 'radial-gradient(circle at 50% 50%, #000 58%, transparent 94%)',
              WebkitMaskImage: 'radial-gradient(circle at 50% 50%, #000 58%, transparent 94%)',
            }}
          />
        </div>

        {/* Quiet Corner Optical Readout */}
        <div className="absolute top-2 left-2 font-mono text-[10px] text-fg-muted/80 pointer-events-none tabular-nums">
          <span>θ {telemetryAngle.rx}°</span>
          <span className="mx-1.5 text-line-strong">/</span>
          <span>φ {telemetryAngle.ry}°</span>
        </div>

        <div className="absolute top-2 right-2 font-mono text-[10px] uppercase tracking-[0.16em] text-accent/85 pointer-events-none">
          {activeMeta.equation}
        </div>
      </div>

      {/* Quiet Typographic Optical Lens Selector (Zero Box Tabs) */}
      <div
        className="flex items-center justify-center sm:justify-between gap-4 pt-3 border-t border-line font-mono text-[11px]"
        role="tablist"
        aria-label="Hero visual modes"
      >
        <span className="hidden sm:inline text-[10px] uppercase tracking-[0.18em] text-fg-muted">
          Optical Lens
        </span>
        <div className="flex items-center gap-5">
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
                  'relative py-1 transition-colors cursor-pointer flex items-baseline gap-1.5',
                  isSelected
                    ? 'text-accent font-medium'
                    : 'text-fg-muted hover:text-fg'
                )}
              >
                <span className="font-serif italic text-xs">{item.code}</span>
                <span className="uppercase tracking-[0.14em] text-[10px]">{item.label}</span>
                {isSelected && (
                  <span className="absolute bottom-0 left-0 right-0 h-px bg-accent" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
