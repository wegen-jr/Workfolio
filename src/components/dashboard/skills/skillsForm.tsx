
"use client";

import { useState } from "react";
import  TechnologySelector  from "@/components/dashboard/projects/technologySelector";
import type { TechnologyOption } from "@/components/dashboard/projects/technologySelector";

type ProficiencyLevel = "BEGINNER" | "INTERMEDIATE" | "ADVANCED";

interface SkillFormData {
  technologyId?: string;
  proficiency: ProficiencyLevel;
  displayOrder?: number;
}

interface SkillFormInitialData {
  id: string;
  technologyId: string;
  technology: {
    id: string;
    name: string;
    category: string;
  };
  proficiency: ProficiencyLevel;
  displayOrder: number;
}

interface SkillFormProps {
  technologies: TechnologyOption[];
  initialData?: SkillFormInitialData;
  onSubmit: (data: SkillFormData) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

export default function SkillForm({
  technologies,
  initialData,
  onSubmit,
  onCancel,
  loading = false,
}: SkillFormProps) {
  const isEditing = Boolean(initialData);

  const [technologyIds, setTechnologyIds] = useState<string[]>(
    initialData ? [initialData.technologyId] : []
  );

  const [proficiency, setProficiency] = useState<ProficiencyLevel>(
    initialData?.proficiency ?? "BEGINNER"
  );

  const [displayOrder, setDisplayOrder] = useState(
    initialData?.displayOrder ?? 0
  );

  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!isEditing && technologyIds.length === 0) {
      setError("Please select a technology.");
      return;
    }

    try {
      await onSubmit({
        ...(isEditing ? {} : { technologyId: technologyIds[0] }),
        proficiency,
        displayOrder,
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="mb-2 block text-sm font-medium text-zinc-300">
          Technology
        </label>

        {isEditing && initialData ? (
          <div className="rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3">
            <p className="font-medium text-white">
              {initialData.technology.name}
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              {initialData.technology.category}
            </p>
            <p className="mt-2 text-xs text-zinc-500">
              To change this technology, delete this skill and add a new one.
            </p>
          </div>
        ) : (
          <TechnologySelector
            technologies={technologies}
            selectedIds={technologyIds}
            onChange={(ids) => setTechnologyIds(ids.slice(-1))}
          />
        )}
      </div>

      <div>
        <label
          htmlFor="proficiency"
          className="mb-2 block text-sm font-medium text-zinc-300"
        >
          Proficiency
        </label>

        <select
          id="proficiency"
          value={proficiency}
          onChange={(e) =>
            setProficiency(e.target.value as ProficiencyLevel)
          }
          disabled={loading}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
        >
          <option value="BEGINNER">Beginner</option>
          <option value="INTERMEDIATE">Intermediate</option>
          <option value="ADVANCED">Advanced</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="displayOrder"
          className="mb-2 block text-sm font-medium text-zinc-300"
        >
          Display Order
        </label>

        <input
          id="displayOrder"
          type="number"
          min="0"
          value={displayOrder}
          onChange={(e) => setDisplayOrder(Number(e.target.value))}
          disabled={loading}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
        />
        <p className="mt-1 text-xs text-zinc-500">
          Lower numbers appear first on your portfolio.
        </p>
      </div>

      {error && (
        <p className="text-sm text-red-400">{error}</p>
      )}

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="rounded-lg border border-zinc-700 px-4 py-2.5 text-sm text-zinc-300 transition hover:bg-zinc-800 disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading
            ? "Saving..."
            : isEditing
              ? "Update Skill"
              : "Add Skill"}
        </button>
      </div>
    </form>
  );
}
