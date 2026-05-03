export function SkillGroups({
  groups,
}: {
  groups: { title: string; items: string[] }[];
}) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {groups.map((g) => (
        <div
          key={g.title}
          className="card-ring ring-glow rounded-2xl bg-[var(--surface-card)] p-6 md:p-7"
        >
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent-strong)]">
            {g.title}
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {g.items.map((item) => (
              <li key={item}>
                <span className="inline-flex rounded-full border border-[var(--stroke)] bg-white/[0.03] px-3 py-1.5 text-sm text-[var(--text-primary)] transition hover:border-[color-mix(in_oklab,var(--accent)_35%,transparent)] hover:text-[var(--accent-strong)]">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
