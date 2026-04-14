"use client";

import * as React from "react";

import { cn } from "@/shared/ui";

export type DonutSlice = {
  label: string;
  value: number;
  color: string;
};

export type DonutChartProps = {
  title: string;
  subtitle?: string;
  totalLabel: string;
  slices: DonutSlice[];
  className?: string;
};

function sum(values: number[]) {
  return values.reduce((a, b) => a + b, 0);
}

export function DonutChart({
  title,
  subtitle,
  totalLabel,
  slices,
  className,
}: DonutChartProps) {
  const size = 220;
  const stroke = 18;
  const r = (size - stroke) / 2;
  const c = size / 2;
  const circumference = 2 * Math.PI * r;
  const total = sum(slices.map((s) => s.value)) || 1;

  let offset = 0;

  return (
    <div className={cn("flex flex-col items-center", className)}>
      <div className="text-center">
        <p className="text-sm font-semibold text-zinc-900">{title}</p>
        {subtitle ? (
          <p className="mt-0.5 text-xs text-zinc-500">{subtitle}</p>
        ) : null}
      </div>

      <div className="relative mt-4">
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label="donut chart">
          <circle
            cx={c}
            cy={c}
            r={r}
            fill="none"
            stroke="#E5E7EB"
            strokeWidth={stroke}
          />

          {slices.map((s) => {
            const ratio = s.value / total;
            const dash = ratio * circumference;
            const gap = circumference - dash;

            const el = (
              <circle
                key={s.label}
                cx={c}
                cy={c}
                r={r}
                fill="none"
                stroke={s.color}
                strokeWidth={stroke}
                strokeDasharray={`${dash} ${gap}`}
                strokeDashoffset={-offset}
                strokeLinecap="round"
                transform={`rotate(-90 ${c} ${c})`}
              />
            );

            offset += dash;
            return el;
          })}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <p className="text-xl font-semibold tracking-tight text-zinc-900">
            {totalLabel}
          </p>
          <p className="text-xs text-zinc-500">{subtitle ?? "Vue globale"}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs text-zinc-600">
        {slices.map((s) => (
          <div key={s.label} className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

