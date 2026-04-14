"use client";

import * as React from "react";

import type { Reservation, ReservationStatus } from "../mock";
import { Button, Card, CardContent, CardHeader, CardTitle } from "@/shared/ui";

function StatusPill({ status }: { status: ReservationStatus }) {
  const styles =
    status === "confirmed"
      ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20"
      : status === "cancelled"
        ? "bg-zinc-100 text-zinc-700 ring-zinc-600/20"
        : "bg-amber-50 text-amber-700 ring-amber-600/20";

  const label =
    status === "confirmed"
      ? "Confirmée"
      : status === "cancelled"
        ? "Annulée"
        : "En attente";

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${styles}`}
    >
      {label}
    </span>
  );
}

export function AdminReservations({ reservations }: { reservations: Reservation[] }) {
  const [items, setItems] = React.useState<Reservation[]>(reservations);

  function updateStatus(id: string, status: ReservationStatus) {
    setItems((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Réservations</CardTitle>
        <p className="text-sm text-zinc-500">Gestion mock (sans API)</p>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="text-xs uppercase tracking-wide text-zinc-500">
              <tr className="border-b border-zinc-200">
                <th className="py-3 pr-4">Client</th>
                <th className="py-3 pr-4">Terrain</th>
                <th className="py-3 pr-4">Créneau</th>
                <th className="py-3 pr-4">Prix</th>
                <th className="py-3 pr-4">Statut</th>
                <th className="py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {items.map((r) => (
                <tr key={r.id} className="hover:bg-zinc-50">
                  <td className="py-3 pr-4 font-medium text-zinc-900">
                    {r.customerName}
                  </td>
                  <td className="py-3 pr-4 text-zinc-700">{r.courtName}</td>
                  <td className="py-3 pr-4 text-zinc-700">
                    {r.draft.date} · {r.draft.startTime} → {r.draft.endTime}
                  </td>
                  <td className="py-3 pr-4 text-zinc-700">{r.price} DT</td>
                  <td className="py-3 pr-4">
                    <StatusPill status={r.status} />
                  </td>
                  <td className="py-3 text-right">
                    <div className="inline-flex items-center gap-2">
                      <Button
                        size="sm"
                        onClick={() => updateStatus(r.id, "confirmed")}
                        disabled={r.status === "confirmed"}
                      >
                        Confirmer
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => updateStatus(r.id, "cancelled")}
                        disabled={r.status === "cancelled"}
                      >
                        Annuler
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
              {items.length === 0 ? (
                <tr>
                  <td className="py-6 text-zinc-600" colSpan={6}>
                    Aucune réservation.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

