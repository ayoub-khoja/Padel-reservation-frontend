"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Container } from "@/shared/components/Container";
import { djangoAuthLogout } from "@/shared/backend-api";
import { useDjangoSession } from "@/shared/auth/useDjangoSession";
import { cn } from "@/shared/ui";

const NAV_PUBLIC = [
  { href: "/client", label: "Accueil" },
  { href: "/client/reservation", label: "Réservation" },
  { href: "/client/contact", label: "Contact" },
] as const;

const NAV_AUTHED = [
  { href: "/client/panier", label: "Panier" },
  { href: "/client/offres", label: "Offres & réductions" },
] as const;

function isActive(pathname: string, href: string) {
  if (href === "/client") {
    return pathname === "/client" || pathname === "/client/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function ClientSiteHeader() {
  const pathname = usePathname() ?? "";
  const { isAuthed } = useDjangoSession();

  return (
    <div className="sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <header className="rounded-b-3xl border border-zinc-200/70 bg-zinc-100/85 shadow-sm backdrop-blur-md">
        <Container className="relative flex h-14 items-center justify-between gap-3 sm:h-16 sm:gap-6">
          <Link
            href="/client"
            className="shrink-0 text-lg font-bold tracking-tight text-[#0a1f3d] sm:text-xl"
          >
            Espace Ramez
          </Link>

          <nav
            className="flex min-w-0 flex-1 justify-center gap-5 overflow-x-auto px-2 text-sm font-medium sm:absolute sm:left-1/2 sm:top-1/2 sm:max-w-none sm:-translate-x-1/2 sm:-translate-y-1/2 sm:justify-center sm:gap-10 sm:overflow-visible sm:px-0 sm:text-[0.9375rem]"
            aria-label="Navigation principale"
          >
            {[...NAV_PUBLIC, ...(isAuthed ? NAV_AUTHED : [])].map(({ href, label }) => {
              const active = isActive(pathname, href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "relative inline-block whitespace-nowrap pb-1.5 text-zinc-600 transition-colors hover:text-[#0a1f3d]",
                    active && "text-[#0a1f3d]",
                  )}
                >
                  {label}
                  <span
                    className={cn(
                      "absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 rounded-full bg-(--accent,#2563EB) transition-transform",
                      active && "scale-x-100",
                    )}
                    aria-hidden
                  />
                </Link>
              );
            })}
          </nav>

          {isAuthed ? (
            <button
              type="button"
              onClick={async () => {
                await djangoAuthLogout();
                window.location.assign("/client");
              }}
              className="relative z-50 pointer-events-auto inline-flex h-9 shrink-0 items-center justify-center rounded-xl bg-[#0a1f3d] px-3.5 text-sm font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color-mix(in_srgb,var(--accent,#2563EB),transparent_55%)] sm:h-11 sm:px-5"
            >
              Déconnexion
            </button>
          ) : (
            <a
              href="/login/"
              onClick={(e) => {
                e.preventDefault();
                window.location.assign("/login/");
              }}
              className="relative z-50 pointer-events-auto inline-flex h-9 shrink-0 items-center justify-center rounded-xl bg-[#0a1f3d] px-3.5 text-sm font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color-mix(in_srgb,var(--accent,#2563EB),transparent_55%)] sm:h-11 sm:px-5"
            >
              Se connecter
            </a>
          )}
        </Container>
      </header>
    </div>
  );
}
