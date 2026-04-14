"use client";

import * as React from "react";

import type { ReservationDraft } from "../types";
import { Button, Card, CardContent, CardHeader, CardTitle, Input, Label } from "@/shared/ui";

export type ReservationFormProps = {
  courtName?: string;
  onSubmit?: (draft: ReservationDraft) => void;
};

function todayISO() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export function ReservationForm({ courtName, onSubmit }: ReservationFormProps) {
  const [date, setDate] = React.useState<string>(todayISO());
  const [startTime, setStartTime] = React.useState<string>("18:00");
  const [endTime, setEndTime] = React.useState<string>("19:00");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit?.({ date, startTime, endTime });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Réservation {courtName ? <span className="text-zinc-500">· {courtName}</span> : null}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form className="grid grid-cols-1 gap-4 sm:grid-cols-3" onSubmit={handleSubmit}>
          <div className="grid gap-2">
            <Label htmlFor="date">Date</Label>
            <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="start">Heure début</Label>
            <Input
              id="start"
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="end">Heure fin</Label>
            <Input id="end" type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
          </div>

          <div className="sm:col-span-3 flex items-center justify-end">
            <Button type="submit">Confirmer</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

