"use client";

import type { Court } from "../types";
import { Button, Card, CardContent, CardHeader, CardTitle } from "@/shared/ui";

export type CourtCardProps = {
  court: Court;
  onBook?: (court: Court) => void;
};

export function CourtCard({ court, onBook }: CourtCardProps) {
  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle className="flex items-center justify-between gap-3">
          <span className="truncate">{court.name}</span>
          <span className="shrink-0 rounded-full bg-[color-mix(in_srgb,var(--accent,#2563EB),transparent_88%)] px-3 py-1 text-sm font-semibold text-(--accent,#2563EB)">
            {court.pricePerHour} DT/h
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate text-sm text-zinc-600">{court.location}</p>
          <p className="mt-1 text-xs text-zinc-500">
            Paiement sur place · Annulation flexible
          </p>
        </div>
        <Button onClick={() => onBook?.(court)}>Réserver</Button>
      </CardContent>
    </Card>
  );
}

