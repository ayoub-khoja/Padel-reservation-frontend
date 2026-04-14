"use client";

import * as React from "react";
import Link from "next/link";

import { Container } from "@/shared/components/Container";
import { Button, Card, CardContent, CardHeader, CardTitle, Input, Label } from "@/shared/ui";

export default function ClientLoginPage() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  return (
    <Container className="py-8">
    <div className="mx-auto w-full max-w-md space-y-6">
      <div className="text-center">
        <p className="inline-flex items-center rounded-full bg-[color-mix(in_srgb,var(--accent,#2563EB),transparent_90%)] px-3 py-1 text-sm font-medium text-(--accent,#2563EB)">
          Espace client
        </p>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight">Se connecter</h1>
        <p className="mt-1 text-sm text-zinc-600">
          Authentification mock (pas d’API).
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Connexion</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="vous@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Mot de passe</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <Button type="button" className="w-full">
              Se connecter (mock)
            </Button>

            <div className="text-center text-sm text-zinc-600">
              <Link href="/client/reservation" className="hover:text-zinc-900">
                Continuer vers réservation
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
    </Container>
  );
}

