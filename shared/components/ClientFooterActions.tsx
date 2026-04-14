"use client";

function IconShare({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
      <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
    </svg>
  );
}

function IconMail({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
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

export function ClientFooterActions() {
  return (
    <div className="flex shrink-0 items-center gap-2">
      <button
        type="button"
        className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-200/80 text-[#0a1f3d] transition-colors hover:bg-zinc-300/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1f3d]/30"
        aria-label="Partager le site"
        onClick={async () => {
          const url = typeof window !== "undefined" ? window.location.href : "";
          try {
            if (navigator.share) {
              await navigator.share({ title: "Espace Ramez", url });
            } else if (navigator.clipboard?.writeText) {
              await navigator.clipboard.writeText(url);
            }
          } catch {
            /* ignore cancel / errors */
          }
        }}
      >
        <IconShare />
      </button>
      <a
        href="mailto:contact@espaceramez.tn"
        className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-200/80 text-[#0a1f3d] transition-colors hover:bg-zinc-300/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0a1f3d]/30"
        aria-label="Nous envoyer un e-mail"
      >
        <IconMail />
      </a>
    </div>
  );
}
