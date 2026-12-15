'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  StepForward,
  AlertTriangle,
  Zap,
  Thermometer,
  ShieldCheck,
  Cpu,
  Radio,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { TRAJECTORIES, AdctmTrajectoryStep } from '@/data/adctm';

interface AdctmSimulationCanvasProps {
  backendOnline: boolean;
  selectedController: string;
  onControllerChange: (ctrl: string) => void;
}

export const AdctmSimulationCanvas: React.FC<AdctmSimulationCanvasProps> = ({
  backendOnline,
  selectedController,
  onControllerChange,
}) => {
  const [task, setTask] = useState<'medium' | 'easy' | 'hard'>('medium');
  const [faultEnabled, setFaultEnabled] = useState<boolean>(true);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(400); // ms per step
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [executionLatency, setExecutionLatency] = useState<number | null>(null);
  const [liveMode, setLiveMode] = useState<boolean>(true);

  // Active rollout steps (loaded from live backend or precomputed canonical fallback)
  const [steps, setSteps] = useState<AdctmTrajectoryStep[]>(() => {
    return TRAJECTORIES[selectedController]?.steps || TRAJECTORIES.rule_based.steps;
  });

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Fetch live simulation from backend
  const fetchSimulation = useCallback(
    async (controller: string, taskName: string, fault: boolean) => {
      setIsLoading(true);
      const t0 = performance.now();
      try {
        const res = await fetch('/api/adctm/simulate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            controller,
            task: taskName,
            seed: 202,
            steps: taskName === 'medium' ? 24 : taskName === 'easy' ? 18 : 34,
            fault,
          }),
        });

        if (res.ok) {
          const data = await res.json();
          if (data.steps && data.steps.length > 0) {
            setSteps(data.steps);
            setCurrentStepIndex(0);
            setLiveMode(true);
            setExecutionLatency(Math.round(performance.now() - t0));
            setIsLoading(false);
            return;
          }
        }
      } catch {
        // Fallback gracefully to machine-readable canonical data
      }

      // Offline fallback to canonical trajectory
      const fallback = TRAJECTORIES[controller] || TRAJECTORIES.rule_based;
      setSteps(fallback.steps);
      setCurrentStepIndex(0);
      setLiveMode(false);
      setExecutionLatency(null);
      setIsLoading(false);
    },
    []
  );

  // Trigger simulation fetch when controller, task, or fault changes
  useEffect(() => {
    fetchSimulation(selectedController, task, faultEnabled);
  }, [selectedController, task, faultEnabled, fetchSimulation]);

  // Handle Play/Pause timer
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrentStepIndex((prev) => {
          if (prev >= steps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, playbackSpeed);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, steps.length, playbackSpeed]);

  const handleStepForward = () => {
    setIsPlaying(false);
    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStepIndex(0);
  };

  const currentStep = steps[currentStepIndex] || steps[0] || {
    step: 0,
    temperatures: [68.0, 69.0, 69.5, 68.0, 69.0],
    workloads: [0.82, 0.86, 0.80, 0.78, 0.88],
    cooling: [0.75, 0.75, 0.75, 0.75, 0.75],
    ambient_temp: 44.0,
    fault_active: false,
    degraded_zone: null,
  };

  // Thermal boundaries
  const TARGET_TEMP = task === 'medium' ? 61.0 : task === 'easy' ? 63.0 : 50.0;
  const SAFE_TEMP = task === 'medium' ? 74.0 : task === 'easy' ? 74.0 : 70.5;
  const AMBIENT_TEMP = currentStep.ambient_temp || 44.0;

  // Cumulative energy calculation up to current step
  const cumulativeEnergy = steps
    .slice(0, currentStepIndex + 1)
    .reduce((acc, s) => acc + s.cooling.reduce((cAcc, c) => cAcc + c, 0), 0);

  // Safety violations count up to current step
  const safetyViolations = steps
    .slice(0, currentStepIndex + 1)
    .reduce((acc, s) => acc + (s.temperatures.some((t) => t > SAFE_TEMP) ? 1 : 0), 0);

  // Color mapper for thermal temperature
  const getTempColor = (t: number) => {
    if (t > SAFE_TEMP) return '#DF6A62';
    if (t > SAFE_TEMP - 3) return '#E2855C';
    if (t > TARGET_TEMP + 1.5) return '#D8AF5A';
    if (t < TARGET_TEMP - 3.0) return '#B4AEA3';
    return '#68B994';
  };

  return (
    <section id="simulation" className="py-16 border-b border-line relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-xs text-accent">SECTION 02</span>
              <span className="text-fg-muted font-mono text-xs">·</span>
              <span className="font-mono text-xs uppercase tracking-wider text-fg-muted">
                CLOSED-LOOP INSTRUMENTATION
              </span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-fg">
              Interactive Thermal Simulation
            </h3>
          </div>

          {/* Engine Status Banner */}
          <div className="flex items-center gap-2 font-mono text-xs px-3 py-1.5 border border-line bg-fg/[0.02]">
            <Radio className={`w-3.5 h-3.5 ${liveMode ? 'text-signal-ok animate-pulse' : 'text-accent'}`} />
            <span className="text-fg-soft">
              {liveMode ? 'Live Python Simulation Runtime' : 'Precomputed Canonical Run'}
            </span>
            {executionLatency !== null && (
              <span className="text-signal-ok ml-1">({executionLatency}ms)</span>
            )}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* MAIN SIMULATION INSTRUMENTATION PANEL */}
        {/* ========================================================================= */}
        <div className="border border-line-strong bg-bg overflow-hidden shadow-2xl">
          {/* Top Instrumentation Bar */}
          <div className="p-4 sm:p-5 border-b border-line bg-fg/[0.02] flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
            <div className="flex items-center gap-4">
              <div>
                <span className="text-fg-muted block text-[10px] uppercase">Step</span>
                <span className="text-fg font-bold text-sm">
                  {String(currentStep.step).padStart(2, '0')} / {String(steps.length - 1).padStart(2, '0')}
                </span>
              </div>
              <div className="h-6 w-px bg-line" />
              <div>
                <span className="text-fg-muted block text-[10px] uppercase">Target Setpoint</span>
                <span className="text-accent font-bold text-sm">{TARGET_TEMP.toFixed(1)}°C</span>
              </div>
              <div className="h-6 w-px bg-line" />
              <div>
                <span className="text-fg-muted block text-[10px] uppercase">Safe Threshold</span>
                <span className="text-signal-crit font-bold text-sm">{SAFE_TEMP.toFixed(1)}°C</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div>
                <span className="text-fg-muted block text-[10px] uppercase">Cumulative Energy</span>
                <span className="text-fg font-bold text-sm">{cumulativeEnergy.toFixed(2)}</span>
              </div>
              <div className="h-6 w-px bg-line" />
              <div>
                <span className="text-fg-muted block text-[10px] uppercase">Safety Violations</span>
                <span className={`font-bold text-sm ${safetyViolations > 0 ? 'text-signal-crit' : 'text-signal-ok'}`}>
                  {safetyViolations}
                </span>
              </div>
              <div className="h-6 w-px bg-line" />
              {/* Fault Alert Badge */}
              <div className="flex items-center gap-1.5">
                {currentStep.fault_active ? (
                  <span className="flex items-center gap-1 text-signal-crit bg-signal-crit/15 border border-signal-crit/40 px-2 py-0.5 rounded text-[11px] font-semibold animate-pulse">
                    <AlertTriangle className="w-3 h-3" />
                    FAULT ACTIVE (Zone 03 Chiller -50%)
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-signal-ok bg-signal-ok/15 border border-signal-ok/30 px-2 py-0.5 rounded text-[11px]">
                    <ShieldCheck className="w-3 h-3" />
                    CHILLERS NOMINAL
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Zones Visualizer Canvas */}
          <div className="p-5 sm:p-7">
            <div className="text-[11px] font-mono text-fg-muted uppercase tracking-widest mb-4 flex items-center justify-between">
              <span>THERMAL RACK ZONES ({currentStep.temperatures.length} ZONES DEPLOYED)</span>
              <span>AMBIENT: {AMBIENT_TEMP.toFixed(1)}°C</span>
            </div>

            {/* Grid of Server Zones */}
            <div className={`grid gap-4 ${currentStep.temperatures.length <= 5 ? 'grid-cols-2 sm:grid-cols-5' : 'grid-cols-2 sm:grid-cols-4'}`}>
              {currentStep.temperatures.map((temp, zIdx) => {
                const workload = currentStep.workloads[zIdx] ?? 0;
                const cooling = currentStep.cooling[zIdx] ?? 0;
                const isDegraded = currentStep.fault_active && currentStep.degraded_zone === zIdx;
                const tempColor = getTempColor(temp);

                return (
                  <div
                    key={zIdx}
                    className={`relative p-4 border transition-all duration-150 ${
                      isDegraded
                        ? 'border-signal-crit/60 bg-signal-crit/10 shadow-[0_0_15px_rgba(223,106,98,0.2)]'
                        : 'border-line bg-fg/[0.01] hover:border-line-strong'
                    }`}
                  >
                    {/* Degraded corner badge */}
                    {isDegraded && (
                      <div className="absolute top-0 right-0 bg-signal-crit text-[9px] font-mono font-bold text-black px-1.5 py-0.5">
                        FAULT (-50%)
                      </div>
                    )}

                    <div className="flex items-center justify-between font-mono text-xs text-fg-muted mb-2">
                      <span className="font-semibold text-fg-soft">Zone 0{zIdx + 1}</span>
                      <span className="text-[10px]">#{zIdx}</span>
                    </div>

                    {/* Temperature Digital Readout */}
                    <div className="mb-4">
                      <div
                        className="font-mono text-3xl font-bold tracking-tight transition-colors duration-200"
                        style={{ color: tempColor }}
                      >
                        {temp.toFixed(1)}°C
                      </div>
                      <div className="text-[10px] font-mono text-fg-muted flex items-center gap-1 mt-0.5">
                        <Thermometer className="w-3 h-3" />
                        <span>Δ {temp > TARGET_TEMP ? `+${(temp - TARGET_TEMP).toFixed(1)}` : (temp - TARGET_TEMP).toFixed(1)}°C</span>
                      </div>
                    </div>

                    {/* Actuation Cooling Command Meter */}
                    <div className="space-y-2 text-[11px] font-mono">
                      <div>
                        <div className="flex justify-between text-fg-soft text-[10px] mb-1">
                          <span>Cooling</span>
                          <span className="text-signal-ok font-bold">{(cooling * 100).toFixed(0)}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-fg/10 rounded-none overflow-hidden">
                          <div
                            className="h-full bg-signal-ok transition-all duration-200"
                            style={{ width: `${Math.min(100, Math.max(0, cooling * 100))}%` }}
                          />
                        </div>
                      </div>

                      {/* Workload Meter */}
                      <div>
                        <div className="flex justify-between text-fg-soft text-[10px] mb-1">
                          <span>Workload</span>
                          <span className="text-accent">{(workload * 100).toFixed(0)}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-fg/10 rounded-none overflow-hidden">
                          <div
                            className="h-full bg-accent transition-all duration-200"
                            style={{ width: `${Math.min(100, Math.max(0, workload * 100))}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Scrubber Timeline Bar */}
          <div className="px-5 sm:px-7 py-3 border-t border-line bg-fg/[0.01]">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] text-fg-muted w-12">t = {currentStep.step}</span>
              <input
                type="range"
                min={0}
                max={steps.length - 1}
                value={currentStepIndex}
                onChange={(e) => {
                  setIsPlaying(false);
                  setCurrentStepIndex(Number(e.target.value));
                }}
                className="w-full h-1.5 bg-fg/10 accent-accent cursor-pointer"
              />
              <span className="font-mono text-[10px] text-fg-muted w-12 text-right">t = {steps.length - 1}</span>
            </div>
          </div>

          {/* Bottom Controls Deck */}
          <div className="p-4 sm:p-5 border-t border-line bg-bg flex flex-wrap items-center justify-between gap-4">
            {/* Playback Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleStepForward}
                disabled={currentStepIndex >= steps.length - 1}
                className="px-3.5 py-2 font-mono text-xs font-bold bg-accent text-accent-ink hover:bg-accent-hi transition-all flex items-center gap-1.5 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                title="Advance single time step on the Python control engine"
              >
                <StepForward className="w-3.5 h-3.5 fill-current" />
                <span>STEP</span>
              </button>

              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="px-3 py-2 font-mono text-xs border border-line-strong bg-fg/5 hover:bg-fg/10 text-fg transition-all flex items-center gap-1.5 cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 fill-current text-accent" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current text-accent" />
                    <span>Run</span>
                  </>
                )}
              </button>

              <button
                onClick={handleReset}
                className="p-2 border border-line bg-fg/5 hover:bg-fg/10 text-fg-soft hover:text-fg transition-all cursor-pointer"
                title="Reset simulation to step 0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              {/* Speed toggle */}
              <div className="hidden sm:flex items-center gap-1 text-[10px] font-mono text-fg-muted pl-2">
                <span>Speed:</span>
                {[600, 300, 150].map((spd) => (
                  <button
                    key={spd}
                    onClick={() => setPlaybackSpeed(spd)}
                    className={`px-1.5 py-0.5 border cursor-pointer ${
                      playbackSpeed === spd
                        ? 'border-accent text-accent bg-accent/10'
                        : 'border-line text-fg-muted hover:text-fg'
                    }`}
                  >
                    {spd === 600 ? '1x' : spd === 300 ? '2x' : '4x'}
                  </button>
                ))}
              </div>
            </div>

            {/* Controller Selector */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-[10px] uppercase text-fg-muted">Controller:</span>
                <div className="flex border border-line bg-fg/[0.02]">
                  {[
                    { id: 'rule_based', label: 'Rule-Based' },
                    { id: 'pid', label: 'PID' },
                    { id: 'ppo', label: 'PPO (RL)' },
                    { id: 'zero', label: 'Zero' },
                  ].map((ctrl) => (
                    <button
                      key={ctrl.id}
                      onClick={() => onControllerChange(ctrl.id)}
                      className={`px-2.5 py-1 font-mono text-xs transition-all cursor-pointer ${
                        selectedController === ctrl.id
                          ? 'bg-accent/20 text-accent border-b-2 border-accent font-semibold'
                          : 'text-fg-soft hover:text-fg hover:bg-fg/5'
                      }`}
                    >
                      {ctrl.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scenario Selector */}
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-[10px] uppercase text-fg-muted">Task:</span>
                <select
                  value={task}
                  onChange={(e) => setTask(e.target.value as 'medium' | 'easy' | 'hard')}
                  className="bg-bg border border-line-strong text-fg font-mono text-xs px-2 py-1 outline-none focus:border-accent"
                >
                  <option value="medium">Medium (5-Zone, Canonical)</option>
                  <option value="easy">Easy (3-Zone)</option>
                  <option value="hard">Hard (8-Zone)</option>
                </select>
              </div>

              {/* Fault Toggle */}
              <button
                onClick={() => setFaultEnabled(!faultEnabled)}
                className={`px-2.5 py-1 font-mono text-xs border transition-all flex items-center gap-1.5 cursor-pointer ${
                  faultEnabled
                    ? 'border-signal-crit/40 text-signal-crit bg-signal-crit/15'
                    : 'border-line text-fg-muted hover:text-fg'
                }`}
                title="Toggle mid-episode chiller degradation fault at step 10 on Zone 03"
              >
                <AlertTriangle className="w-3 h-3" />
                <span>Fault: {faultEnabled ? 'ON' : 'OFF'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
