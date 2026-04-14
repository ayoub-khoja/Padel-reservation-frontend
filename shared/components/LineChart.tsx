"use client";

import * as React from "react";

import { cn } from "@/shared/ui";

export type LineChartProps = {
  data: number[];
  className?: string;
  height?: number;
};

function normalize(data: number[]) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  return { min, max, span };
}

export function LineChart({ data, className, height = 96 }: LineChartProps) {
  const width = 360;
  const pad = 8;

  const { min, span } = React.useMemo(() => normalize(data), [data]);
  const points = React.useMemo(() => {
    if (data.length === 0) return [];
    const step = (width - pad * 2) / Math.max(1, data.length - 1);
    return data.map((v, i) => {
      const x = pad + i * step;
      const t = (v - min) / span; // 0..1
      const y = pad + (1 - t) * (height - pad * 2);
      return { x, y };
    });
  }, [data, height, min, span]);

  const d = points
    .map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`)
    .join(" ");

  const area = points.length
    ? `${d} L ${points[points.length - 1]?.x.toFixed(2)} ${(height - pad).toFixed(2)} L ${points[0]?.x.toFixed(2)} ${(height - pad).toFixed(2)} Z`
    : "";

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={cn("w-full", className)}
      role="img"
      aria-label="chart"
    >
      <defs>
        <linearGradient id="accentFill" x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0%"
            stopColor="var(--accent,#2563EB)"
            stopOpacity="0.22"
          />
          <stop
            offset="100%"
            stopColor="var(--accent,#2563EB)"
            stopOpacity="0"
          />
        </linearGradient>
        <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <path d={area} fill="url(#accentFill)" />
      <path
        d={d}
        fill="none"
        stroke="var(--accent,#2563EB)"
        strokeWidth="2.5"
        strokeLinecap="round"
        filter="url(#softGlow)"
      />
    </svg>
  );
}

