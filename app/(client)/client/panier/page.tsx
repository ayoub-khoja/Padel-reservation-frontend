import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

import { Container } from "@/shared/components/Container";

export const metadata: Metadata = {
  title: "Panier · Espace Ramez",
  description: "Vos réservations et achats en attente.",
};

export default function ClientPanierPage() {
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden border-b border-zinc-200">
        <div className="relative h-[220px] sm:h-[280px] lg:h-[320px]">
          <Image
            src="/reserv.png"
            alt="Panier — Espace Ramez"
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
              Panier
            </p>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#0a1f3d] sm:text-4xl">
              Finalisez votre session.
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-600 sm:text-lg">
              Récapitulatif des créneaux et options avant confirmation. (Démo — données
              statiques.)
            </p>

            <div className="mt-9 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-4">
                <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
                        Réservation
                      </p>
                      <p className="mt-2 text-lg font-bold text-[#0a1f3d]">
                        Terrain 1 — Panorama
                      </p>
                      <p className="mt-1 text-sm text-zinc-600">
                        Mar 19:30 — 21:00 · 90 min
                      </p>
                    </div>
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-900">
                      En attente
                    </span>
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    <div className="rounded-2xl bg-zinc-50 p-4">
                      <p className="text-xs font-semibold text-zinc-500">Prix</p>
                      <p className="mt-1 text-sm font-bold text-[#0a1f3d]">45 DT</p>
                    </div>
                    <div className="rounded-2xl bg-zinc-50 p-4">
                      <p className="text-xs font-semibold text-zinc-500">Balles</p>
                      <p className="mt-1 text-sm font-bold text-[#0a1f3d]">Inclus</p>
                    </div>
                    <div className="rounded-2xl bg-zinc-50 p-4">
                      <p className="text-xs font-semibold text-zinc-500">Coaching</p>
                      <p className="mt-1 text-sm font-bold text-[#0a1f3d]">Option</p>
                    </div>
                    <div className="rounded-2xl bg-zinc-50 p-4">
                      <p className="text-xs font-semibold text-zinc-500">Total</p>
                      <p className="mt-1 text-sm font-bold text-[#0a1f3d]">45 DT</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-bold text-[#0a1f3d]">Code promo</p>
                      <p className="mt-2 text-sm text-zinc-600">
                        Ajoutez un code depuis{" "}
                        <Link
                          href="/client/offres"
                          className="font-semibold text-sky-700 hover:underline"
                        >
                          Offres & réductions
                        </Link>
                        .
                      </p>
                    </div>
                    <span className="rounded-full bg-[#EBF2FF] px-3 py-1 text-[11px] font-bold text-[#0a1f3d] ring-1 ring-[#0a1f3d]/10">
                      -12%
                    </span>
                  </div>
                </div>
              </div>

              <aside className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6 shadow-sm sm:p-7">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">
                  Paiement
                </p>
                <p className="mt-3 text-2xl font-bold text-[#0a1f3d]">45,00 DT</p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Paiement sécurisé. Confirmation instantanée après validation.
                </p>

                <div className="mt-6 space-y-3">
                  <button
                    type="button"
                    className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#0a1f3d] px-5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
                  >
                    Confirmer (démo)
                  </button>
                  <Link
                    href="/client/reservation"
                    className="inline-flex h-11 w-full items-center justify-center rounded-xl border border-zinc-200 bg-white px-5 text-sm font-semibold text-[#0a1f3d] transition-colors hover:bg-zinc-50"
                  >
                    Ajouter un créneau
                  </Link>
                </div>

                <div className="mt-6 rounded-2xl border border-zinc-200 bg-white px-4 py-4 text-sm text-zinc-600">
                  Support premium · Annulation flexible · Facture par e-mail
                </div>
              </aside>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

