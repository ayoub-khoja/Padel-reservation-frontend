import type { ReservationDraft } from "./types";

export type ReservationStatus = "pending" | "confirmed" | "cancelled";

export interface Reservation {
  id: string;
  courtId: string;
  courtName: string;
  customerName: string;
  status: ReservationStatus;
  draft: ReservationDraft;
  price: number;
}

export const mockReservations: Reservation[] = [
  {
    id: "res-1",
    courtId: "court-1",
    courtName: "Padel Central",
    customerName: "Ahmed",
    status: "pending",
    draft: { date: "2026-04-10", startTime: "18:00", endTime: "19:00" },
    price: 60,
  },
  {
    id: "res-2",
    courtId: "court-2",
    courtName: "Green Smash Club",
    customerName: "Seif",
    status: "confirmed",
    draft: { date: "2026-04-12", startTime: "20:00", endTime: "21:00" },
    price: 75,
  },
  {
    id: "res-3",
    courtId: "court-3",
    courtName: "Sunset Padel",
    customerName: "Wiem",
    status: "cancelled",
    draft: { date: "2026-04-03", startTime: "17:00", endTime: "18:30" },
    price: 83,
  },
];

