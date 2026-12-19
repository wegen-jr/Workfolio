
type ProjectStatus = "DRAFT" | "PUBLISHED" | "UNPUBLISHED";

interface ProjectStatusBadgeProps {
  status: ProjectStatus;
}

const statusStyles: Record<ProjectStatus, string> = {
  DRAFT: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  PUBLISHED: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  UNPUBLISHED: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
};

export default function ProjectStatusBadge({
  status,
}: ProjectStatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${statusStyles[status]}`}
    >
      {status.charAt(0) + status.slice(1).toLowerCase()}
    </span>
  );
}
