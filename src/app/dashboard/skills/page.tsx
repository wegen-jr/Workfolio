
"use client";

import { useCallback, useEffect, useState } from "react";

import SkillHeader from "@/components/dashboard/skills/skillsHeader";
import SkillCard from "@/components/dashboard/skills/skillsCard";
import SkillForm from "@/components/dashboard/skills/skillsForm";

interface TechnologyOption {
  id: string;
  name: string;
  category: string;
}

type ProficiencyLevel = "BEGINNER" | "INTERMEDIATE" | "ADVANCED";

interface Skill {
  id: string;
  proficiency: ProficiencyLevel;
  displayOrder: number;
  createdAt: string;
  technology: {
    id: string;
    name: string;
    slug: string;
    category: string;
  };
}

interface SkillFormData {
  technologyId?: string;
  proficiency: ProficiencyLevel;
  displayOrder?: number;
}

export default function SkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [technologies, setTechnologies] = useState<TechnologyOption[]>([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);

  const fetchSkills = useCallback(async () => {
    const response = await fetch("/api/skills");
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to fetch skills.");
    }

    setSkills(result.data);
  }, []);

  const fetchTechnologies = useCallback(async () => {
    const response = await fetch("/api/technologies");
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to fetch technologies.");
    }

    setTechnologies(result.data);
  }, []);

  const loadPageData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      await Promise.all([fetchSkills(), fetchTechnologies()]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load skills."
      );
    } finally {
      setLoading(false);
    }
  }, [fetchSkills, fetchTechnologies]);

  useEffect(() => {
    loadPageData();
  }, [loadPageData]);

  const handleCreate = async (data: SkillFormData) => {
    setSaving(true);

    try {
      const response = await fetch("/api/skills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to create skill.");
      }

      await fetchSkills();
      setShowForm(false);
      setEditingSkill(null);
    } finally {
      setSaving(false);
    }
  };

  const handleUpdate = async (data: SkillFormData) => {
    if (!editingSkill) return;

    setSaving(true);

    try {
      const response = await fetch(`/api/skills/${editingSkill.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          proficiency: data.proficiency,
          displayOrder: data.displayOrder,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to update skill.");
      }

      await fetchSkills();
      setShowForm(false);
      setEditingSkill(null);
    } finally {
      setSaving(false);
    }
  };

  const handleSubmit = async (data: SkillFormData) => {
    setError("");

    try {
      if (editingSkill) {
        await handleUpdate(data);
      } else {
        await handleCreate(data);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
  };

  const handleDelete = async (skillId: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this skill?"
    );

    if (!confirmed) return;

    setError("");

    try {
      const response = await fetch(`/api/skills/${skillId}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to delete skill.");
      }

      await fetchSkills();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to delete skill."
      );
    }
  };

  const handleEdit = (skillId: string) => {
    const selectedSkill = skills.find((skill) => skill.id === skillId);

    if (!selectedSkill) return;

    setEditingSkill(selectedSkill);
    setShowForm(true);
  };

  const handleAddSkill = () => {
    setEditingSkill(null);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingSkill(null);
  };

  return (
    <div className="space-y-6">
      <SkillHeader onAddSkill={handleAddSkill} />

      {error && (
        <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
          {error}
        </div>
      )}

      {showForm && (
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
          <h2 className="mb-5 text-lg font-semibold text-white">
            {editingSkill ? "Edit Skill" : "Add New Skill"}
          </h2>

          <SkillForm
            technologies={technologies}
            initialData={
              editingSkill
                ? {
                    id: editingSkill.id,
                    technologyId: editingSkill.technology.id,
                    technology: editingSkill.technology,
                    proficiency: editingSkill.proficiency,
                    displayOrder: editingSkill.displayOrder,
                  }
                : undefined
            }
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            loading={saving}
          />
        </div>
      )}

      {loading ? (
        <div className="py-12 text-center text-zinc-400">
          Loading skills...
        </div>
      ) : skills.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-700 py-12 text-center">
          <h3 className="font-medium text-white">No skills added yet</h3>
          <p className="mt-2 text-sm text-zinc-400">
            Start building your technical profile by adding your first skill.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {skills.map((skill) => (
            <SkillCard
              key={skill.id}
              skill={skill}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
