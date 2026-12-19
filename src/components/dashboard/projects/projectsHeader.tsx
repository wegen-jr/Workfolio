
import { Plus } from "lucide-react";

interface ProjectsHeaderProps {
  onCreateProject: () => void;
}

export default function ProjectsHeader({
  onCreateProject,
}: ProjectsHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">
          My Projects
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Showcase your work, highlight your skills, and build your professional presence.
        </p>
      </div>

      <button
        type="button"
        onClick={onCreateProject}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-500"
      >
        <Plus size={17} />
        Add Project
      </button>
    </div>
  );
}
