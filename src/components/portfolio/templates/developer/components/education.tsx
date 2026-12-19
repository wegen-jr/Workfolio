
import { GraduationCap, MapPin, ArrowUpRight } from "lucide-react";
import type { DeveloperEducation } from "../developerTypes";

interface Props {
  education: DeveloperEducation[];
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

export default function Education({ education }: Props) {
  if (education.length === 0) return null;

  return (
    <section id="education" className="py-28">
      {/* Heading */}
      <div className="mb-14">
        <p
          className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em]"
          style={{ color: "var(--dev-muted)" }}
        >
          Education / 04
        </p>

        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
          The learning journey
          <span style={{ color: "var(--dev-accent)" }}>.</span>
        </h2>

        <p
          className="mt-4 max-w-lg text-sm leading-7"
          style={{ color: "var(--dev-muted)" }}
        >
          The academic foundations and learning experiences behind my work.
        </p>
      </div>

      {/* Education entries */}
      <div className="grid gap-5 md:grid-cols-2">
        {education.map((item, index) => {
          const start = formatDate(item.startDate);
          const end = item.isCurrent
            ? "Present"
            : formatDate(item.endDate);

          const dateRange = [start, end].filter(Boolean).join(" — ");

          return (
            <article
              key={item.id}
              className="group relative overflow-hidden rounded-xl border p-7 transition-all duration-300 hover:-translate-y-1 sm:p-8"
              style={{
                backgroundColor: "var(--dev-surface)",
                borderColor: "var(--dev-border)",
              }}
            >
              {/* Decorative corner accent */}
              <div
                className="absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-15"
                style={{ backgroundColor: "var(--dev-accent)" }}
              />

              <div className="relative">
                <div className="flex items-start justify-between">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: "var(--dev-accent-soft)",
                      color: "var(--dev-accent)",
                    }}
                  >
                    <GraduationCap size={23} strokeWidth={1.5} />
                  </div>

                  <span
                    className="font-mono text-[10px]"
                    style={{ color: "var(--dev-muted)" }}
                  >
                    / {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <p
                  className="mt-8 font-mono text-[10px] tracking-wider"
                  style={{ color: "var(--dev-muted)" }}
                >
                  {dateRange || "Dates not specified"}
                </p>

                <h3 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">
                  {item.degree}
                </h3>

                {item.fieldOfStudy && (
                  <p
                    className="mt-2 text-sm font-medium"
                    style={{ color: "var(--dev-accent)" }}
                  >
                    {item.fieldOfStudy}
                  </p>
                )}

                <div
                  className="my-6 h-px"
                  style={{ backgroundColor: "var(--dev-border)" }}
                />

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold">
                      {item.institution}
                    </p>

                    { (
                      <p
                        className="mt-2 flex items-center gap-1.5 text-xs"
                        style={{ color: "var(--dev-muted)" }}
                      >
                        <MapPin size={13} />
                      </p>
                    )}
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="shrink-0 opacity-40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100"
                    style={{ color: "var(--dev-accent)" }}
                  />
                </div>

                {item.description && (
                  <p
                    className="mt-5 text-sm leading-7"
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
    </section>
  );
}
