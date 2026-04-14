"use client";

import * as React from "react";

import { cn } from "./utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color-mix(in_srgb,var(--accent,#2563EB),transparent_70%)] disabled:pointer-events-none disabled:opacity-50",
        size === "sm" ? "h-9 px-3 text-sm" : "h-11 px-4 text-sm",
        variant === "primary" &&
          "bg-(--accent,#2563EB) text-white hover:opacity-90",
        variant === "secondary" &&
          "bg-zinc-900 text-white hover:bg-zinc-800",
        variant === "ghost" &&
          "bg-transparent text-zinc-900 hover:bg-zinc-100",
        className,
      )}
      {...props}
    />
  );
}

