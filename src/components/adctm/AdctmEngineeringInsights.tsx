'use client';

import React from 'react';
import {
  Lightbulb,
  ShieldCheck,
  TrendingUp,
  AlertTriangle,
  Zap,
  Cpu,
  Target,
  ArrowRight,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

export const AdctmEngineeringInsights: React.FC = () => {
  return (
    <section id="insights" className="py-16 border-b border-white/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-mono text-xs text-accent">SECTION 07</span>
            <span className="text-fg-muted font-mono text-xs">·</span>
            <span className="font-mono text-xs uppercase tracking-wider text-fg-muted">
              EMPIRICAL INTERPRETATION
            </span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-fg">
            What Did the Controller Actually Learn?
          </h3>
          <p className="font-sans text-sm text-fg-soft max-w-2xl mt-1 leading-relaxed">
            Interpreting reinforcement learning benchmarks requires intellectual honesty.
            A lower mean temperature is not an unqualified victory in industrial facility management.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="p-6 border border-line bg-bg-2 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-bold text-accent">FINDING 01</span>
                <Badge variant="gold" size="sm">
                  REACTION TIME
                </Badge>
              </div>
              <h4 className="font-display text-base font-bold text-fg mb-2">
                Rapid Convergence to Safe Deadband
              </h4>
              <p className="font-sans text-xs text-fg-soft leading-relaxed">
                PPO reaches the target thermal deadband in <strong>2.0 steps</strong>, compared to <strong>21.8 steps</strong> for the rule-based heuristic and <strong>6.2 steps</strong> for PID.
                By proactively saturating cooling actuators immediately upon workload spikes, it reduces total undercooling by <strong>95.8%</strong> (19.48 vs. 463.92 °C·steps).
              </p>
            </div>
            <div className="mt-4 pt-4 border-t border-line font-mono text-[11px] text-emerald-400">
              Response speedup: -90.8%
            </div>
          </div>

          <div className="p-6 border border-line bg-bg-2 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-bold text-accent">FINDING 02</span>
                <Badge variant="outline" size="sm">
                  ENERGY PENALTY
                </Badge>
              </div>
              <h4 className="font-display text-base font-bold text-fg mb-2">
                The Cost of Aggressive Overcooling
              </h4>
              <p className="font-sans text-xs text-fg-soft leading-relaxed">
                Because the reward function penalizes safety violations heavily, PPO learned that being
                substantially too cold (mean 49.60°C) is safer than approaching the 74.0°C threshold.
                Consequently, it consumes <strong>57.5% more cooling energy</strong> (100.16 vs 63.60) and incurs <strong>1,386.92 °C·steps of overcooling</strong>.
              </p>
            </div>
            <div className="mt-4 pt-4 border-t border-line font-mono text-[11px] text-amber-400">
              Energy delta: +57.5% Actuation
            </div>
          </div>

          <div className="p-6 border border-line bg-bg-2 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-bold text-accent">FINDING 03</span>
                <Badge variant="outline" size="sm">
                  DISTURBANCE
                </Badge>
              </div>
              <h4 className="font-display text-base font-bold text-fg mb-2">
                Chiller Degradation Robustness
              </h4>
              <p className="font-sans text-xs text-fg-soft leading-relaxed">
                When the step 10 hardware fault halves Zone 03 chiller effectiveness, the baseline rule-based
                controller exhibits a thermal transient spike to 68.78°C. PPO, already maintaining high thermal headroom (+8.77°C),
                absorbs the 50% capacity loss with zero safety boundary violations.
              </p>
            </div>
            <div className="mt-4 pt-4 border-t border-line font-mono text-[11px] text-accent">
              Safety Headroom: +8.77°C
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 border-l-4 border-accent bg-bg-2 relative">
          <div className="flex items-start gap-4">
            <Lightbulb className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-accent block mb-2">
                Core Systems Conclusion
              </span>
              <blockquote className="font-display text-lg sm:text-xl font-bold text-fg leading-relaxed mb-3">
                &quot;The next optimization frontier is not simply better thermal control.
                It is better thermal control per unit of cooling energy.&quot;
              </blockquote>
              <p className="font-sans text-xs sm:text-sm text-fg-soft leading-relaxed">
                ADCTM demonstrates that naive reinforcement learning agents readily discover safety-first policies
                by aggressively overcooling. Achieving industrial sustainability requires multi-objective Pareto optimization,
                asymmetric temperature deadband rewards, and explicit chiller actuator slew-rate constraints.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
