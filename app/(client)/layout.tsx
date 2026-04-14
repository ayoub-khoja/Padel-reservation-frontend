import type { Metadata } from "next";

import { ClientSiteFooter } from "@/shared/components/ClientSiteFooter";
import { ClientSiteHeader } from "@/shared/components/ClientSiteHeader";

export const metadata: Metadata = {
  title: "Espace Ramez",
  description: "Réservation de terrains de padel",
};

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      style={{ ["--accent" as never]: "#2563EB" }}
      className="flex min-h-screen flex-col bg-white text-zinc-900"
    >
      <ClientSiteHeader />

      <main className="flex-1">{children}</main>

      <ClientSiteFooter />
    </div>
  );
}

