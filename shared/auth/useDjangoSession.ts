 "use client";

import * as React from "react";

import type { DjangoSession } from "./django-session";
import { fetchDjangoSession } from "./django-session";

export function useDjangoSession() {
  const [session, setSession] = React.useState<DjangoSession | null>(null);

  React.useEffect(() => {
    let alive = true;
    fetchDjangoSession()
      .then((s) => {
        if (alive) setSession(s);
      })
      .catch(() => {
        if (alive) setSession({ authenticated: false });
      });
    return () => {
      alive = false;
    };
  }, []);

  return { session, isAuthed: session?.authenticated === true };
}

