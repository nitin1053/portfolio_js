import type { Profile } from "@/lib/content";

export function Footer({ profile }: { profile: Profile }) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[var(--stroke)] bg-[color-mix(in_oklab,var(--surface-bg)_88%,black)]">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-xl text-[var(--text-primary)]">
              {profile.name}
            </p>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Thanks for stopping by — let&apos;s build something solid.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full bg-[var(--accent-dim)] px-4 py-2 text-sm font-medium text-[var(--accent-strong)] ring-1 ring-[color-mix(in_oklab,var(--accent)_40%,transparent)] transition hover:brightness-110"
            >
              Email
            </a>
            <a
              href="/resume.pdf"
              download
              className="rounded-full border border-[var(--stroke)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:bg-white/[0.05]"
            >
              Resume PDF
            </a>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--text-muted)]">
          <a href={profile.social.linkedin} target="_blank" rel="noreferrer noopener" className="hover:text-[var(--accent-strong)]">
            LinkedIn
          </a>
          <a href={profile.social.github} target="_blank" rel="noreferrer noopener" className="hover:text-[var(--accent-strong)]">
            GitHub
          </a>
          <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="hover:text-[var(--accent-strong)]">
            {profile.phone}
          </a>
          <span className="opacity-60">© {year}</span>
        </div>
      </div>
    </footer>
  );
}
