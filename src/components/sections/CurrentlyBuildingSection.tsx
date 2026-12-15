'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CURRENT_PROJECTS } from '@/data/portfolio';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

/* Interactive Procedural SDF Topographic & Acoustic Impulse Canvas */
const LastTransistorTerrainCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.58,
    y: 0.44,
    active: false,
  });
  const pulseRef = useRef<{ x: number; y: number; age: number; active: boolean }>({
    x: 0.58,
    y: 0.44,
    age: 0,
    active: false,
  });
  const [probeReadout, setProbeReadout] = useState<{ z: string; rays: string }>({
    z: '+1.42',
    rays: '16 BVH',
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 720;
    let height = 300;
    let dpr = 1;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(300, rect.width);
      height = Math.max(220, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    resize();
    const obs = new ResizeObserver(resize);
    obs.observe(container);

    let isVisible = true;
    let rafId = 0;
    let t = 0;

    const sampleHeight = (nx: number, ridgeIdx: number, timeSec: number) => {
      const ridgeCenter = 0.25 + ridgeIdx * 0.058;
      const baseWave =
        Math.sin(nx * 6.2 + ridgeIdx * 0.65 - timeSec * 0.45) * 0.045 +
        Math.cos(nx * 11.4 - ridgeIdx * 0.9 + timeSec * 0.3) * 0.022;

      const p = pointerRef.current;
      const dx = nx - p.x;
      const dy = ridgeCenter - p.y;
      const d = Math.hypot(dx, dy);
      const pointerLift = Math.exp(-(d * d) / 0.025) * (p.active ? -0.055 : -0.022);

      let pulseWave = 0;
      const pulse = pulseRef.current;
      if (pulse.active) {
        const pd = Math.hypot(nx - pulse.x, ridgeCenter - pulse.y);
        const front = pulse.age * 0.55;
        const delta = Math.abs(pd - front);
        if (delta < 0.09) {
          pulseWave = Math.cos((delta / 0.09) * Math.PI * 0.5) * 0.036 * Math.max(0, 1 - pulse.age * 0.55);
        }
      }

      return ridgeCenter + baseWave + pointerLift + pulseWave;
    };

    const draw = () => {
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Subtle atmospheric horizon wash
      const grad = ctx.createRadialGradient(
        width * pointerRef.current.x,
        height * pointerRef.current.y,
        12,
        width * pointerRef.current.x,
        height * pointerRef.current.y,
        width * 0.6
      );
      grad.addColorStop(0, 'rgba(216, 175, 90, 0.14)');
      grad.addColorStop(0.55, 'rgba(216, 175, 90, 0.03)');
      grad.addColorStop(1, 'rgba(7, 8, 10, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      const ridges = 12;
      const cols = 64;

      for (let r = 0; r < ridges; r++) {
        const isFocusRidge = r === 5 || r === 6;
        ctx.beginPath();
        for (let c = 0; c <= cols; c++) {
          const nx = c / cols;
          const sy = sampleHeight(nx, r, t) * height;
          const sx = nx * width;
          if (c === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }

        const alpha = isFocusRidge ? 0.68 : 0.14 + (r / ridges) * 0.18;
        ctx.strokeStyle = isFocusRidge
          ? `rgba(216, 175, 90, ${alpha})`
          : `rgba(243, 239, 230, ${alpha.toFixed(2)})`;
        ctx.lineWidth = isFocusRidge ? 1.5 : 0.9;
        ctx.stroke();
      }

      // Acoustic probe emitter reticle
      const px = pointerRef.current.x * width;
      const py = pointerRef.current.y * height;

      ctx.strokeStyle = 'rgba(216, 175, 90, 0.35)';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 4]);
      ctx.beginPath();
      ctx.arc(px, py, 24, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#F3EFE6';
      ctx.beginPath();
      ctx.arc(px, py, 3, 0, Math.PI * 2);
      ctx.fill();

      // Expanding acoustic ray ring on click
      const pulse = pulseRef.current;
      if (pulse.active) {
        const ringR = pulse.age * Math.max(width, height) * 0.48;
        const ringAlpha = Math.max(0, 0.7 - pulse.age * 0.38);
        ctx.strokeStyle = `rgba(238, 202, 125, ${ringAlpha.toFixed(3)})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(pulse.x * width, pulse.y * height, ringR, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.restore();
    };

    const tick = () => {
      if (!isVisible || document.hidden || prefersReducedMotion) {
        rafId = 0;
        return;
      }
      t += 0.016;
      if (pulseRef.current.active) {
        pulseRef.current.age += 0.025;
        if (pulseRef.current.age > 1.8) {
          pulseRef.current.active = false;
        }
      }
      draw();
      rafId = requestAnimationFrame(tick);
    };

    const visObs = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible && !prefersReducedMotion && !rafId) {
        rafId = requestAnimationFrame(tick);
      } else if (!isVisible && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    });
    visObs.observe(canvas);

    draw();
    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      obs.disconnect();
      visObs.disconnect();
    };
  }, []);

  const updatePointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = Math.max(0.05, Math.min(0.95, (e.clientX - rect.left) / rect.width));
    const ny = Math.max(0.15, Math.min(0.85, (e.clientY - rect.top) / rect.height));
    pointerRef.current = { x: nx, y: ny, active: true };
    const sdfVal = (Math.sin(nx * 6.2) * Math.cos(ny * 4.5) * 2.4).toFixed(2);
    setProbeReadout({ z: Number(sdfVal) >= 0 ? `+${sdfVal}` : sdfVal, rays: '16 BVH' });
  };

  const handleClick = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    pulseRef.current = { x: nx, y: ny, age: 0, active: true };
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={updatePointer}
      onPointerLeave={() => {
        pointerRef.current.active = false;
      }}
      onPointerDown={handleClick}
      className="relative w-full h-[260px] sm:h-[320px] bg-[#050608] border border-line overflow-hidden cursor-crosshair select-none"
      aria-label="Interactive dual-contouring voxel terrain and acoustic wave simulation for Last Transistor"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />

      <div className="absolute top-3 left-3.5 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted pointer-events-none">
        DUAL CONTOURING SDF · CLICK TO EMIT ACOUSTIC RAY
      </div>

      <div className="absolute bottom-3 right-3.5 font-mono text-[10px] text-accent/90 pointer-events-none tabular-nums">
        z {probeReadout.z}m · {probeReadout.rays}
      </div>
    </div>
  );
};

const STUDIO_META: Record<
  string,
  { index: string; spec: string; cta: string; accentCyan?: boolean }
> = {
  MINDLITE: {
    index: '01',
    spec: 'C++20 · INT8 · 3.4× Speedup',
    cta: 'Explore Runtime',
  },
  'OMNIX ENGINE': {
    index: '02',
    spec: 'Vulkan 1.3 · 500k+ Particles',
    cta: 'View Engine',
  },
  BYTELOGIC: {
    index: '03',
    spec: '8 Domains · 7 Learning Paths',
    cta: 'Launch Platform',
    accentCyan: true,
  },
  'ATTACK ON CODE': {
    index: '04',
    spec: '100+ Engineers · Quarterly Sprints',
    cta: 'Explore Community',
  },
};

export const CurrentlyBuildingSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.building-card-reveal',
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.building-card-reveal', { opacity: 1, y: 0 });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const topStudioInitiatives = CURRENT_PROJECTS.filter(
    (p) => p.name !== 'LAST TRANSISTOR'
  );
  const lastTransistor = CURRENT_PROJECTS.find(
    (p) => p.name === 'LAST TRANSISTOR'
  );

  return (
    <section
      id="currently-building"
      ref={sectionRef}
      className="py-24 sm:py-32 border-b border-line relative scroll-mt-16"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeader
          number="03"
          tag="Initiatives — Active Studio"
          title="Currently"
          italicAccent="building."
          subtitle="Active AI runtimes, explicit Vulkan engines, first-principles educational software, and long-term simulated worlds."
        />

        {/* Hairline 4-Column Architectural Index (Zero Boxed Bento Cards) */}
        <div className="building-card-reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line border-t border-b border-line mb-16">
          {topStudioInitiatives.map((item) => {
            const meta = STUDIO_META[item.name] ?? {
              index: '00',
              spec: item.category,
              cta: 'Explore',
            };
            return (
              <Link
                key={item.name}
                href={item.href || '/build'}
                className="group bg-bg hover:bg-bg-2 p-6 sm:p-7 flex flex-col justify-between gap-8 transition-colors relative"
              >
                {/* Subtle gilded top reveal bar on hover */}
                <span
                  className={cn(
                    'absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300',
                    meta.accentCyan ? 'bg-[#019AA2]' : 'bg-accent'
                  )}
                  aria-hidden="true"
                />

                <div className="space-y-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <span
                      className={cn(
                        'font-serif italic text-2xl',
                        meta.accentCyan ? 'text-[#019AA2]' : 'text-accent'
                      )}
                    >
                      {meta.index}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
                      {item.status}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
                      {item.category}
                    </div>
                    <h3
                      className={cn(
                        'font-display text-2xl font-bold text-fg transition-colors tracking-tight',
                        meta.accentCyan
                          ? 'group-hover:text-[#019AA2]'
                          : 'group-hover:text-accent'
                      )}
                    >
                      {item.name}
                    </h3>
                    <p className="font-sans text-sm text-fg-soft leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-line flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="text-fg-muted truncate">{meta.spec}</span>
                  <span
                    className={cn(
                      'inline-flex items-center gap-1 shrink-0 transition-transform group-hover:translate-x-0.5',
                      meta.accentCyan ? 'text-[#019AA2]' : 'text-accent'
                    )}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* LAST TRANSISTOR — Atmospheric World-Builder Feature */}
        {lastTransistor && (
          <div className="building-card-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-4">
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-baseline gap-3 font-mono text-[10px] uppercase tracking-[0.2em]">
                <span className="font-serif italic text-lg text-accent">05</span>
                <span className="text-fg-muted">Long-Term Horizon · Game Technology</span>
              </div>

              <h3 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold tracking-[-0.03em] uppercase text-fg leading-[0.98]">
                LAST{' '}
                <span className="font-serif italic font-normal text-gilded lowercase tracking-normal">
                  transistor.
                </span>
              </h3>

              <p className="font-sans text-sm sm:text-base text-fg-soft leading-relaxed">
                {lastTransistor.description} — a multi-year synthesis of custom C++20 / Vulkan simulation engines, dual-contouring SDF terrain, BVH spatial acoustics, and autonomous entity planning.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-3 border-t border-line font-mono text-xs">
                <div>
                  <span className="text-fg-muted text-[10px] uppercase tracking-wider block">
                    Core Engine
                  </span>
                  <span className="text-fg font-semibold mt-1 block">
                    C++20 · Omnix Vulkan
                  </span>
                </div>
                <div>
                  <span className="text-fg-muted text-[10px] uppercase tracking-wider block">
                    Active Phase
                  </span>
                  <span className="text-accent font-semibold mt-1 block">
                    Terrain &amp; Acoustics
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href={lastTransistor.href || '/build#last-transistor'}
                  className="editorial-link font-mono text-xs uppercase tracking-[0.16em] text-fg hover:text-accent gap-2 py-2"
                >
                  <span>Open Architecture Journal</span>
                  <ArrowRight className="w-3.5 h-3.5 text-accent" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <LastTransistorTerrainCanvas />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
