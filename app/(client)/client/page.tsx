import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

import { Container } from "@/shared/components/Container";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui";
import { ClientAuthedHomeSections } from "@/shared/components/ClientAuthedHomeSections";

export const metadata: Metadata = {
  title: "Accueil · Espace Ramez",
  description:
    "Découvrez Espace Ramez : padel, terrains premium et réservation en ligne.",
};

function IconUsers({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function IconCoffee({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
      <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
      <line x1="6" x2="6" y1="2" y2="4" />
      <line x1="10" x2="10" y1="2" y2="4" />
      <line x1="14" x2="14" y1="2" y2="4" />
    </svg>
  );
}

function IconVideo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
      <rect x="2" y="6" width="14" height="12" rx="2" />
    </svg>
  );
}

function IconZap({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
    </svg>
  );
}

function IconCreditCard({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <line x1="2" x2="22" y1="10" y2="10" />
    </svg>
  );
}

function IconBell({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  );
}

function IconRacketDecor({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="120"
      height="120"
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden
    >
      <ellipse
        cx="52"
        cy="48"
        rx="28"
        ry="34"
        transform="rotate(-25 52 48)"
        stroke="currentColor"
        strokeWidth="1.25"
        opacity="0.35"
      />
      <path
        d="M72 62 L102 108"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.35"
      />
      <ellipse
        cx="52"
        cy="48"
        rx="22"
        ry="27"
        transform="rotate(-25 52 48)"
        stroke="currentColor"
        strokeWidth="0.75"
        opacity="0.2"
      />
    </svg>
  );
}

function Feature({
  title,
  body,
}: {
  title: string;
  body: string;
}) {
  return (
    <Card className="transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-md">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-zinc-600">{body}</p>
      </CardContent>
    </Card>
  );
}

export default function ClientHomePage() {
  return (
    <div className="bg-white">
      <section className="relative min-h-[calc(100dvh-5.5rem)] w-full overflow-hidden sm:min-h-[calc(100dvh-6rem)]">
        <Image
          src="/HomeClient.png"
          alt="Terrain de padel intérieur — Espace Ramez"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-linear-to-b from-[#030712]/88 via-[#0a1628]/72 to-[#030712]/85"
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-1 flex justify-center pt-6 sm:pt-10">
          <p className="max-w-[95vw] text-center text-[0.65rem] font-bold uppercase tracking-[0.28em] text-zinc-300/95 sm:text-xs sm:tracking-[0.38em]">
            Espace Ramez
          </p>
        </div>

        <div className="relative z-2 mx-auto flex min-h-[calc(100dvh-5.5rem)] w-full max-w-6xl flex-col justify-center px-4 pb-16 pt-20 sm:min-h-[calc(100dvh-6rem)] sm:px-8 sm:pb-24 sm:pt-24 lg:px-10">
          <div className="max-w-xl lg:max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-300/95 sm:text-xs sm:tracking-[0.24em]">
              Le nouveau standard de jeu
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Précision performance.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-100/95 sm:text-lg">
              Découvrez le sport qui connaît la plus forte croissance au monde dans un
              club conçu pour l&apos;athlète exigeant. Une technologie de terrain avancée
              rencontre une hospitalité de luxe.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/client/reservation"
                className="inline-flex h-12 items-center justify-center rounded-xl bg-white px-7 text-sm font-semibold text-[#0a1f3d] shadow-sm transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:h-11"
              >
                Réserver un terrain
              </Link>
              <Link
                href="/client/offres"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-white/85 bg-white/5 px-7 text-sm font-semibold text-white backdrop-blur-[2px] transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 sm:h-11"
              >
                Voir les offres
              </Link>
              <Link
                href="#installations"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-white/85 bg-white/5 px-7 text-sm font-semibold text-white backdrop-blur-[2px] transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 sm:h-11"
              >
                Explorer le club
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ClientAuthedHomeSections />

      <section
        id="installations"
        className="relative border-t border-zinc-100 bg-zinc-50/90 py-14 sm:py-20"
      >
        <Container>
          <div className="relative mb-10 max-w-3xl pr-16 sm:pr-24 lg:pr-32">
            <h2 className="text-3xl font-bold tracking-tight text-[#0a1f3d] sm:text-4xl">
              Installations exceptionnelles
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
              Nous offrons un écosystème de performance. Des terrains de niveau WPT aux
              suites de récupération haut de gamme, chaque détail est conçu pour votre
              jeu.
            </p>
            <div className="pointer-events-none absolute -right-2 -top-4 text-zinc-300 sm:right-0 sm:top-0">
              <IconRacketDecor className="text-zinc-400" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            <article className="relative min-h-88 overflow-hidden rounded-3xl shadow-sm sm:min-h-104 lg:min-h-128">
              <Image
                src="/HomeClient.png"
                alt="Terrains panoramiques — Espace Ramez"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <div
                className="absolute inset-0 bg-linear-to-t from-black/90 via-black/35 to-black/10"
                aria-hidden
              />
              <div className="absolute inset-x-0 bottom-0 p-8 sm:p-10">
                <h3 className="text-xl font-bold text-white sm:text-2xl">
                  Qualité professionnelle
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-white/90 sm:text-base">
                  8 terrains panoramiques aux normes WPT avec gazon à absorption de chocs
                  haut de gamme.
                </p>
              </div>
            </article>

            <div className="flex flex-col gap-6">
              <article className="flex flex-1 flex-col rounded-3xl border border-zinc-200/80 bg-zinc-100/80 p-8 shadow-sm sm:p-10">
                <IconUsers className="mb-5 shrink-0 text-[#0a1f3d]" />
                <h3 className="text-xl font-bold tracking-tight text-[#0a1f3d] sm:text-2xl">
                  Académie d&apos;élite
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
                  Apprenez auprès de professionnels certifiés de classe mondiale avec des
                  programmes d&apos;entraînement personnalisés.
                </p>
              </article>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <article className="flex flex-col rounded-3xl border border-zinc-200/80 bg-zinc-100/80 p-8 shadow-sm sm:p-8">
                  <IconCoffee className="mb-5 shrink-0 text-[#0a1f3d]" />
                  <h3 className="text-lg font-bold tracking-tight text-[#0a1f3d] sm:text-xl">
                    Salon exécutif
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                    Café haut de gamme et espace de réseautage pour la récupération
                    après-match.
                  </p>
                </article>
                <article className="flex flex-col rounded-3xl border border-zinc-200/80 bg-zinc-100/80 p-8 shadow-sm sm:p-8">
                  <IconVideo className="mb-5 shrink-0 text-[#0a1f3d]" />
                  <h3 className="text-lg font-bold tracking-tight text-[#0a1f3d] sm:text-xl">
                    Analyse de match
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                    Enregistrement de match en haute définition et suivi de performance
                    assisté par IA.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section
        id="reservation-fluide"
        className="border-t border-zinc-200 bg-white py-14 sm:py-20"
      >
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="order-2 lg:order-1">
              <div className="rounded-[1.25rem] border border-zinc-100 bg-white p-6 shadow-[0_8px_30px_rgb(0,0,0,0.06)] sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-bold tracking-tight text-[#0a1f3d] sm:text-xl">
                    Terrain 1 - Panorama
                  </h3>
                  <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-800 sm:text-xs">
                    DISPONIBLE
                  </span>
                </div>

                <div className="mt-6 space-y-0 rounded-xl border border-zinc-100 overflow-hidden">
                  <div className="flex items-center justify-between border-l-4 border-[#0a1f3d] bg-[#EBF2FF] px-4 py-4 sm:px-5">
                    <span className="text-sm font-semibold text-[#0a1f3d] sm:text-base">
                      18:00 - 19:30
                    </span>
                    <span className="text-sm font-bold text-[#0a1f3d] sm:text-base">45 DT</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-zinc-100 px-4 py-4 sm:px-5">
                    <span className="text-sm font-semibold text-[#0a1f3d] sm:text-base">
                      19:30 - 21:00
                    </span>
                    <span className="text-sm font-bold text-[#0a1f3d] sm:text-base">45 DT</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-zinc-100 px-4 py-4 sm:px-5">
                    <span className="text-sm font-semibold text-[#0a1f3d] sm:text-base">
                      21:00 - 22:30
                    </span>
                    <span className="text-sm font-bold text-[#0a1f3d] sm:text-base">35 DT</span>
                  </div>
                </div>

                <Link
                  href="/client/reservation"
                  className="mt-6 flex h-12 w-full items-center justify-center rounded-lg bg-[#0a1f3d] text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1f3d]/40"
                >
                  Réserver la sélection
                </Link>
              </div>
            </div>

            <div className="order-1 max-w-xl lg:order-2">
              <h2 className="text-3xl font-bold tracking-tight text-[#0a1f3d] sm:text-4xl">
                Réservation fluide.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-zinc-600 sm:text-lg">
                Notre système de planification en temps réel vous permet de réserver votre
                terrain préféré en quelques secondes. Le jumelage intégré vous aide également
                à trouver instantanément des adversaires de votre niveau.
              </p>

              <ul className="mt-8 space-y-5">
                <li className="flex items-center gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#EBF2FF] text-[#0a1f3d]">
                    <IconZap />
                  </span>
                  <span className="text-sm font-semibold text-[#0a1f3d] sm:text-base">
                    Confirmation instantanée
                  </span>
                </li>
                <li className="flex items-center gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#EBF2FF] text-[#0a1f3d]">
                    <IconCreditCard />
                  </span>
                  <span className="text-sm font-semibold text-[#0a1f3d] sm:text-base">
                    Paiement partagé entre amis
                  </span>
                </li>
                <li className="flex items-center gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#EBF2FF] text-[#0a1f3d]">
                    <IconBell />
                  </span>
                  <span className="text-sm font-semibold text-[#0a1f3d] sm:text-base">
                    Alertes de liste d&apos;attente par SMS
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <Container className="space-y-14 py-14 sm:py-16">
        <section className="space-y-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-zinc-900">
              Pourquoi le padel ?
            </h2>
            <p className="mt-1 text-sm text-zinc-600">
              Une expérience pensée pour la fluidité, du terrain à la réservation.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Feature
              title="Rapide"
              body="Réservez en quelques clics, créneaux lisibles, interface responsive."
            />
            <Feature
              title="Fiable"
              body="Architecture claire : modules métier et interface partagée."
            />
            <Feature
              title="Moderne"
              body="Design épuré, lisibilité et confort sur mobile comme sur desktop."
            />
          </div>
        </section>

        <section className="rounded-3xl border border-zinc-200 bg-zinc-50 p-8 sm:p-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-zinc-900">
                Prêt à jouer ?
              </h3>
              <p className="mt-1 text-sm text-zinc-600">
                Choisissez votre créneau sur la page réservation.
              </p>
            </div>
            <Link
              href="/client/reservation"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-(--accent,#2563EB) px-5 text-sm font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color-mix(in_srgb,var(--accent,#2563EB),transparent_70%)]"
            >
              Réserver
            </Link>
          </div>
        </section>
      </Container>
    </div>
  );
}
