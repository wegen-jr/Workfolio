
export interface PortfolioEducation {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy?: string | null;
  location?: string | null;
  startDate: string | null;
  endDate?: string | null;
  isCurrent: boolean;
  description?: string | null;
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en", {
    month: "short",
    year: "numeric",
  });
}

interface EducationSectionProps {
  education: PortfolioEducation[];
}

export default function EducationSection({
  education,
}: EducationSectionProps) {
  if (education.length === 0) return null;

  return (
    <section id="education" className="px-6 py-20 sm:px-10 lg:px-16">
      <div className="border-t border-[var(--portfolio-border)] pt-12">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--portfolio-accent)]">
          Academic Background
        </p>

        <h2 className="mt-4 text-3xl font-bold tracking-tight text-[var(--portfolio-text)] sm:text-4xl">
          Education
        </h2>

        <div className="mt-10 space-y-8">
          {education.map((item) => (
            <article
              key={item.id}
              className="grid gap-4 border-b border-[var(--portfolio-border)] pb-8 md:grid-cols-[220px_1fr] md:gap-10"
            >
              <p className="text-sm font-medium text-[var(--portfolio-muted)]">
                    {item.startDate ? formatDate(item.startDate) : "—"} —{" "}
                    {item.isCurrent
                        ? "Present"
                        : item.endDate
                        ? formatDate(item.endDate)
                        : "—"}
                    </p>

              <div>
                <h3 className="text-xl font-semibold text-[var(--portfolio-text)]">
                  {item.degree}
                  {item.fieldOfStudy && ` in ${item.fieldOfStudy}`}
                </h3>

                <p className="mt-1 font-medium text-[var(--portfolio-accent)]">
                  {item.institution}
                </p>

                {item.location && (
                  <p className="mt-2 text-sm text-[var(--portfolio-muted)]">
                    {item.location}
                  </p>
                )}

                {item.description && (
                  <p className="mt-4 whitespace-pre-line leading-7 text-[var(--portfolio-muted)]">
                    {item.description}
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
