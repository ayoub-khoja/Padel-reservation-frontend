"use client";

import * as React from "react";

import { cn } from "@/shared/ui";

export type BarSeries = {
  label: string;
  color: string;
  values: number[];
};

export type BarChartProps = {
  labels: string[];
  series: BarSeries[];
  className?: string;
  height?: number;
};

export function BarChart({ labels, series, className, height = 220 }: BarChartProps) {
  const width = 720;
  const padX = 24;
  const padTop = 18;
  const padBottom = 34;

  const all = series.flatMap((s) => s.values);
  const max = Math.max(1, ...all);

  const groupCount = labels.length;
  const barCount = series.length;
  const chartW = width - padX * 2;
  const chartH = height - padTop - padBottom;

  // spacing
  const groupGap = 14;
  const barGap = 6;
  const groupW =
    (chartW - groupGap * (groupCount - 1)) / Math.max(1, groupCount);
  const totalInnerGaps = barGap * Math.max(0, barCount - 1);
  const barW = (groupW - totalInnerGaps) / Math.max(1, barCount);

  const gridLines = 4;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={cn("w-full", className)}
      role="img"
      aria-label="bar chart"
    >
      {/* grid */}
      {Array.from({ length: gridLines + 1 }).map((_, i) => {
        const y = padTop + (chartH * i) / gridLines;
        return (
          <line
            key={i}
            x1={padX}
            x2={width - padX}
            y1={y}
            y2={y}
            stroke="#E5E7EB"
            strokeOpacity={0.6}
          />
        );
      })}

      {/* bars */}
      {labels.map((lbl, gi) => {
        const groupX = padX + gi * (groupW + groupGap);
        return (
          <g key={lbl}>
            {series.map((s, si) => {
              const v = s.values[gi] ?? 0;
              const h = (v / max) * chartH;
              const x = groupX + si * (barW + barGap);
              const y = padTop + (chartH - h);
              return (
                <rect
                  key={s.label}
                  x={x}
                  y={y}
                  width={barW}
                  height={h}
                  rx={8}
                  fill={s.color}
                />
              );
            })}

            <text
              x={groupX + groupW / 2}
              y={height - 12}
              textAnchor="middle"
              fontSize="12"
              fill="#6B7280"
            >
              {lbl}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

