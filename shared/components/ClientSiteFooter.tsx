import Link from "next/link";

import { Container } from "@/shared/components/Container";

import { ClientFooterActions } from "./ClientFooterActions";

export function ClientSiteFooter() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 py-10 sm:py-12">
      <Container className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="shrink-0">
          <p className="text-lg font-bold tracking-tight text-[#0a1f3d]">Espace Ramez</p>
          <p className="mt-1 text-sm text-zinc-500">
            © {new Date().getFullYear()} Espace Ramez. Tous droits réservés.
          </p>
        </div>

        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
          <nav
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-zinc-600"
            aria-label="Informations légales"
          >
            <Link href="/client/contact" className="transition-colors hover:text-[#0a1f3d]">
              Politique de confidentialité
            </Link>
            <Link href="/client/contact" className="transition-colors hover:text-[#0a1f3d]">
              Conditions d&apos;utilisation
            </Link>
            <Link href="/client/contact" className="transition-colors hover:text-[#0a1f3d]">
              Politique relative aux cookies
            </Link>
          </nav>

          <ClientFooterActions />
        </div>
      </Container>
    </footer>
  );
}
