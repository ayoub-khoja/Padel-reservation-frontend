"use client";

import * as React from "react";

import { cn } from "./utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, type = "text", ...props }: InputProps) {
  return (
    <input
      type={type}
      className={cn(
        "h-11 w-full rounded-xl border border-zinc-200 bg-white px-3 text-sm text-zinc-900 shadow-sm outline-none placeholder:text-zinc-400 focus:border-(--accent,#2563EB) focus:ring-4 focus:ring-[color-mix(in_srgb,var(--accent,#2563EB),transparent_90%)]",
        className,
      )}
      {...props}
    />
  );
}

