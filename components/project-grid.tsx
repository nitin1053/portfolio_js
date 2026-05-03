import type { ProjectEntry } from "@/lib/content";

export function ProjectGrid({ projects }: { projects: ProjectEntry[] }) {
  return (
    <ul className="grid gap-6 lg:grid-cols-2">
      {projects.map((p) => (
        <li key={p.name}>
          <article className="card-ring ring-glow flex h-full flex-col rounded-2xl bg-[var(--surface-card)] p-6 md:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="font-display text-xl font-medium text-[var(--text-primary)]">
                {p.name}
              </h3>
              <time
                dateTime={p.period}
                className="rounded-full bg-white/[0.05] px-3 py-1 text-xs font-medium text-[var(--accent-strong)] ring-1 ring-[var(--stroke)]"
              >
                {p.period}
              </time>
            </div>
            <p className="mt-3 text-sm text-[var(--accent)]">{p.stack}</p>
            <ul className="mt-5 flex-1 space-y-2 text-sm leading-relaxed text-[var(--text-muted)]">
              {p.description.map((line) => (
                <li key={line} className="relative pl-5">
                  <span
                    className="absolute left-0 top-[0.55em] h-1 w-1 rounded-full bg-[var(--accent-strong)] opacity-70"
                    aria-hidden
                  />
                  {line}
                </li>
              ))}
            </ul>
            {p.links && p.links.length > 0 ? (
              <div className="mt-6 flex flex-wrap gap-2">
                {p.links.map((link) => {
                  const unresolved = link.href === "#";
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target={unresolved ? undefined : "_blank"}
                      rel={unresolved ? undefined : "noreferrer noopener"}
                      title={
                        unresolved
                          ? `Paste your URL in lib/content.ts (${link.label})`
                          : undefined
                      }
                      className={
                        unresolved
                          ? "inline-flex rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] opacity-75 ring-1 ring-[var(--stroke)] hover:bg-white/[0.03]"
                          : "inline-flex rounded-full bg-[var(--accent-dim)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-strong)] ring-1 ring-[color-mix(in_oklab,var(--accent)_35%,transparent)] transition hover:brightness-110"
                      }
                    >
                      {link.label}
                    </a>
                  );
                })}
              </div>
            ) : null}
          </article>
        </li>
      ))}
    </ul>
  );
}
