
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { DeveloperProject } from "../developerTypes";

interface Props {
  projects: DeveloperProject[];
}

export default function FeaturedProjects({ projects }: Props) {
  const featured = projects.filter((project) => project.featured);
  const displayed = featured.length > 0 ? featured : projects;

  return (
    <section id="projects" className="py-28">
      {/* Section heading */}
      <div className="mb-14 flex items-end justify-between gap-5">
        <div>
          <p
            className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em]"
            style={{ color: "var(--dev-muted)" }}
          >
            Selected work / 01
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Things I've built
            <span style={{ color: "var(--dev-accent)" }}>.</span>
          </h2>

          <p
            className="mt-4 max-w-lg text-sm leading-7"
            style={{ color: "var(--dev-muted)" }}
          >
            A selection of projects, experiments, and products built to solve
            real problems.
          </p>
        </div>

        <span
          className="hidden font-mono text-[10px] tracking-wider sm:block"
          style={{ color: "var(--dev-muted)" }}
        >
          {String(displayed.length).padStart(2, "0")} PROJECTS
        </span>
      </div>

      {displayed.length === 0 ? (
        <div
          className="border px-6 py-20 text-center"
          style={{ borderColor: "var(--dev-border)" }}
        >
          <p
            className="font-mono text-xs"
            style={{ color: "var(--dev-muted)" }}
          >
            Projects coming soon.
          </p>
        </div>
      ) : (
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {displayed.map((project, index) => (
            <article key={project.id} className="group min-w-0">
              {/* Project image */}
              <div
                className="relative aspect-[16/10] overflow-hidden rounded-xl border"
                style={{
                  backgroundColor: "var(--dev-surface)",
                  borderColor: "var(--dev-border)",
                }}
              >
                {project.imageUrl ? (
                  <img
                    src={project.imageUrl}
                    alt={`${project.title} project preview`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="relative flex h-full items-center justify-center overflow-hidden">
                    <div
                      className="absolute inset-0 opacity-40"
                      style={{
                        backgroundImage:
                          "radial-gradient(var(--dev-muted) 0.7px, transparent 0.7px)",
                        backgroundSize: "20px 20px",
                      }}
                    />
                    <span
                      className="relative font-mono text-6xl font-bold tracking-tighter"
                      style={{ color: "var(--dev-accent)" }}
                    >
                      {"</>"}
                    </span>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

                <span className="absolute left-4 top-4 rounded-md border border-white/10 bg-black/75 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-white backdrop-blur-md">
                  {project.category ||
                    `PROJECT ${String(index + 1).padStart(2, "0")}`}
                </span>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.title}`}
                    className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white text-black opacity-0 transition-all duration-300 hover:scale-110 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    <ArrowUpRight size={19} />
                  </a>
                )}
              </div>

              {/* Project information */}
              <div className="pt-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p
                      className="mb-2 font-mono text-[9px] uppercase tracking-[0.18em]"
                      style={{ color: "var(--dev-muted)" }}
                    >
                      Project {String(index + 1).padStart(2, "0")}
                    </p>

                    <h3 className="text-xl font-semibold tracking-tight transition-colors duration-300 group-hover:text-[var(--dev-accent)] sm:text-2xl">
                      {project.title}
                    </h3>
                  </div>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} source code`}
                      className="shrink-0 rounded-full border p-2.5 transition-all duration-300 hover:border-[var(--dev-accent)] hover:text-[var(--dev-accent)]"
                      style={{ borderColor: "var(--dev-border)" }}
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>

                <p
                  className="mt-3 max-w-xl text-sm leading-7"
                  style={{ color: "var(--dev-muted)" }}
                >
                  {project.description}
                </p>

                {/* Technologies */}
                {project.technologies.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border px-3 py-1.5 font-mono text-[9px] transition-colors duration-300"
                        style={{
                          borderColor: "var(--dev-border)",
                          color: "var(--dev-muted)",
                        }}
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                )}

                <div
                  className="mt-7 h-px w-full"
                  style={{ backgroundColor: "var(--dev-border)" }}
                />
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
