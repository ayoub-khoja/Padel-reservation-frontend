import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Réécriture vers Django : URL publique admin **`/login/`** (plus `/admin/login`).
 * Les en-têtes X-Forwarded-* permettent à Django d’associer la session au bon hôte.
 *
 * `NEXT_PUBLIC_DJANGO_ORIGIN` — ex. http://127.0.0.1:8000
 */
function djangoBase(): string {
  return (
    process.env.NEXT_PUBLIC_DJANGO_ORIGIN?.replace(/\/$/, "") ||
    "http://127.0.0.1:8000"
  );
}

function rewriteDjango(req: NextRequest, pathnameOnDjango: string) {
  const dest = new URL(pathnameOnDjango, djangoBase());
  dest.search = req.nextUrl.search;
  const requestHeaders = new Headers(req.headers);
  const host = req.headers.get("host");
  if (host) {
    requestHeaders.set("X-Forwarded-Host", host);
  }
  requestHeaders.set(
    "X-Forwarded-Proto",
    req.nextUrl.protocol.replace(":", "") || "http",
  );
  return NextResponse.rewrite(dest, {
    request: { headers: requestHeaders },
  });
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname === "/connexion" || pathname.startsWith("/connexion/")) {
    if (req.method === "GET" || req.method === "HEAD") {
      const u = new URL("/login/", req.url);
      u.search = req.nextUrl.search;
      return NextResponse.redirect(u);
    }
    return rewriteDjango(req, "/login/");
  }

  if (pathname === "/login" || pathname.startsWith("/login/")) {
    const path = pathname === "/login" ? "/login/" : pathname;
    return rewriteDjango(req, path);
  }

  if (pathname === "/inscription" || pathname.startsWith("/inscription/")) {
    const path = pathname === "/inscription" ? "/inscription/" : pathname;
    return rewriteDjango(req, path);
  }

  if (pathname.startsWith("/admin")) {
    if (pathname === "/admin/login" || pathname.startsWith("/admin/login/")) {
      const path = pathname === "/admin/login" ? "/admin/login/" : pathname;
      return rewriteDjango(req, path);
    }
    return rewriteDjango(req, "/tableau-de-bord/");
  }

  if (pathname === "/deconnexion" || pathname.startsWith("/deconnexion/")) {
    const path = pathname === "/deconnexion" ? "/deconnexion/" : pathname;
    return rewriteDjango(req, path);
  }

  if (pathname === "/tableau-de-bord" || pathname.startsWith("/tableau-de-bord/")) {
    const path =
      pathname === "/tableau-de-bord" ? "/tableau-de-bord/" : pathname;
    return rewriteDjango(req, path);
  }

  if (pathname.startsWith("/api/")) {
    return rewriteDjango(req, pathname);
  }

  if (pathname.startsWith("/static/")) {
    return rewriteDjango(req, pathname);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/login",
    "/login/:path*",
    "/inscription",
    "/inscription/:path*",
    "/admin",
    "/admin/:path*",
    "/connexion",
    "/connexion/:path*",
    "/deconnexion",
    "/deconnexion/:path*",
    "/tableau-de-bord",
    "/tableau-de-bord/:path*",
    "/api/:path*",
    "/static/:path*",
  ],
};

export default proxy;
