 "use client";

import Link from "next/link";

import { Container } from "@/shared/components/Container";
import { useDjangoSession } from "@/shared/auth/useDjangoSession";

export function ClientAuthedHomeSections() {
  const { isAuthed } = useDjangoSession();
  if (!isAuthed) return null;

  return (
    <section className="border-t border-zinc-200 bg-white py-14 sm:py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-600/90 sm:text-xs">
              Offres & réductions
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0a1f3d] sm:text-4xl">
              Des packs pensés pour votre rythme.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
              Packs multi-sessions, happy hours, avantages étudiants… profitez d’un
              tarif intelligent sans compromis sur la qualité.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/client/offres"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-[#0a1f3d] px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                Parcourir les offres
              </Link>
              <Link
                href="/client/panier"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-zinc-200 bg-white px-6 text-sm font-semibold text-[#0a1f3d] transition-colors hover:bg-zinc-50"
              >
                Voir mon panier
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <article className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                Pack 10 séances
              </p>
              <p className="mt-3 text-2xl font-bold text-[#0a1f3d]">-12%</p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                Idéal pour jouer régulièrement et économiser sur le mois.
              </p>
            </article>
            <article className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                Happy hours
              </p>
              <p className="mt-3 text-2xl font-bold text-[#0a1f3d]">Matin</p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                Créneaux à prix réduit en semaine (07:00–11:00).
              </p>
            </article>
          </div>
        </div>
      </Container>
    </section>
  );
}

