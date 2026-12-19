
import { ArrowUpRight, MapPin } from "lucide-react";
import type { DeveloperExperience } from "../developerTypes";

interface Props {
  experiences: DeveloperExperience[];
}

function formatDate(value: string | null) {
  if (!value) return null;

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return null;

  return date.toLocaleDateString("en", {
    month: "short",
    year: "numeric",
  });
}

export default function Experience({ experiences }: Props) {
  return (
    <section id="experience" className="py-28">
      {/* Heading */}
      <div className="mb-14 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p
            className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em]"
            style={{ color: "var(--dev-muted)" }}
          >
            Career / 03
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Where I've been
            <span style={{ color: "var(--dev-accent)" }}>.</span>
          </h2>

          <p
            className="mt-4 max-w-lg text-sm leading-7"
            style={{ color: "var(--dev-muted)" }}
          >
            The roles, collaborations, and experiences that have shaped my
            journey as a developer.
          </p>
        </div>

        <span
          className="font-mono text-[10px] tracking-wider"
          style={{ color: "var(--dev-muted)" }}
        >
          {String(experiences.length).padStart(2, "0")} EXPERIENCES
        </span>
      </div>

      {experiences.length === 0 ? (
        <div
          className="border-y py-12"
          style={{ borderColor: "var(--dev-border)" }}
        >
          <p
            className="text-sm"
            style={{ color: "var(--dev-muted)" }}
          >
            Experience details coming soon.
          </p>
        </div>
      ) : (
        <div
          className="border-t"
          style={{ borderColor: "var(--dev-border)" }}
        >
          {experiences.map((item, index) => {
            const start = formatDate(item.startDate);
            const end = item.isCurrent
              ? "Present"
              : formatDate(item.endDate);

            const dateRange = [start, end]
              .filter(Boolean)
              .join(" — ");

            const metadata = [
              item.location,
              item.employmentType,
            ].filter(Boolean);

            return (
              <article
                key={item.id}
                className="group grid gap-6 border-b py-9 transition-colors duration-300 md:grid-cols-[180px_1fr] md:gap-12 lg:grid-cols-[200px_1fr]"
                style={{ borderColor: "var(--dev-border)" }}
              >
                {/* Timeline / dates */}
                <div className="flex items-start gap-4 md:block">
                  <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border md:mb-4"
                    style={{
                      borderColor: "var(--dev-border)",
                      color: "var(--dev-accent)",
                      backgroundColor: "var(--dev-surface)",
                    }}
                  >
                    <span className="font-mono text-[10px]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div>
                    <p
                      className="font-mono text-xs leading-6"
                      style={{ color: "var(--dev-muted)" }}
                    >
                      {dateRange || "Dates not specified"}
                    </p>

                    {item.isCurrent && (
                      <span
                        className="mt-2 inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider"
                        style={{ color: "var(--dev-accent)" }}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: "var(--dev-accent)" }}
                        />
                        Currently here
                      </span>
                    )}
                  </div>
                </div>

                {/* Role details */}
                <div className="min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight transition-colors duration-300 group-hover:text-[var(--dev-accent)] sm:text-2xl">
                        {item.jobTitle}
                      </h3>

                      <p
                        className="mt-2 text-sm font-medium"
                        style={{ color: "var(--dev-muted)" }}
                      >
                        {item.company}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="shrink-0 opacity-40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100"
                      style={{ color: "var(--dev-accent)" }}
                    />
                  </div>

                  {metadata.length > 0 && (
                    <div
                      className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs"
                      style={{ color: "var(--dev-muted)" }}
                    >
                      {item.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin size={13} />
                          {item.location}
                        </span>
                      )}

                      {item.employmentType && (
                        <span>{item.employmentType}</span>
                      )}
                    </div>
                  )}

                  {item.description && (
                    <p
                      className="mt-5 max-w-2xl text-sm leading-7"
                      style={{ color: "var(--dev-muted)" }}
                    >
                      {item.description}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
