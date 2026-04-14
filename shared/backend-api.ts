/**
 * Appels vers le backend Django depuis le site Next.
 *
 * - **Même origine** (recommandé côté navigateur) : chemins commençant par
 *   `/api/…` — réécrits par `proxy.ts` vers Django (cookies de session OK).
 * - **Cross-origin** : utiliser `djangoOrigin()` + chemin (CORS déjà côté Django).
 */

export function djangoOrigin(): string {
  return (
    process.env.NEXT_PUBLIC_DJANGO_ORIGIN?.replace(/\/$/, "") ||
    "http://127.0.0.1:8000"
  );
}

/** URL absolue Django (ex. pour `fetch` depuis un Worker ou sans proxy). */
export function djangoUrl(path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${djangoOrigin()}${p}`;
}

/** Chemin relatif pour le navigateur sur le port 3000 (passe par le proxy). */
export function proxiedApiPath(path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return p;
}

/** Déconnexion session Django (JSON). Préfère la même origine en client. */
export async function djangoAuthLogout(init?: RequestInit): Promise<{ ok: boolean }> {
  const res = await fetch(proxiedApiPath("/api/auth/logout/"), {
    ...init,
    method: "POST",
    credentials: "include",
    headers: {
      Accept: "application/json",
      ...(init?.headers as Record<string, string> | undefined),
    },
  });
  return res.json() as Promise<{ ok: boolean }>;
}
