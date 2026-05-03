import type { ExperienceEntry } from "@/lib/content";

export function ExperienceTimeline({ items }: { items: ExperienceEntry[] }) {
  return (
    <ol className="relative space-y-10">
      <span
        className="absolute left-[11px] top-2 hidden h-[calc(100%-1rem)] w-px timeline-line md:block"
        aria-hidden
      />
      {items.map((job) => (
        <li key={`${job.company}-${job.period}`} className="relative md:pl-14">
          <span
            className="absolute left-0 top-2 hidden h-3 w-3 rounded-full border-4 border-[var(--surface-bg)] bg-[var(--accent-strong)] shadow-[0_0_24px_-2px_var(--accent)] md:inline-block"
            aria-hidden
          />
          <article className="card-ring ring-glow rounded-2xl bg-[var(--surface-card)] p-6 transition hover:bg-white/[0.04] md:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                  {job.title}
                </h3>
                <p className="mt-1 text-[var(--accent-strong)]">{job.company}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  {job.period}
                </p>
                <p className="text-sm text-[var(--text-muted)]">{job.location}</p>
              </div>
            </div>
            <ul className="mt-5 space-y-2 text-sm leading-relaxed text-[var(--text-muted)]">
              {job.bullets.map((b) => (
                <li key={b} className="relative pl-5">
                  <span
                    className="absolute left-0 top-[0.55em] h-1 w-1 rounded-full bg-[var(--accent-strong)] opacity-70"
                    aria-hidden
                  />
                  {b}
                </li>
              ))}
            </ul>
          </article>
        </li>
      ))}
    </ol>
  );
}
