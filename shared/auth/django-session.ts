export type DjangoSession =
  | { authenticated: false }
  | {
      authenticated: true;
      user: { username: string; full_name: string; email: string };
    };

export async function fetchDjangoSession(): Promise<DjangoSession> {
  const res = await fetch("/api/auth/me/", {
    method: "GET",
    credentials: "include",
    headers: { Accept: "application/json" },
  });
  return res.json() as Promise<DjangoSession>;
}

