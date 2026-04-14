import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

import { Container } from "@/shared/components/Container";

export const metadata: Metadata = {
  title: "Contact · Espace Ramez",
  description: "Contactez la conciergerie Espace Ramez.",
};

const NAVY = "#001f3f";
const PAGE_BG = "#f8f9fa";
const INPUT_BG = "#f1f3f5";

function IconMapPin({ className }: { className?: string }) {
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
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function IconPhone({ className }: { className?: string }) {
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
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function IconMail({ className }: { className?: string }) {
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
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function IconArrowRight({ className }: { className?: string }) {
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
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function IconExternal({ className }: { className?: string }) {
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
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  );
}

export default function ClientContactPage() {
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden border-b border-zinc-200">
        <div className="relative h-[260px] sm:h-[320px] lg:h-[360px]">
          <Image
            src="/HomeClient.png"
            alt="Contact — Espace Ramez"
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
          <div className="rounded-3xl border border-white/15 bg-white/95 px-6 py-8 shadow-[0_12px_50px_rgba(0,0,0,0.18)] backdrop-blur-md sm:px-10 sm:py-10">
            <header className="grid gap-7 lg:grid-cols-2 lg:items-end lg:gap-12">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-700/90 sm:text-xs">
                  Nous contacter
                </p>
                <h1 className="mt-4 max-w-xl text-3xl font-bold leading-[1.08] tracking-tight text-[#0a1f3d] sm:text-4xl lg:text-[2.75rem]">
                  Échangez avec notre équipe d&apos;excellence.
                </h1>
              </div>
              <p className="max-w-xl text-base leading-relaxed text-zinc-600 lg:justify-self-end lg:text-right sm:text-lg">
                Réservation de clinic, abonnements entreprise ou informations tarifaires : notre
                conciergerie vous accompagne avec un service attentif et réactif.
              </p>
            </header>
          </div>
        </Container>
      </section>

      <Container className="py-10 sm:py-12">
        <div
          className="rounded-3xl px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14"
          style={{ backgroundColor: PAGE_BG }}
        >

        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-14 lg:grid-cols-2 lg:gap-8 lg:items-start">
          <div className="flex flex-col gap-6">
            <div className="rounded-2xl bg-white p-7 shadow-[0_4px_24px_rgba(0,0,0,0.04)] ring-1 ring-zinc-100 sm:p-8">
              <ul className="space-y-8">
                <li className="flex gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#ebf2ff] text-[#001f3f]">
                    <IconMapPin />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Siège Espace Ramez
                    </p>
                    <p className="mt-2 text-sm font-semibold leading-relaxed text-[#001f3f] sm:text-base">
                      Route de la plage, complexe sportif Lamta, 5010 Monastir, Tunisie
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#ebf2ff] text-[#001f3f]">
                    <IconPhone />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Téléphone
                    </p>
                    <p className="mt-2 text-sm font-semibold text-[#001f3f] sm:text-base">
                      <a href="tel:+21671234567" className="hover:underline">
                        +216 71 234 567
                      </a>
                    </p>
                    <p className="mt-1 text-sm font-medium text-sky-700">Lun - Dim, 07:00 - 23:00</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#ebf2ff] text-[#001f3f]">
                    <IconMail />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      E-mail
                    </p>
                    <p className="mt-2 text-sm font-semibold text-[#001f3f] sm:text-base">
                      <a href="mailto:contact@espaceramez.tn" className="block hover:underline">
                        contact@espaceramez.tn
                      </a>
                      <a href="mailto:partenariats@espaceramez.tn" className="mt-1 block hover:underline">
                        partenariats@espaceramez.tn
                      </a>
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="relative min-h-[280px] overflow-hidden rounded-2xl bg-zinc-900 shadow-md ring-1 ring-zinc-800 sm:min-h-[320px]">
              <div className="absolute inset-0 opacity-40 mix-blend-overlay">
                <iframe
                  title="Carte — Espace Ramez, Lamta"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="pointer-events-none h-[120%] w-full min-w-[600px] -translate-y-[8%] grayscale contrast-125 sm:min-w-full"
                  src="https://www.google.com/maps?q=Lamta%2C%20Monastir%2C%20Tunisia&output=embed"
                />
              </div>
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/35 to-zinc-900/60" />
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-6 sm:bottom-6">
                <div className="max-w-[min(100%,18rem)] rounded-xl border border-white/20 bg-white/95 p-4 shadow-lg backdrop-blur-sm sm:p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-sky-600">
                    Notre emplacement
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-[#001f3f] sm:text-base">
                    Espace Ramez — Lamta
                  </p>
                </div>
                <Link
                  href="https://www.google.com/maps/search/?api=1&query=Lamta%2C%20Monastir%2C%20Tunisia"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#001f3f] text-white shadow-md transition-opacity hover:opacity-90"
                  aria-label="Ouvrir l’itinéraire"
                >
                  <IconExternal />
                </Link>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-7 shadow-[0_4px_24px_rgba(0,0,0,0.04)] ring-1 ring-zinc-100 sm:p-8 lg:sticky lg:top-28">
            <h2 className="text-xl font-bold tracking-tight text-[#001f3f] sm:text-2xl">
              Envoyer un message
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-500">
              Complétez le formulaire : un spécialiste Espace Ramez vous recontacte sous 2
              heures ouvrées (démonstration, sans envoi réel).
            </p>

            <form className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6" action="#" method="post">
              <div className="grid gap-2 sm:col-span-1">
                <label
                  htmlFor="contact-name"
                  className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500"
                >
                  Nom complet
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Jean Dupont"
                  autoComplete="name"
                  className="h-12 w-full rounded-xl border-0 px-4 text-sm text-[#001f3f] shadow-inner outline-none ring-1 ring-zinc-200/80 placeholder:text-zinc-400 focus:ring-2 focus:ring-sky-500/40"
                  style={{ backgroundColor: INPUT_BG }}
                />
              </div>
              <div className="grid gap-2 sm:col-span-1">
                <label
                  htmlFor="contact-email"
                  className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500"
                >
                  Adresse e-mail
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="j.dupont@entreprise.com"
                  autoComplete="email"
                  className="h-12 w-full rounded-xl border-0 px-4 text-sm text-[#001f3f] shadow-inner outline-none ring-1 ring-zinc-200/80 placeholder:text-zinc-400 focus:ring-2 focus:ring-sky-500/40"
                  style={{ backgroundColor: INPUT_BG }}
                />
              </div>
              <div className="grid gap-2 sm:col-span-2">
                <label
                  htmlFor="contact-type"
                  className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500"
                >
                  Type de demande
                </label>
                <div className="relative">
                  <select
                    id="contact-type"
                    name="type"
                    defaultValue="reservation"
                    className="h-12 w-full appearance-none rounded-xl border-0 px-4 pr-10 text-sm text-[#001f3f] shadow-inner outline-none ring-1 ring-zinc-200/80 focus:ring-2 focus:ring-sky-500/40"
                    style={{ backgroundColor: INPUT_BG }}
                  >
                    <option value="reservation">Demande de réservation terrain</option>
                    <option value="corporate">Abonnement ou offre entreprise</option>
                    <option value="clinic">Clinic ou coaching</option>
                    <option value="press">Presse & partenariats</option>
                    <option value="other">Autre sujet</option>
                  </select>
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path
                        d="m6 9 6 6 6-6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              </div>
              <div className="grid gap-2 sm:col-span-2">
                <label
                  htmlFor="contact-message"
                  className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500"
                >
                  Votre message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  placeholder="Comment pouvons-nous vous aider aujourd’hui ?"
                  className="min-h-[160px] w-full resize-y rounded-xl border-0 px-4 py-3 text-sm text-[#001f3f] shadow-inner outline-none ring-1 ring-zinc-200/80 placeholder:text-zinc-400 focus:ring-2 focus:ring-sky-500/40"
                  style={{ backgroundColor: INPUT_BG }}
                />
              </div>
              <div className="sm:col-span-2">
                <button
                  type="button"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold text-white shadow-md transition-opacity hover:opacity-92 sm:h-14 sm:text-base"
                  style={{ backgroundColor: NAVY }}
                >
                  Envoyer la demande
                  <IconArrowRight className="text-white" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      </Container>
    </div>
  );
}
