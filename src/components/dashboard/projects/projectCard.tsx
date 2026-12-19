
import {
  ExternalLink,
  Code2,
  Pencil,
  Star,
  Trash2,
} from "lucide-react";
import ProjectStatusBadge from "./projectStatusBadge";

interface ProjectCardProps {
  id: string;
  title: string;
  description: string;
  imageUrl: string | null;
  liveUrl: string | null;
  githubUrl: string | null;
  technologies: string[];
  status: "DRAFT" | "PUBLISHED" | "UNPUBLISHED";
  featured: boolean;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function ProjectCard({
  id,
  title,
  description,
  imageUrl,
  liveUrl,
  githubUrl,
  technologies,
  status,
  featured,
  onEdit,
  onDelete,
}: ProjectCardProps) {
  return (
    <article className="group overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/60 transition hover:border-zinc-700">
      {/* Project Image */}
      <div className="relative aspect-video overflow-hidden bg-zinc-800">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={`${title} preview`}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-zinc-500">
            No project preview
          </div>
        )}

        {featured && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-1 text-xs font-medium text-amber-400">
            <Star size={12} />
            Featured
          </span>
        )}
      </div>

      {/* Project Information */}
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-semibold text-white">{title}</h2>
          <ProjectStatusBadge status={status} />
        </div>

        <p className="line-clamp-3 text-sm leading-6 text-zinc-400">
          {description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2">
          {technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-md bg-zinc-800 px-2.5 py-1 text-xs text-zinc-300"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-4 border-t border-zinc-800 pt-4">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-zinc-400 transition hover:text-white"
            >
              <ExternalLink size={14} />
              Live Demo
            </a>
          )}

          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-zinc-400 transition hover:text-white"
            >
              <Code2 size={14} />
              Source Code
            </a>
          )}

          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => onEdit(id)}
              aria-label={`Edit ${title}`}
              className="rounded-lg p-2 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
            >
              <Pencil size={15} />
            </button>

            <button
              type="button"
              onClick={() => onDelete(id)}
              aria-label={`Delete ${title}`}
              className="rounded-lg p-2 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-400"
            >
              <Trash2 size={15} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
