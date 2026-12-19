
import {
  Code2,
  Database,
  Layers3,
  Wrench,
  ArrowUpRight,
} from "lucide-react";
import type { DeveloperTechnology } from "../developerTypes";

interface Props {
  technologies: DeveloperTechnology[];
}

const categories = [
   {
  key: "PROGRAMMING LANGUAGE",
  label: "Programming",
  icon: Code2,
  description: "Programming languages & fundamentals",
  number: "01",
},
  {
    key: "FRONTEND",
    label: "Frontend",
    icon: Code2,
    description: "Building user interfaces",
    number: "02",
  },
  {
    key: "BACKEND",
    label: "Backend",
    icon: Layers3,
    description: "Application logic & APIs",
    number: "03",
  },
  {
    key: "DATABASE",
    label: "Database",
    icon: Database,
    description: "Data modeling & storage",
    number: "04",
  },
  {
    key: "TOOLS",
    label: "Tools & DevOps",
    icon: Wrench,
    description: "Development workflow",
    number: "05",
  },
 
];

export default function TechStack({ technologies }: Props) {
 
  const groups = categories
    .map((category) => ({
      ...category,
      items: technologies.filter(
        (technology) =>
          technology.category.toUpperCase() === category.key
      ),
    }))
    .filter((category) => category.items.length > 0);

  if (groups.length === 0) return null;

  return (
    <section id="skills" className="py-28">
      {/* Heading */}
      <div className="mb-14 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p
            className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em]"
            style={{ color: "var(--dev-muted)" }}
          >
            The toolkit / 02
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            My tech stack
            <span style={{ color: "var(--dev-accent)" }}>.</span>
          </h2>

          <p
            className="mt-4 max-w-lg text-sm leading-7"
            style={{ color: "var(--dev-muted)" }}
          >
            The technologies and tools I use to turn ideas into functional,
            reliable digital experiences.
          </p>
        </div>

        <span
          className="font-mono text-[10px] tracking-wider"
          style={{ color: "var(--dev-muted)" }}
        >
          {String(technologies.length).padStart(2, "0")} TECHNOLOGIES
        </span>
      </div>

      {/* Categories */}
      <div
        className="grid gap-4 sm:grid-cols-2"
      >
        {groups.map((group) => {
          const Icon = group.icon;

          return (
            <article
              key={group.key}
              className="group relative overflow-hidden rounded-xl border p-6 transition-all duration-300 hover:-translate-y-1 sm:p-8"
              style={{
                borderColor: "var(--dev-border)",
                backgroundColor: "var(--dev-surface)",
              }}
            >
              {/* Decorative accent */}
              <div
                className="absolute right-0 top-0 h-28 w-28 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20"
                style={{ backgroundColor: "var(--dev-accent)" }}
              />

              <div className="relative">
                <div className="mb-9 flex items-start justify-between">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: "var(--dev-accent-soft)",
                      color: "var(--dev-accent)",
                    }}
                  >
                    <Icon size={21} strokeWidth={1.5} />
                  </div>

                  <span
                    className="font-mono text-[10px]"
                    style={{ color: "var(--dev-muted)" }}
                  >
                    / {group.number}
                  </span>
                </div>

                <h3 className="text-lg font-semibold tracking-tight">
                  {group.label}
                </h3>

                <p
                  className="mt-1 text-xs"
                  style={{ color: "var(--dev-muted)" }}
                >
                  {group.description}
                </p>

                <div
                  className="my-6 h-px"
                  style={{ backgroundColor: "var(--dev-border)" }}
                />

                <div className="flex flex-wrap gap-2">
                  {group.items.map((technology) => (
                    <span
                          key={technology.id}
                          className="flex flex-col gap-1 rounded-md border px-3 py-2 text-xs"
                          style={{
                            borderColor: "var(--dev-border)",
                            color: "var(--dev-text)",
                          }}
                        >
                          <span>{technology.name}</span>

                          <span
                            className="text-[10px] uppercase tracking-wider"
                            style={{ color: "var(--dev-muted)" }}
                          >
                            {technology.proficiency.charAt(0) +
                              technology.proficiency.slice(1).toLowerCase()}
                          </span>
                        </span>
                  ))}
                </div>

                <div
                  className="mt-7 flex items-center justify-end"
                  style={{ color: "var(--dev-muted)" }}
                >
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
