"use client";

import * as React from "react";

import { Container } from "@/shared/components/Container";
import { cn } from "@/shared/ui";
import Image from "next/image";

const NAVY = "#0a1d37";
const SLOT_BG = "#f3f4f6";

const COURTS = [
  {
    id: "1",
    title: "Terrain 1 : Championnat",
    subtitle: "Vitre panoramique • Gazon premium",
  },
  {
    id: "2",
    title: "Terrain 2 : Performance",
    subtitle: "Intérieur climatisé",
  },
  {
    id: "3",
    title: "Terrain 3 : Exécutif",
    subtitle: "Accès privé • Proximité du salon",
  },
] as const;

const DAY_LABELS = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"] as const;
const MONTHS_FR = [
  "janv.",
  "févr.",
  "mars",
  "avr.",
  "mai",
  "juin",
  "juil.",
  "août",
  "sept.",
  "oct.",
  "nov.",
  "déc.",
] as const;

type DailySlot = {
  start: string;
  end: string;
  available: boolean;
  minutesFromMidnight: number;
};

function parseISODate(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function toISODate(d: Date): string {
  const y = d.getFullYear();
  const mo = String(d.getMonth() + 1).padStart(2, "0");
  const da = String(d.getDate()).padStart(2, "0");
  return `${y}-${mo}-${da}`;
}

function startOfMondayWeek(d: Date): Date {
  const copy = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const day = copy.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  copy.setDate(copy.getDate() + diff);
  return copy;
}

function addDays(d: Date, n: number): Date {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}

function slotDurationMinutes(start: string, end: string): number {
  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);
  return eh * 60 + em - (sh * 60 + sm);
}

function formatHeaderDate(dateISO: string, courtShort: string): string {
  const d = parseISODate(dateISO);
  const dayName = DAY_LABELS[d.getDay()];
  const day = d.getDate();
  const mon = MONTHS_FR[d.getMonth()];
  return `${dayName} ${day} ${mon}. · ${courtShort}`;
}

function formatBadgeDay(dateISO: string): { day: string; month: string } {
  const d = parseISODate(dateISO);
  return {
    day: String(d.getDate()).padStart(2, "0"),
    month: MONTHS_FR[d.getMonth()].replace(".", "").toUpperCase(),
  };
}

function seededUnavailable(dateISO: string): Set<string> {
  let seed = 0;
  for (let i = 0; i < dateISO.length; i += 1) seed = (seed * 31 + dateISO.charCodeAt(i)) % 997;
  const picks = new Set<string>();
  const startMinutes = 7 * 60;
  const endMinutes = 22 * 60 + 30;
  const step = 30;
  const slotCount = Math.floor((endMinutes - startMinutes) / step);
  const blocked = 8 + (seed % 6);
  for (let i = 0; i < blocked; i += 1) {
    const idx = (seed + i * 11) % slotCount;
    const t = startMinutes + idx * step;
    const hh = String(Math.floor(t / 60)).padStart(2, "0");
    const mm = String(t % 60).padStart(2, "0");
    picks.add(`${hh}:${mm}`);
  }
  return picks;
}

function addMinutesTime(time: string, minutes: number): string {
  const [hh, mm] = time.split(":").map((x) => Number(x));
  const total = hh * 60 + mm + minutes;
  const nh = Math.floor((total % (24 * 60)) / 60);
  const nm = total % 60;
  return `${String(nh).padStart(2, "0")}:${String(nm).padStart(2, "0")}`;
}

function getDailySlots(dateISO: string): DailySlot[] {
  const startMinutes = 7 * 60;
  const endMinutes = 22 * 60 + 30;
  const step = 30;
  const unavailable = seededUnavailable(dateISO);
  const out: DailySlot[] = [];
  for (let t = startMinutes; t < endMinutes; t += step) {
    const hh = String(Math.floor(t / 60)).padStart(2, "0");
    const mm = String(t % 60).padStart(2, "0");
    const start = `${hh}:${mm}`;
    const end = addMinutesTime(start, step);
    out.push({
      start,
      end,
      available: !unavailable.has(start),
      minutesFromMidnight: t,
    });
  }
  return out;
}

function groupSlots(slots: DailySlot[]) {
  const morning: DailySlot[] = [];
  const afternoon: DailySlot[] = [];
  const evening: DailySlot[] = [];
  for (const s of slots) {
    const h = Math.floor(s.minutesFromMidnight / 60);
    if (h < 12) morning.push(s);
    else if (h < 17) afternoon.push(s);
    else evening.push(s);
  }
  return { morning, afternoon, evening };
}

function priceForSlot(): number {
  return 45;
}

function IconCalendar({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M3 10h18" />
    </svg>
  );
}

function IconCheck({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function IconLiveCheck({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export default function ClientReservationPage() {
  const [date, setDate] = React.useState<string>(() => todayISO());
  const [courtId, setCourtId] = React.useState<string>("1");
  const [selectedStart, setSelectedStart] = React.useState<string | null>(null);
  const [lastSubmitted, setLastSubmitted] = React.useState<string | null>(null);

  const slots = React.useMemo(() => getDailySlots(date), [date]);
  const grouped = React.useMemo(() => groupSlots(slots), [slots]);
  const selectedSlot = React.useMemo(
    () => slots.find((s) => s.start === selectedStart) ?? null,
    [slots, selectedStart],
  );
  const selectedCourt = COURTS.find((c) => c.id === courtId) ?? COURTS[0];
  const totalDt = priceForSlot();
  const weekStart = React.useMemo(() => startOfMondayWeek(parseISODate(date)), [date]);
  const weekDays = React.useMemo(
    () => Array.from({ length: 7 }, (_, i) => addDays(weekStart, i)),
    [weekStart],
  );

  const courtShortLabel = `Terrain ${courtId}`;

  return (
    <Container className="py-8 pb-32 sm:pb-36">
      <header className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-2xl">
          <h1
            className="text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: NAVY }}
          >
            Réservez votre partie de précision
          </h1>
          <p className="mt-3 text-base leading-relaxed text-zinc-600 sm:text-lg">
            Découvrez des terrains de padel de classe mondiale conçus pour une performance
            de haut niveau. Sélectionnez votre terrain et votre créneau horaire ci-dessous.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2 self-start rounded-xl bg-sky-50 px-3 py-2.5 text-xs font-semibold text-sky-900 shadow-sm ring-1 ring-sky-100 sm:text-sm">
          <IconLiveCheck className="text-sky-600" />
          <span className="leading-tight">
            Statut en direct : <span className="text-sky-950">4 terrains</span> disponibles
            actuellement
          </span>
        </div>
      </header>

      <div className="relative mb-8 h-44 overflow-hidden rounded-2xl shadow-md ring-1 ring-zinc-200/80 sm:h-52 lg:mb-10 lg:h-60">
        <Image
          src="/reserv.png"
          alt="Terrains de padel intérieurs — Espace Ramez"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/55 via-transparent to-transparent" />
        <p className="absolute bottom-3 left-4 text-sm font-semibold text-white sm:bottom-4 sm:left-5 sm:text-base">
          Terrains intérieurs premium
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,320px)_1fr] lg:items-start xl:grid-cols-[minmax(0,340px)_1fr]">
        <aside className="space-y-6">
          <div className="rounded-2xl border border-zinc-100 bg-white p-5 shadow-[0_4px_24px_rgba(0,0,0,0.06)] sm:p-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#0a1d37]">
              <IconCalendar className="text-zinc-500" />
              Choisir une date
            </div>
            <div className="mt-4 flex justify-between gap-1 overflow-x-auto pb-1">
              {weekDays.map((d) => {
                const iso = toISODate(d);
                const selected = iso === date;
                return (
                  <button
                    key={iso}
                    type="button"
                    onClick={() => {
                      setDate(iso);
                      setSelectedStart(null);
                    }}
                    className="flex min-w-11 flex-col items-center gap-1.5 rounded-xl px-1 py-1 transition-colors"
                  >
                    <span className="text-[10px] font-medium uppercase tracking-wide text-zinc-400">
                      {DAY_LABELS[d.getDay()]}
                    </span>
                    <span
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-xl text-sm font-bold transition-all",
                        selected
                          ? "bg-[#0a1d37] text-white shadow-md"
                          : "text-[#0a1d37] hover:bg-zinc-50",
                      )}
                    >
                      {d.getDate()}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-100 bg-white p-5 shadow-[0_4px_24px_rgba(0,0,0,0.06)] sm:p-6">
            <h2 className="text-sm font-semibold text-[#0a1d37]">Terrains</h2>
            <div className="mt-4 space-y-3">
              {COURTS.map((c) => {
                const active = courtId === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setCourtId(c.id);
                      setSelectedStart(null);
                    }}
                    className={cn(
                      "flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-all",
                      active
                        ? "border-[#0a1d37] bg-sky-50/40 shadow-sm ring-1 ring-[#0a1d37]/15"
                        : "border-zinc-200 bg-white hover:border-zinc-300",
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border",
                        active
                          ? "border-[#0a1d37] bg-[#0a1d37] text-white"
                          : "border-zinc-200 bg-zinc-50 text-transparent",
                      )}
                    >
                      {active ? <IconCheck /> : <span className="size-4" />}
                    </span>
                    <span>
                      <span className="block text-sm font-bold text-[#0a1d37]">{c.title}</span>
                      <span className="mt-1 block text-xs leading-snug text-zinc-500">
                        {c.subtitle}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        <section
          className="rounded-2xl border border-zinc-100 p-5 shadow-inner sm:p-6 lg:p-8"
          style={{ backgroundColor: SLOT_BG }}
        >
          <div className="flex flex-col gap-3 border-b border-zinc-200/80 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#0a1d37] sm:text-xl">Créneaux disponibles</h2>
              <p className="mt-1 text-sm text-zinc-500">
                {formatHeaderDate(date, courtShortLabel)}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-500">
              <span className="inline-flex items-center gap-2">
                <span className="h-3.5 w-3.5 rounded border border-zinc-200 bg-white shadow-sm" />
                Libre
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-3.5 w-3.5 rounded bg-zinc-300/90" />
                Réservé
              </span>
            </div>
          </div>

          <SlotGroup label="Sessions matin" slots={grouped.morning} selectedStart={selectedStart} onSelect={setSelectedStart} />
          <SlotGroup
            label="Sessions après-midi"
            slots={grouped.afternoon}
            selectedStart={selectedStart}
            onSelect={setSelectedStart}
          />
          <SlotGroup label="Sessions soir" slots={grouped.evening} selectedStart={selectedStart} onSelect={setSelectedStart} />

          {lastSubmitted ? (
            <p className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
              {lastSubmitted}
            </p>
          ) : null}
        </section>
      </div>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-4 pb-4 sm:px-6">
        <div
          className="pointer-events-auto flex w-full max-w-4xl flex-col gap-3 rounded-2xl px-4 py-4 shadow-xl sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6 sm:py-4"
          style={{ backgroundColor: NAVY }}
        >
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-white text-center leading-none shadow-sm">
              <span className="text-lg font-bold text-[#0a1d37]">{formatBadgeDay(date).day}</span>
              <span className="mt-1 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                {formatBadgeDay(date).month}
              </span>
            </div>
            <div>
              <p className="text-lg font-bold text-white sm:text-xl">
                Total : {totalDt.toFixed(2).replace(".", ",")} DT
              </p>
              <p className="mt-0.5 text-sm text-sky-200/95">
                {selectedCourt.title.split(":")[0]?.trim()} •{" "}
                {selectedSlot
                  ? `Session de ${selectedSlot.start} (${slotDurationMinutes(selectedSlot.start, selectedSlot.end)} min)`
                  : "Aucun créneau sélectionné"}
              </p>
            </div>
          </div>
          <button
            type="button"
            disabled={!selectedSlot}
            onClick={() => {
              if (!selectedSlot) return;
              setLastSubmitted(
                `Réservation confirmée (démo) · ${formatHeaderDate(date, courtShortLabel)} · ${selectedSlot.start}–${selectedSlot.end} · ${selectedCourt.title} · ${totalDt} DT`,
              );
            }}
            className={cn(
              "h-12 shrink-0 rounded-xl px-8 text-sm font-bold transition-opacity sm:px-10",
              selectedSlot
                ? "bg-white text-[#0a1d37] hover:opacity-95"
                : "cursor-not-allowed bg-white/25 text-white/60",
            )}
          >
            Confirmer la réservation
          </button>
        </div>
      </div>

      <section className="mt-16 border-t border-zinc-200 pt-14">
        <h2 className="text-2xl font-bold tracking-tight text-[#0a1d37] sm:text-3xl">
          Nos installations d&apos;élite
        </h2>
        <div className="mt-8 flex flex-col gap-4 lg:grid lg:grid-cols-4 lg:grid-rows-2 lg:gap-4">
          <div className="relative min-h-[220px] overflow-hidden rounded-2xl sm:min-h-[280px] lg:col-span-2 lg:row-span-2 lg:min-h-[300px]">
            <Image
              src="/reserv.png"
              alt="Vue des terrains — Espace Ramez"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />
            <p className="absolute bottom-4 left-4 text-sm font-semibold text-white sm:bottom-5 sm:left-5 sm:text-base">
              L&apos;arène panoramique
            </p>
          </div>
          <div className="relative min-h-[180px] overflow-hidden rounded-2xl bg-zinc-100 lg:row-span-2 lg:min-h-0">
            <Image
              src="/equip.png"
              alt="Équipement padel — raquettes et accessoires"
              fill
              className="object-cover object-[20%_center] sm:object-[15%_center]"
              sizes="(max-width: 1024px) 100vw, 25vw"
            />
            <div className="absolute inset-0 bg-linear-to-b from-black/25 via-transparent to-black/40" />
            <div className="absolute inset-0 flex items-end justify-center p-4">
              <span className="text-center text-xs font-semibold uppercase tracking-wider text-white drop-shadow-md">
                Raquettes & équipement
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:contents">
            <div className="relative min-h-[120px] overflow-hidden rounded-2xl bg-zinc-900">
              <Image
                src="/equip.png"
                alt="Espace salon et détente"
                fill
                className="object-cover object-[85%_35%] sm:object-[90%_30%]"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute inset-0 flex items-end p-3">
                <span className="text-xs font-medium text-white drop-shadow">Salon premium</span>
              </div>
            </div>
            <div className="relative min-h-[120px] overflow-hidden rounded-2xl bg-black">
              <Image
                src="/equip.png"
                alt="Balles et matériel de jeu"
                fill
                className="object-cover object-[70%_90%] sm:object-[65%_95%]"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="rounded-full bg-yellow-300/95 px-3 py-2 text-xs font-bold text-yellow-950 shadow-lg ring-2 ring-black/20">
                  Balles match
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Container>
  );
}

function SlotGroup({
  label,
  slots,
  selectedStart,
  onSelect,
}: {
  label: string;
  slots: DailySlot[];
  selectedStart: string | null;
  onSelect: (start: string) => void;
}) {
  if (slots.length === 0) return null;
  return (
    <div className="mt-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
        {label}
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {slots.map((s) => (
          <SlotCell key={s.start} slot={s} selected={selectedStart === s.start} onSelect={onSelect} />
        ))}
      </div>
    </div>
  );
}

function SlotCell({
  slot,
  selected,
  onSelect,
}: {
  slot: DailySlot;
  selected: boolean;
  onSelect: (start: string) => void;
}) {
  if (!slot.available) {
    return (
      <div className="rounded-xl bg-zinc-300/80 px-3 py-3 text-center opacity-90">
        <p className="text-sm font-semibold text-zinc-500">{slot.start}</p>
        <p className="mt-0.5 text-[11px] font-medium text-zinc-500">Réservé</p>
      </div>
    );
  }
  return (
    <button
      type="button"
      onClick={() => onSelect(slot.start)}
      className={cn(
        "rounded-xl border px-3 py-3 text-center transition-all",
        selected
          ? "border-[#0a1d37] bg-[#0a1d37] text-white shadow-md"
          : "border-zinc-200 bg-white text-[#0a1d37] shadow-sm hover:border-zinc-300 hover:shadow",
      )}
    >
      <p className="text-sm font-semibold">{slot.start}</p>
      <p className={cn("mt-0.5 text-[11px] font-medium", selected ? "text-sky-100" : "text-zinc-500")}>
        {selected ? "Sélectionné" : "Disponible"}
      </p>
    </button>
  );
}

function todayISO() {
  return toISODate(new Date());
}
