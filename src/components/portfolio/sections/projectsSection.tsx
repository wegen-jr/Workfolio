
import ProjectCard from "../projects/projectCard";

export interface PortfolioProject {
  id: string;
  title: string;
  description: string | null;
  imageUrl?: string | null;
  liveUrl?: string | null;
  githubUrl?: string | null;
  technologies: string[];
}

interface ProjectsSectionProps {
  projects: PortfolioProject[];
}

export default function ProjectsSection({
  projects,
}: ProjectsSectionProps) {
  if (projects.length === 0) return null;

  return (
    <section id="projects" className="px-6 py-20 sm:px-10 lg:px-16">
      <div className="mb-10 flex flex-col justify-between gap-4 border-t border-[var(--portfolio-border)] pt-12 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--portfolio-accent)]">
            Selected Work
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[var(--portfolio-text)] sm:text-4xl">
            Projects & Achievements
          </h2>
        </div>

        <p className="max-w-md text-sm leading-7 text-[var(--portfolio-muted)]">
          A selection of work, ideas, and experiences that reflect my skills
          and interests.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description}
            imageUrl={project.imageUrl}
            liveUrl={project.liveUrl}
            githubUrl={project.githubUrl}
            technologies={project.technologies}
          />
        ))}
      </div>
    </section>
  );
}
