
import { Plus, BriefcaseBusiness } from "lucide-react";

interface Props {
  onAdd: () => void;
}

export default function ExperienceHeader({ onAdd }: Props) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex items-center gap-2">
          <BriefcaseBusiness size={22} />
          <h1 className="text-2xl font-bold">Experience</h1>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          Showcase your professional experience and work history.
        </p>
      </div>

      <button
        onClick={onAdd}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-500"
      >
        <Plus size={17} />
        Add experience
      </button>
    </div>
  );
}
