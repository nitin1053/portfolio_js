import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/hero";
import { SectionHeading } from "@/components/section-heading";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { ProjectGrid } from "@/components/project-grid";
import { SkillGroups } from "@/components/skill-groups";
import { Footer } from "@/components/footer";
import {
  profile,
  experience,
  education,
  projects,
  skillGroups,
  achievements,
  certifications,
  publications,
} from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main>
        <Hero profile={profile} />

        <section className="border-b border-[var(--stroke)] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              id="experience"
              eyebrow="Track record"
              title="Professional experience"
              description="Hands-on roles across enterprise Java, Django microservices, and customer-facing platforms — focused on measurable outcomes."
            />
            <ExperienceTimeline items={experience} />
          </div>
        </section>

        <section className="border-b border-[var(--stroke)] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              id="projects"
              eyebrow="Builds"
              title="Highlighted projects"
              description="Representative work that mirrors what I ship end-to-end: APIs, auth, dashboards, and performance-minded frontends."
            />
            <ProjectGrid projects={projects} />
          </div>
        </section>

        <section className="border-b border-[var(--stroke)] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              id="skills"
              eyebrow="Stack"
              title="Skills & tools"
              description="Languages, frameworks, and practices I use routinely in production-grade systems."
            />
            <SkillGroups groups={skillGroups} />
          </div>
        </section>

        <section className="py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              id="more"
              eyebrow="Growth"
              title="Education & recognition"
              description="Academic foundation, competitive programming streak, certifications, and community leadership."
            />

            <div className="card-ring ring-glow mb-12 rounded-2xl bg-[var(--surface-card)] p-6 sm:p-8">
              <h3 className="font-display text-xl text-[var(--text-primary)]">
                {education.school}
              </h3>
              <p className="mt-2 text-[var(--accent)]">{education.degree}</p>
              <div className="mt-4 flex flex-wrap gap-3 text-sm text-[var(--text-muted)]">
                <span>{education.period}</span>
                <span className="rounded-full bg-white/[0.06] px-3 py-1 text-[var(--text-primary)] ring-1 ring-[var(--stroke)]">
                  {education.honors}
                </span>
              </div>
            </div>

            <div className="grid gap-10 lg:grid-cols-2">
              <div className="card-ring rounded-2xl bg-[var(--surface-card)] p-6 sm:p-8">
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent-strong)]">
                  Achievements
                </h3>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  {achievements.map((a, i) => (
                    <li key={`${a.text}-${i}`} className="relative pl-5">
                      <span className="absolute left-0 top-[0.55em] size-1 rounded-full bg-[var(--accent-strong)] opacity-80" />
                      <span>
                        {a.text}
                        {a.link ? (
                          <>
                            {" "}
                            <a
                              href={a.link.href}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="font-medium text-[var(--accent-strong)] underline-offset-2 hover:underline"
                            >
                              {a.link.label}
                            </a>
                          </>
                        ) : null}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card-ring rounded-2xl bg-[var(--surface-card)] p-6 sm:p-8">
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent-strong)]">
                  Certifications
                </h3>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  {certifications.map((c) => (
                    <li key={c} className="relative pl-5">
                      <span className="absolute left-0 top-[0.55em] size-1 rounded-full bg-[var(--accent-strong)] opacity-80" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="card-ring mt-10 rounded-2xl bg-[var(--surface-card)] p-6 sm:p-8">
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent-strong)]">
                Publications
              </h3>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[var(--text-muted)]">
                {publications.map((publication) => (
                  <li key={publication.title} className="relative pl-5">
                    <span className="absolute left-0 top-[0.55em] size-1 rounded-full bg-[var(--accent-strong)] opacity-80" />
                    <a
                      href={publication.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="font-medium text-[var(--accent-strong)] underline-offset-2 hover:underline"
                    >
                      {publication.title}
                    </a>
                    {" — "}
                    {publication.venue}, {publication.year}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer profile={profile} />
    </>
  );
}
