import React from 'react';
import { ArchitectureNode, ArchitectureDataFlow } from '@/types/project';
import { ArrowDown, ArrowRight, Layers, Cpu, Radio, ShieldCheck, Activity } from 'lucide-react';
import { AdctmControlLoopSvg } from '@/components/ui/AdctmControlLoopSvg';
import { SpacecraftAvionicsSvg } from '@/components/ui/SpacecraftAvionicsSvg';

interface ArchitectureDiagramProps {
  projectSlug?: string;
  summary: string;
  nodes: ArchitectureNode[];
  dataFlows: ArchitectureDataFlow[];
  componentRelationships: string;
}

const nodeIcons: Record<string, React.ReactNode> = {
  ingest: <Radio className="w-4 h-4 text-accent" />,
  preprocess: <Activity className="w-4 h-4 text-accent" />,
  tgn_encoder: <Cpu className="w-4 h-4 text-accent" />,
  reasoning: <Layers className="w-4 h-4 text-accent" />,
  action_bus: <ShieldCheck className="w-4 h-4 text-accent" />,
};

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({
  projectSlug,
  summary,
  nodes,
  dataFlows,
  componentRelationships,
}) => {
  if (projectSlug === 'adctm') {
    return (
      <div className="space-y-6">
        <AdctmControlLoopSvg />
      </div>
    );
  }

  if (projectSlug === 'self-aware-spacecraft') {
    return (
      <div className="space-y-6">
        <SpacecraftAvionicsSvg />
      </div>
    );
  }

  return (
    <div className="bg-bg-2 border border-line p-6 sm:p-8 relative">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-line font-mono text-xs">
        <div className="flex items-center gap-2.5 text-fg-soft">
          <span className="w-2 h-2 rounded-full bg-accent inline-block" aria-hidden="true" />
          <span>SYSTEM ARCHITECTURE SCHEMATIC // PIPELINE</span>
        </div>
        <div className="text-fg-muted">
          STAGES: {nodes.length} · DETERMINISTIC PIPELINE
        </div>
      </div>

      <p className="text-sm text-fg-soft font-sans mb-8 leading-relaxed max-w-3xl">
        {summary}
      </p>

      <div className="space-y-4 lg:space-y-0 lg:grid lg:grid-cols-5 lg:gap-4 relative">
        {nodes.map((node, index) => (
          <React.Fragment key={node.id}>
            <div className="bg-bg border border-line hover:border-accent-line p-4 sm:p-5 flex flex-col justify-between relative transition-colors">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-accent">
                    {node.layer}
                  </span>
                  {nodeIcons[node.id] || <Cpu className="w-4 h-4 text-accent" />}
                </div>

                <h4 className="font-mono text-xs font-semibold text-fg mb-2">
                  {node.title}
                </h4>

                <p className="text-xs text-fg-soft font-sans leading-relaxed mb-4">
                  {node.description}
                </p>
              </div>

              {node.tech && node.tech.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-auto pt-3 border-t border-line">
                  {node.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[9px] font-mono text-fg-muted bg-bg-2 border border-line px-1.5 py-0.5"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {index < nodes.length - 1 && (
              <div className="flex items-center justify-center lg:hidden py-1 text-fg-muted">
                <ArrowDown className="w-4 h-4 text-accent" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="mt-8 pt-6 border-t border-line">
        <h5 className="font-mono text-xs uppercase tracking-widest text-fg-soft mb-3 flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-accent" aria-hidden="true" />
          Data Flow Pipelines
        </h5>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
          {dataFlows.map((flow, i) => (
            <div
              key={i}
              className="p-2.5 bg-bg border border-line flex items-center justify-between gap-2 text-fg-soft"
            >
              <div className="flex items-center gap-2">
                <span className="text-accent">{flow.from}</span>
                <ArrowRight className="w-3 h-3 text-fg-muted" />
                <span className="text-fg">{flow.to}</span>
              </div>
              <span className="text-[10px] text-fg-muted text-right">{flow.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 p-4 bg-bg border-l-2 border-accent text-xs font-sans text-fg-soft leading-relaxed">
        <span className="font-mono text-accent uppercase tracking-wider block mb-1">
          Component Topology Note:
        </span>
        {componentRelationships}
      </div>
    </div>
  );
};
