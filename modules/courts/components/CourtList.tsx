import type { Court } from "../types";
import { CourtCard } from "./CourtCard";

export type CourtListProps = {
  courts: Court[];
  onBook?: (court: Court) => void;
};

export function CourtList({ courts, onBook }: CourtListProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {courts.map((court) => (
        <CourtCard key={court.id} court={court} onBook={onBook} />
      ))}
    </div>
  );
}

