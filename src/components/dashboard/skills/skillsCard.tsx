
"use client";

import { Pencil, Trash2 } from "lucide-react";

type ProficiencyLevel = "BEGINNER" | "INTERMEDIATE" | "ADVANCED";

interface SkillCardProps {
  skill: {
    id: string;
    proficiency: ProficiencyLevel;
    displayOrder: number;
    technology: {
      id: string;
      name: string;
      slug: string;
      category: string;
    };
  };
  onEdit: (skillId: string) => void;
  onDelete: (skillId: string) => void;
}

const proficiencyStyles: Record<ProficiencyLevel, string> = {
  BEGINNER: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  INTERMEDIATE: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  ADVANCED: "bg-green-500/10 text-green-400 border-green-500/20",
};

export default function SkillCard({
  skill,
  onEdit,
  onDelete,
}: SkillCardProps) {
  const proficiencyLabel = {
    BEGINNER: "Beginner",
    INTERMEDIATE: "Intermediate",
    ADVANCED: "Advanced",
  }[skill.proficiency];

  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-zinc-800 bg-zinc-900 p-4 transition hover:border-zinc-700">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="truncate font-medium text-white">
            {skill.technology.name}
          </h3>

          <span
            className={`rounded-full border px-2.5 py-1 text-xs font-medium ${proficiencyStyles[skill.proficiency]}`}
          >
            {proficiencyLabel}
          </span>
        </div>

        <p className="mt-1 text-sm text-zinc-400">
          {skill.technology.category}
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={() => onEdit(skill.id)}
          aria-label={`Edit ${skill.technology.name}`}
          className="rounded-lg p-2 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
        >
          <Pencil size={17} />
        </button>

        <button
          type="button"
          onClick={() => onDelete(skill.id)}
          aria-label={`Delete ${skill.technology.name}`}
          className="rounded-lg p-2 text-zinc-400 transition hover:bg-red-500/10 hover:text-red-400"
        >
          <Trash2 size={17} />
        </button>
      </div>
    </div>
  );
}
