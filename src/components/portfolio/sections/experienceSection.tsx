
export interface PortfolioExperience {
  id: string;
  position: string;
  organization: string;
  location?: string | null;
  employmentType?: string | null;
  description?: string | null;
  startDate: string| null;
  endDate?: string | null;
  isCurrent: boolean;
}

interface ExperienceSectionProps {
  experiences: PortfolioExperience[];
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en", {
    month: "short",
    year: "numeric",
  });
}

export default function ExperienceSection({
  experiences,
}: ExperienceSectionProps) {
  if (experiences.length === 0) return null;

  return (
    <section id="experience" className="px-6 py-20 sm:px-10 lg:px-16">
      <div className="border-t border-[var(--portfolio-border)] pt-12">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--portfolio-accent)]">
          Professional Journey
        </p>

        <h2 className="mt-4 text-3xl font-bold tracking-tight text-[var(--portfolio-text)] sm:text-4xl">
          Experience
        </h2>

        <div className="mt-10 space-y-8">
          {experiences.map((experience) => (
            <article
              key={experience.id}
              className="grid gap-4 border-b border-[var(--portfolio-border)] pb-8 md:grid-cols-[220px_1fr] md:gap-10"
            >
              <div>
                <p className="text-sm font-medium text-[var(--portfolio-muted)]">
                    {experience.startDate ? formatDate(experience.startDate) : "—"} —{" "}
                    {experience.isCurrent
                        ? "Present"
                        : experience.endDate
                        ? formatDate(experience.endDate)
                        : "—"}
                    </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-[var(--portfolio-text)]">
                  {experience.position}
                </h3>

                <p className="mt-1 font-medium text-[var(--portfolio-accent)]">
                  {experience.organization}
                </p>

                {(experience.employmentType || experience.location) && (
                  <p className="mt-2 text-sm text-[var(--portfolio-muted)]">
                    {[experience.employmentType, experience.location]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                )}

                {experience.description && (
                  <p className="mt-4 whitespace-pre-line leading-7 text-[var(--portfolio-muted)]">
                    {experience.description}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
