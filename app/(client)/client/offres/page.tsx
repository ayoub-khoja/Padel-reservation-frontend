import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

import { Container } from "@/shared/components/Container";

export const metadata: Metadata = {
  title: "Offres & réductions · Espace Ramez",
  description: "Offres du moment, packs et codes promotionnels.",
};

const OFFERS = [
  {
    title: "Pack 10 séances",
    body: "Économisez 12% sur vos réservations. Valable 60 jours.",
    badge: "-12%",
  },
  {
    title: "Happy hours",
    body: "Réductions sur les créneaux 07:00–11:00 en semaine.",
    badge: "Matin",
  },
  {
    title: "Étudiants",
    body: "Tarif préférentiel sur présentation d’une carte valide.",
    badge: "Campus",
  },
] as const;

export default function ClientOffresPage() {
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden border-b border-zinc-200">
        <div className="relative h-[240px] sm:h-[300px] lg:h-[340px]">
          <Image
            src="/HomeClient.png"
            alt="Offres et réductions — Espace Ramez"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-linear-to-b from-[#030712]/85 via-[#0a1628]/70 to-[#030712]/85"
            aria-hidden
          />
        </div>

        <Container className="relative -mt-16 pb-10 sm:-mt-20 sm:pb-12">
          <div className="rounded-3xl border border-white/15 bg-white/95 p-6 shadow-[0_12px_50px_rgba(0,0,0,0.18)] backdrop-blur-md sm:p-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-700/90 sm:text-xs">
              Offres & réductions
            </p>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#0a1f3d] sm:text-4xl">
              Optimisez vos sessions.
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-600 sm:text-lg">
              Packs multi-séances, happy hours, avantages étudiants — choisissez l’offre
              qui correspond à votre rythme.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {OFFERS.map((o) => (
                <div
                  key={o.title}
                  className="group rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-base font-bold tracking-tight text-[#0a1f3d]">
                      {o.title}
                    </p>
                    <span className="rounded-full bg-[#EBF2FF] px-2.5 py-1 text-[11px] font-bold text-[#0a1f3d] ring-1 ring-[#0a1f3d]/10">
                      {o.badge}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">{o.body}</p>
                  <div className="mt-5 h-px w-full bg-zinc-100" />
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                    Conditions premium
                  </p>
                  <p className="mt-2 text-sm font-medium text-zinc-600">
                    Annulation flexible · Support 7j/7
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-4 text-sm text-zinc-600 sm:px-5">
                Astuce : ajoutez un pack au panier avant de confirmer une réservation.
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/client/panier"
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-zinc-200 bg-white px-5 text-sm font-semibold text-[#0a1f3d] transition-colors hover:bg-zinc-50"
                >
                  Aller au panier
                </Link>
                <Link
                  href="/client/reservation"
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-[#0a1f3d] px-5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
                >
                  Réserver maintenant
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

