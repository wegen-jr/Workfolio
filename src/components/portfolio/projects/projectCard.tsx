
interface ProjectCardProps {
  title: string;
  description: string | null;
  imageUrl?: string | null;
  liveUrl?: string | null;
  githubUrl?: string | null;
  technologies: string[];
}

export default function ProjectCard({
  title,
  description,
  imageUrl,
  liveUrl,
  githubUrl,
  technologies,
}: ProjectCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-[var(--portfolio-border)] bg-[var(--portfolio-surface)] transition-transform duration-300 hover:-translate-y-1">
      {imageUrl && (
        <div className="aspect-[16/10] overflow-hidden bg-[var(--portfolio-surface-secondary)]">
          <img
            src={imageUrl}
            alt={`${title} preview`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}

      <div className="p-6 sm:p-7">
        <h3 className="text-xl font-semibold text-[var(--portfolio-text)]">
          {title}
        </h3>

        {description && (
        <p className="mt-3 line-clamp-3 leading-7 text-[var(--portfolio-muted)]">
            {description}
        </p>
        )}

        {technologies.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full bg-[var(--portfolio-surface-secondary)] px-3 py-1 text-xs font-medium text-[var(--portfolio-muted)]"
              >
                {technology}
              </span>
            ))}
          </div>
        )}

        {(liveUrl || githubUrl) && (
          <div className="mt-6 flex flex-wrap gap-4 border-t border-[var(--portfolio-border)] pt-5">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-[var(--portfolio-accent)] hover:underline"
              >
                View Project ↗
              </a>
            )}

            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-[var(--portfolio-muted)] hover:text-[var(--portfolio-text)]"
              >
                Source Code ↗
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
