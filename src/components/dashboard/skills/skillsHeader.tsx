
"use client";

import { Plus } from "lucide-react";

interface SkillHeaderProps {
  onAddSkill: () => void;
}

export default function SkillHeader({
  onAddSkill,
}: SkillHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold text-white">
          My Skills
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Manage your technical skills and proficiency levels.
        </p>
      </div>

      <button
        type="button"
        onClick={onAddSkill}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-500"
      >
        <Plus size={18} />
        Add Skill
      </button>
    </div>
  );
}
