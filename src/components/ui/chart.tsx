'use client';

import * as React from 'react';
import * as RechartsPrimitive from 'recharts';
import { cn } from '@/lib/utils';

export type ChartConfig = {
  [k in string]: {
    label?: React.ReactNode;
    icon?: React.ComponentType;
    color?: string;
  };
};

type ChartContextProps = {
  config: ChartConfig;
};

const ChartContext = React.createContext<ChartContextProps | null>(null);

export function useChart() {
  const context = React.useContext(ChartContext);
  if (!context) {
    throw new Error('useChart must be used within a <ChartContainer />');
  }
  return context;
}

export const ChartContainer = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<'div'> & {
    config: ChartConfig;
    children: React.ComponentProps<typeof RechartsPrimitive.ResponsiveContainer>['children'];
  }
>(({ id, className, children, config, ...props }, ref) => {
  const uniqueId = React.useId();
  const chartId = `chart-${id || uniqueId.replace(/:/g, '')}`;

  const cssVars = React.useMemo(() => {
    const vars: Record<string, string> = {};
    for (const [key, item] of Object.entries(config)) {
      if (item.color) {
        vars[`--color-${key}`] = item.color;
      }
    }
    return vars as React.CSSProperties;
  }, [config]);

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-chart={chartId}
        ref={ref}
        style={cssVars}
        className={cn(
          'flex w-full justify-center text-xs [&_.recharts-cartesian-axis-tick_text]:fill-fg-muted [&_.recharts-cartesian-grid_line[stroke="#ccc"]]:stroke-white/10 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-white/20 [&_.recharts-dot[stroke="#fff"]]:stroke-transparent [&_.recharts-layer]:outline-none [&_.recharts-surface]:outline-none',
          className
        )}
        {...props}
      >
        <RechartsPrimitive.ResponsiveContainer width="100%" height="100%">
          {children}
        </RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  );
});
ChartContainer.displayName = 'ChartContainer';

export const ChartTooltip = RechartsPrimitive.Tooltip;

interface TooltipPayloadItem {
  name?: string | number;
  dataKey?: string | number;
  value?: number | string;
  color?: string;
  payload?: Record<string, unknown>;
}

export const ChartTooltipContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<'div'> & {
    active?: boolean;
    payload?: TooltipPayloadItem[];
    label?: string | number;
    hideLabel?: boolean;
    valueFormatter?: (value: number | string, name: string) => string;
    labelFormatter?: (label: string | number) => React.ReactNode;
  }
>(
  (
    {
      active,
      payload,
      className,
      hideLabel = false,
      label,
      valueFormatter,
      labelFormatter,
    },
    ref
  ) => {
    const { config } = useChart();

    if (!active || !payload?.length) {
      return null;
    }

    const formattedLabel = labelFormatter ? labelFormatter(label ?? '') : label;

    return (
      <div
        ref={ref}
        className={cn(
          'min-w-[10rem] border border-line-strong bg-bg/95 backdrop-blur-md px-3 py-2.5 text-xs shadow-[0_8px_28px_rgba(0,0,0,0.65)]',
          className
        )}
      >
        {!hideLabel && formattedLabel !== undefined && formattedLabel !== '' && (
          <div className="mb-1.5 border-b border-white/10 pb-1 font-mono text-[11px] font-semibold text-fg">
            {formattedLabel}
          </div>
        )}
        <div className="grid gap-1.5">
          {payload.map((item, index) => {
            const key = String(item.dataKey || item.name || index);
            const itemConfig = config[key];
            const indicatorColor = item.color || itemConfig?.color || 'var(--accent)';
            const displayName = String(itemConfig?.label || item.name || key);
            const displayValue =
              item.value !== undefined && valueFormatter
                ? valueFormatter(item.value, key)
                : String(item.value ?? '');

            return (
              <div key={`${key}-${index}`} className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-fg-soft">
                  <span
                    className="h-2 w-2 shrink-0"
                    style={{ backgroundColor: indicatorColor }}
                  />
                  <span className="font-mono text-[11px]">{displayName}</span>
                </div>
                <span className="font-mono text-[11px] font-semibold tabular-nums text-fg">
                  {displayValue}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }
);
ChartTooltipContent.displayName = 'ChartTooltipContent';
