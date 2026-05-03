import Image from "next/image";
import type { Profile } from "@/lib/content";

type HeroProps = { profile: Profile };

export function Hero({ profile }: HeroProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--stroke)]"
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.35]">
        <div className="absolute -right-32 top-1/4 h-72 w-72 rounded-full bg-[var(--accent-glow)] blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-[color-mix(in_oklab,#818cf8_40%,transparent)] blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-5xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16 lg:px-8 lg:py-28">
        <div id="about" className="scroll-mt-28">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--accent-strong)]">
            {profile.role}
          </p>
          <h1 className="mt-4 font-display text-4xl font-medium leading-[1.05] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            {(() => {
              const [first, ...rest] = profile.name.trim().split(/\s+/);
              const surname = rest.join(" ");
              return (
                <>
                  {first}
                  {surname ? (
                    <>
                      {" "}
                      <span className="text-[var(--accent)]">{surname}</span>
                    </>
                  ) : null}
                </>
              );
            })()}
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-[var(--text-muted)]">
            {profile.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex rounded-full bg-[var(--accent-strong)] px-5 py-2.5 text-sm font-semibold text-[#052e2e] shadow-[var(--shadow-glow)] transition hover:brightness-110"
            >
              Let&apos;s talk
            </a>
            <a
              href={profile.social.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex rounded-full border border-[var(--stroke)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition hover:border-[color-mix(in_oklab,var(--accent)_35%,transparent)] hover:bg-white/[0.04]"
            >
              GitHub
            </a>
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex rounded-full border border-[var(--stroke)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition hover:border-[color-mix(in_oklab,var(--accent)_35%,transparent)] hover:bg-white/[0.04]"
            >
              LinkedIn
            </a>
          </div>

          <dl className="mt-10 grid gap-4 text-sm text-[var(--text-muted)] sm:grid-cols-2">
            <div className="card-ring rounded-xl bg-[var(--surface-card)] px-4 py-3 ring-glow transition">
              <dt className="text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Location
              </dt>
              <dd className="mt-1 text-[var(--text-primary)]">
                {profile.location}
              </dd>
            </div>
            <div className="card-ring rounded-xl bg-[var(--surface-card)] px-4 py-3 ring-glow transition">
              <dt className="text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Phone
              </dt>
              <dd className="mt-1 text-[var(--text-primary)]">
                <a
                  href={`tel:${profile.phone.replace(/\s/g, "")}`}
                  className="hover:text-[var(--accent-strong)]"
                >
                  {profile.phone}
                </a>
              </dd>
            </div>
            <div className="card-ring rounded-xl bg-[var(--surface-card)] px-4 py-3 ring-glow transition sm:col-span-2">
              <dt className="text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Email
              </dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${profile.email}`}
                  className="text-[var(--text-primary)] hover:text-[var(--accent-strong)]"
                >
                  {profile.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div
            className="absolute -inset-4 rounded-[2rem] opacity-60 blur-2xl"
            style={{
              background:
                "radial-gradient(circle at 30% 30%, var(--accent-glow), transparent 55%)",
            }}
          />
          <div className="card-ring relative overflow-hidden rounded-[1.75rem] bg-[var(--surface-elevated)] ring-glow">
            <div className="aspect-[4/5] w-full">
              <Image
                src="/profile.png"
                alt={profile.heroImageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover"
              />
            </div>
            <div className="border-t border-[var(--stroke)] bg-[color-mix(in_oklab,var(--surface-elevated)_85%,black)] px-5 py-4">
              <p className="text-sm text-[var(--text-muted)]">
                Building reliable systems with{' '}
                <span className="text-[var(--text-primary)]">
                  Spring · React · Next.js · Django
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
